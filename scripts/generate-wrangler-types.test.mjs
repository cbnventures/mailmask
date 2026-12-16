import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { generateWranglerTypes } from './generate-wrangler-types.mjs';

/**
 * Generate Wrangler Types - Generate Wrangler Types.
 *
 * Exercises generateWranglerTypes against a fake Wrangler CLI in an isolated
 * temporary workspace so CI fallback, local config precedence, post-processing,
 * and temporary directory cleanup are verified without touching the repository.
 *
 * @since 0.0.0
 */
describe('generateWranglerTypes', () => {
  let sandboxRoot = '';
  let packageDir = '';
  let outputFile = '';
  let fakeWranglerPath = '';
  let recordPath = '';

  beforeEach(() => {
    sandboxRoot = mkdtempSync(join(tmpdir(), 'mailmask-wrangler-types-test-'));
    packageDir = join(sandboxRoot, 'packages', 'mailmask');
    outputFile = join(packageDir, 'worker-configuration.d.ts');
    fakeWranglerPath = join(sandboxRoot, 'fake-wrangler.cjs');
    recordPath = join(sandboxRoot, 'invocation.json');

    mkdirSync(packageDir, { recursive: true });

    const fakeWranglerSource = [
      'const fs = require("node:fs");',
      'const args = process.argv.slice(2);',
      'const configIndex = args.indexOf("--config");',
      'const configPath = args[configIndex + 1];',
      'const outPath = args[args.length - 1];',
      'const configContent = fs.readFileSync(configPath, "utf-8");',
      'fs.writeFileSync(process.env.MAILMASK_TEST_RECORD_PATH, JSON.stringify({ args, configPath, configContent }), "utf-8");',
      'if (process.env.MAILMASK_TEST_WRANGLER_FAIL === "1") { process.exit(2); }',
      'fs.writeFileSync(outPath, [',
      '  "declare namespace Cloudflare {  ",',
      '  "\\tinterface Env {",',
      '  "\\t\\tMAILMASK_EMAIL: SendEmail;",',
      '  "\\t}",',
      '  "\\tinterface GlobalProps {",',
      '  "\\t\\tmainModule: typeof import(\'./build/worker/index.js\');",',
      '  "\\t}",',
      '  "}",',
      '  "",',
      '].join(String.fromCharCode(10)), "utf-8");',
    ].join('\n');

    writeFileSync(fakeWranglerPath, `${fakeWranglerSource}\n`, 'utf-8');

    return;
  });

  afterEach(() => {
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_RECORD_PATH');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_WRANGLER_FAIL');

    if (sandboxRoot !== '' && existsSync(sandboxRoot) === true) {
      rmSync(sandboxRoot, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('generates types with a temporary wrangler.toml including MAILMASK_EMAIL when no config exists and cleans up tmpdir', () => {
    Reflect.set(process.env, 'MAILMASK_TEST_RECORD_PATH', recordPath);

    const status = generateWranglerTypes({
      outputFile,
      packageDir,
      projectRoot: sandboxRoot,
      wranglerPath: fakeWranglerPath,
    });

    expect(status).toBe(0);

    const record = JSON.parse(readFileSync(recordPath, 'utf-8'));
    const generated = readFileSync(outputFile, 'utf-8');

    expect(record['configPath'].startsWith(tmpdir())).toBe(true);

    expect(record['configContent']).toContain('name = "mailmask"');

    expect(record['configContent']).toContain('compatibility_date =');

    expect(record['configContent']).toContain('[[send_email]]');

    expect(record['configContent']).toContain('name = "MAILMASK_EMAIL"');

    expect(record['args']).toContain('--strict-vars=false');

    expect(generated).toContain('MAILMASK_EMAIL: SendEmail;');

    expect(generated).not.toContain('GlobalProps');

    expect(generated).not.toContain('{  ');

    expect(existsSync(dirname(record['configPath']))).toBe(false);

    return;
  });

  it('cleans up the temporary directory when wrangler exits with a non-zero status', () => {
    Reflect.set(process.env, 'MAILMASK_TEST_RECORD_PATH', recordPath);
    Reflect.set(process.env, 'MAILMASK_TEST_WRANGLER_FAIL', '1');

    const status = generateWranglerTypes({
      outputFile,
      packageDir,
      projectRoot: sandboxRoot,
      wranglerPath: fakeWranglerPath,
    });

    expect(status).toBe(2);

    const record = JSON.parse(readFileSync(recordPath, 'utf-8'));

    expect(record['configPath'].startsWith(tmpdir())).toBe(true);

    expect(existsSync(dirname(record['configPath']))).toBe(false);

    return;
  });

  it('uses an existing root wrangler.toml directly without creating a temp config', () => {
    const rootConfigPath = join(sandboxRoot, 'wrangler.toml');
    const customConfig = [
      'name = "custom-mailmask"',
      'compatibility_date = "2026-10-12"',
      '',
    ].join('\n');

    writeFileSync(rootConfigPath, customConfig, 'utf-8');

    Reflect.set(process.env, 'MAILMASK_TEST_RECORD_PATH', recordPath);

    const status = generateWranglerTypes({
      outputFile,
      packageDir,
      projectRoot: sandboxRoot,
      wranglerPath: fakeWranglerPath,
    });

    expect(status).toBe(0);

    const record = JSON.parse(readFileSync(recordPath, 'utf-8'));

    expect(record['configPath']).toBe(rootConfigPath);

    expect(record['configContent']).toBe(customConfig);

    expect(existsSync(rootConfigPath)).toBe(true);

    return;
  });

  it('prefers a package-local wrangler.toml over a root wrangler.toml', () => {
    const rootConfigPath = join(sandboxRoot, 'wrangler.toml');
    const localConfigPath = join(packageDir, 'wrangler.toml');

    writeFileSync(rootConfigPath, 'name = "root-mailmask"\n', 'utf-8');
    writeFileSync(localConfigPath, 'name = "local-mailmask"\n', 'utf-8');

    Reflect.set(process.env, 'MAILMASK_TEST_RECORD_PATH', recordPath);

    const status = generateWranglerTypes({
      outputFile,
      packageDir,
      projectRoot: sandboxRoot,
      wranglerPath: fakeWranglerPath,
    });

    expect(status).toBe(0);

    const record = JSON.parse(readFileSync(recordPath, 'utf-8'));

    expect(record['configPath']).toBe(localConfigPath);

    expect(record['configContent']).toBe('name = "local-mailmask"\n');

    return;
  });

  return;
});
