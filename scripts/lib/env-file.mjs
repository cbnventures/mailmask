import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { PATTERN_ENV_LINE, PATTERN_LINE_BREAK } from './regex.mjs';

/**
 * Lib - Env File - Is Env Value Tail.
 *
 * Whether the text after a closing quote is empty or a comment, matching Nova's
 * Bootstrap.loadEnv, so a quoted value followed by stray text is rejected.
 *
 * @param {string} tail - Tail.
 *
 * @returns {boolean}
 *
 * @since 0.0.0
 */
function isEnvValueTail(tail) {
  const trimmedTail = tail.trim();

  return trimmedTail === '' || trimmedTail.startsWith('#') === true;
}

/**
 * Lib - Env File - Parse Env Value.
 *
 * Unquotes a raw .env value like Nova's Bootstrap.loadEnv: "..." unescapes \\ and \",
 * '...' is literal, and an unquoted value keeps its "#" text. An unterminated or
 * trailing-text quoted value gives undefined.
 *
 * @param {string} rawValue - Raw value.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function parseEnvValue(rawValue) {
  const trimmedValue = rawValue.trim();

  if (trimmedValue.startsWith('\'') === true) {
    const singleQuoteEnd = trimmedValue.indexOf('\'', 1);

    if (singleQuoteEnd < 0 || isEnvValueTail(trimmedValue.slice(singleQuoteEnd + 1)) === false) {
      return undefined;
    }

    return trimmedValue.slice(1, singleQuoteEnd);
  }

  if (trimmedValue.startsWith('"') === false) {
    return trimmedValue;
  }

  let result = '';
  let escaped = false;
  let position = 1;

  for (const character of trimmedValue.slice(1)) {
    // Advance by UTF-16 code units so a surrogate pair keeps "slice" aligned.
    position += character.length;

    if (escaped === true) {
      // Only an escaped backslash or double quote is unescaped; any other pair stays literal.
      result += (character === '\\' || character === '"') ? character : `\\${character}`;

      escaped = false;

      continue;
    }

    if (character === '\\') {
      escaped = true;

      continue;
    }

    if (character === '"') {
      return (isEnvValueTail(trimmedValue.slice(position)) === true) ? result : undefined;
    }

    result += character;
  }

  return undefined;
}

/**
 * Lib - Env File - Read Env File Value.
 *
 * Reads one value from a .env file following Nova's Bootstrap.loadEnv: blank, "#" and
 * "export KEY=value" lines are skipped, a malformed value is skipped, and the first valid
 * line for the key wins. Returns undefined when the file or key is missing or empty.
 *
 * @param {string} envPath - Env path.
 * @param {string} key     - Key.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
function readEnvFileValue(envPath, key) {
  if (existsSync(envPath) === false) {
    return undefined;
  }

  for (const line of readFileSync(envPath, 'utf-8').split(PATTERN_LINE_BREAK)) {
    const trimmedLine = line.trim();

    if (trimmedLine === '' || trimmedLine.startsWith('#') === true) {
      continue;
    }

    const match = trimmedLine.match(PATTERN_ENV_LINE);

    if (match === null || match[1] !== key) {
      continue;
    }

    const value = parseEnvValue(match[2] ?? '');

    if (value === undefined) {
      continue;
    }

    return (value !== '') ? value : undefined;
  }

  return undefined;
}

/**
 * Lib - Env File - Read Value Beside Config.
 *
 * Reads one key from the .env next to the chosen config.json, parsed the way Nova's
 * Bootstrap.loadEnv reads it, then from the shell. No other .env is read.
 *
 * @param {string}                             configPath - Config path.
 * @param {string}                             key        - Key.
 * @param {Record<string, string | undefined>} shellEnv   - Shell env.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function readValueBesideConfig(configPath, key, shellEnv) {
  const fileValue = readEnvFileValue(join(dirname(configPath), '.env'), key);

  if (fileValue !== undefined) {
    return fileValue;
  }

  const shellValue = shellEnv[key];

  return (shellValue !== undefined && shellValue.trim() !== '') ? shellValue.trim() : undefined;
}

/**
 * Lib - Env File - Read Token Beside Config.
 *
 * Reads CLOUDFLARE_API_TOKEN from the .env next to the chosen config.json, parsed the
 * way Nova's Bootstrap.loadEnv reads it, and falls back to the shell only when that file
 * lacks the key. No other .env is read.
 *
 * @param {string}                             configPath - Config path.
 * @param {Record<string, string | undefined>} shellEnv   - Shell env.
 *
 * @returns {string | undefined}
 *
 * @since 0.0.0
 */
export function readTokenBesideConfig(configPath, shellEnv) {
  return readValueBesideConfig(configPath, 'CLOUDFLARE_API_TOKEN', shellEnv);
}

/**
 * Lib - Env File - Build Wrangler Env.
 *
 * A copy of the env for a Wrangler child process, with CLOUDFLARE_API_TOKEN set to the
 * token beside config.json and CLOUDFLARE_ACCOUNT_ID to a non-empty resolved account, so
 * shell values never replace the worker's own. The base env is never changed.
 *
 * @param {Record<string, string | undefined>} baseEnv     - Base env.
 * @param {string | undefined}                 token       - Token.
 * @param {string | undefined}                 [accountId] - Account id.
 *
 * @returns {Record<string, string | undefined>}
 *
 * @since 0.0.0
 */
export function buildWranglerEnv(baseEnv, token, accountId = undefined) {
  return {
    ...baseEnv,
    ...((token !== undefined) ? { CLOUDFLARE_API_TOKEN: token } : {}),
    ...((accountId !== undefined && accountId !== '') ? { CLOUDFLARE_ACCOUNT_ID: accountId } : {}),
  };
}

/**
 * Lib - Env File - Build Wrangler Dev Env.
 *
 * The Wrangler env for wrangler dev. Wrangler binds the worker .env into the local
 * Worker when no .dev.vars exists, which would hand it the deploy token, so that
 * fallback is turned off. A .dev.vars file still loads.
 *
 * @param {Record<string, string | undefined>} baseEnv - Base env.
 * @param {string | undefined}                 token   - Token.
 *
 * @returns {Record<string, string | undefined>}
 *
 * @since 0.0.0
 */
export function buildWranglerDevEnv(baseEnv, token) {
  return {
    ...buildWranglerEnv(baseEnv, token),
    CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
  };
}
