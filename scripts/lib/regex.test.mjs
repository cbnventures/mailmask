import { describe, expect, it } from 'vitest';

import {
  PATTERN_CLOUDFLARE_ACCOUNT_ID,
  PATTERN_CONTROL_CHARACTER,
  PATTERN_ENV_LINE,
  PATTERN_LINE_BREAK,
} from './regex.mjs';

/**
 * Lib - Regex - Regex.
 *
 * Wrangler output read by tail-logs may use CRLF on Windows, so the line break
 * pattern must split both endings without leaving a carriage return behind.
 *
 * @since 0.0.0
 */
describe('Regex', () => {
  it('accepts only 32-character hex account ids and finds control characters', () => {
    expect(PATTERN_CLOUDFLARE_ACCOUNT_ID.test('a'.repeat(32))).toBe(true);

    expect(PATTERN_CLOUDFLARE_ACCOUNT_ID.test('g'.repeat(32))).toBe(false);

    expect(PATTERN_CLOUDFLARE_ACCOUNT_ID.test('a'.repeat(31))).toBe(false);

    expect(PATTERN_CONTROL_CHARACTER.test('\u001b')).toBe(true);

    expect(PATTERN_CONTROL_CHARACTER.test('a')).toBe(false);

    return;
  });

  it('splits LF and CRLF output into the same lines', () => {
    const lines = [
      '{"a":1}',
      '{"b":2}',
      '',
    ];

    expect(lines.join('\r\n').split(PATTERN_LINE_BREAK)).toEqual(lines);

    expect(lines.join('\n').split(PATTERN_LINE_BREAK)).toEqual(lines);

    return;
  });

  it('reads the key and raw value of a .env line the way Bootstrap.loadEnv does', () => {
    expect('# CLOUDFLARE_API_TOKEN=commented'.match(PATTERN_ENV_LINE)).toBeNull();

    expect('export CLOUDFLARE_API_TOKEN=exported'.match(PATTERN_ENV_LINE)).toBeNull();

    expect('cloudflare_api_token=lowercase'.match(PATTERN_ENV_LINE)).toBeNull();

    expect(Array.from('OLD_CLOUDFLARE_API_TOKEN=stale'.match(PATTERN_ENV_LINE) ?? []).slice(1, 2)).toEqual(['OLD_CLOUDFLARE_API_TOKEN']);

    expect(Array.from('CLOUDFLARE_API_TOKEN="real-token" # note'.match(PATTERN_ENV_LINE) ?? []).slice(1)).toEqual([
      'CLOUDFLARE_API_TOKEN',
      '"real-token" # note',
    ]);

    return;
  });

  return;
});
