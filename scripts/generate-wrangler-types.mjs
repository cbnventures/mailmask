import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import {
  dirname,
  join,
  resolve,
} from 'node:path';
import { fileURLToPath } from 'node:url';

import { trimLineEnds } from './lib/line-endings.mjs';

/**
 * Generate Wrangler Types - Script File.
 *
 * Absolute path to this script, used both to locate the repository root and
 * to detect whether the file is being run directly or imported by tests.
 *
 * @since 0.0.0
 */
const scriptFile = fileURLToPath(import.meta.url);

/**
 * Generate Wrangler Types - Default Project Root.
 *
 * Absolute path to the repository root, resolved one level up from this
 * script's own directory so every default path anchors to it.
 *
 * @since 0.0.0
 */
const defaultProjectRoot = resolve(dirname(scriptFile), '..');

/**
 * Generate Wrangler Types - Default Package Dir.
 *
 * Absolute path to the worker package directory that wrangler runs inside so
 * the generated declaration file lands beside its source.
 *
 * @since 0.0.0
 */
const defaultPackageDir = resolve(defaultProjectRoot, 'packages', 'mailmask');

/**
 * Generate Wrangler Types - Default Output File.
 *
 * Absolute path to the generated worker-configuration.d.ts that the strip step
 * post-processes and every check consumes.
 *
 * @since 0.0.0
 */
const defaultOutputFile = resolve(defaultPackageDir, 'worker-configuration.d.ts');

/**
 * Generate Wrangler Types - Fallback Compatibility Date.
 *
 * Compatibility date written into the temporary wrangler.toml when no local
 * wrangler.toml exists (such as CI environments).
 *
 * @since 0.0.0
 */
const FALLBACK_COMPATIBILITY_DATE = '2026-10-12';

/**
 * Generate Wrangler Types - Strip Global Props.
 *
 * Removes the Cloudflare.GlobalProps interface from the generated types.
 * Wrangler generates a mainModule property that references the build
 * output path, which fails type checks when the build directory is absent.
 *
 * @param {string} targetOutputFile - Target output file.
 *
 * @returns {void}
 *
 * @since 2.0.0
 */
function stripGlobalProps(targetOutputFile) {
  const content = readFileSync(targetOutputFile, 'utf-8');
  const GLOBAL_PROPS_PATTERN_SOURCE = '\\tinterface GlobalProps \\{[^}]*\\}\\n';
  const globalPropsPattern = new RegExp(GLOBAL_PROPS_PATTERN_SOURCE, 's');
  const stripped = content.replace(globalPropsPattern, '');

  if (stripped !== content) {
    writeFileSync(targetOutputFile, stripped);

    process.stdout.write('generate-wrangler-types: Stripped GlobalProps interface (references build output).\n');
  }

  return;
}

/**
 * Generate Wrangler Types - Strip Trailing Whitespace.
 *
 * Removes trailing spaces from Wrangler's generated comments so the generated
 * declaration remains compatible with repository whitespace checks.
 *
 * @param {string} targetOutputFile - Target output file.
 *
 * @returns {void}
 *
 * @since 2.1.3
 */
function stripTrailingWhitespace(targetOutputFile) {
  const content = readFileSync(targetOutputFile, 'utf-8');
  const stripped = trimLineEnds(content);

  if (stripped !== content) {
    writeFileSync(targetOutputFile, stripped);

    process.stdout.write('generate-wrangler-types: Stripped trailing whitespace.\n');
  }

  return;
}

/**
 * Generate Wrangler Types - Build Fallback Config.
 *
 * Synthesizes a minimal valid wrangler.toml containing Mailmask's send_email
 * binding so CI environments without a local wrangler.toml generate complete
 * Cloudflare Workers runtime and Env types.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function buildFallbackConfig() {
  return [
    'name = "mailmask"',
    `compatibility_date = "${FALLBACK_COMPATIBILITY_DATE}"`,
    '',
    '[[send_email]]',
    'name = "MAILMASK_EMAIL"',
    '',
  ].join('\n');
}

/**
 * Generate Wrangler Types - Generate Wrangler Types.
 *
 * Generates Cloudflare Workers runtime type definitions from a local or root
 * wrangler.toml, or from a temporary config in os.tmpdir() when absent.
 * Always cleans up any temporary directory in a finally block.
 *
 * @param {{ outputFile?: string, packageDir?: string, projectRoot?: string, wranglerPath?: string }} [options] - Optional path overrides for tests.
 *
 * @returns {number}
 *
 * @since 2.0.0
 */
function generateWranglerTypes(options = {}) {
  const projectRoot = options['projectRoot'] ?? defaultProjectRoot;
  const packageDir = options['packageDir'] ?? defaultPackageDir;
  const outputFile = options['outputFile'] ?? defaultOutputFile;
  const localConfig = resolve(packageDir, 'wrangler.toml');
  const rootConfig = resolve(projectRoot, 'wrangler.toml');

  let wranglerConfig = undefined;
  let tempDir = undefined;

  if (existsSync(localConfig) === true) {
    wranglerConfig = localConfig;
  } else if (existsSync(rootConfig) === true) {
    wranglerConfig = rootConfig;
  }

  try {
    if (wranglerConfig === undefined) {
      tempDir = mkdtempSync(join(tmpdir(), 'mailmask-wrangler-types-'));
      wranglerConfig = join(tempDir, 'wrangler.toml');

      writeFileSync(wranglerConfig, buildFallbackConfig(), 'utf-8');

      process.stdout.write('generate-wrangler-types: wrangler.toml not found. Generating worker-configuration.d.ts from temporary config ...\n');
    } else {
      process.stdout.write('generate-wrangler-types: Regenerating worker-configuration.d.ts from wrangler.toml ...\n');
    }

    const wranglerPath = options['wranglerPath'] ?? createRequire(resolve(packageDir, 'package.json')).resolve('wrangler');
    const result = spawnSync(process.execPath, [
      wranglerPath,
      'types',
      '--config',
      wranglerConfig,
      '--strict-vars=false',
      outputFile,
    ], {
      cwd: packageDir,
      stdio: 'inherit',
    });

    if (result['status'] !== 0) {
      return result['status'] ?? 1;
    }

    stripGlobalProps(outputFile);
    stripTrailingWhitespace(outputFile);

    process.stdout.write('generate-wrangler-types: Done.\n');

    return 0;
  } finally {
    if (tempDir !== undefined) {
      rmSync(tempDir, {
        force: true,
        recursive: true,
      });
    }
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === scriptFile) {
  const exitCode = generateWranglerTypes();

  if (exitCode !== 0) {
    process.exitCode = exitCode;
  }
}

export {
  generateWranglerTypes,
};
