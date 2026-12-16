import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Bootstrap } from '@cbnventures/nova/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  buildWranglerDevEnv,
  buildWranglerEnv,
  readTokenBesideConfig,
  readValueBesideConfig,
} from './env-file.mjs';

/**
 * Lib - Env File - Read Token Beside Config.
 *
 * The tail script must read the Cloudflare API token only from the .env next to
 * the chosen config.json, falling back to the shell, and never from the working directory.
 *
 * @since 0.0.0
 */
describe('readTokenBesideConfig', () => {
  let tempRoot = '';

  let workDir = '';

  let configDir = '';

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-env-file-test-'));
    workDir = join(tempRoot, 'work');
    configDir = join(tempRoot, 'config-home', 'mailmask', 'worker-a');

    mkdirSync(workDir, { recursive: true });
    mkdirSync(configDir, { recursive: true });

    writeFileSync(join(configDir, 'config.json'), '{}', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_API_TOKEN=cwd-token\n', 'utf-8');

    vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('reads any key from the config folder env before the shell', () => {
    writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=cwd-account\n', 'utf-8');

    expect(readValueBesideConfig(join(configDir, 'config.json'), 'CLOUDFLARE_ACCOUNT_ID', {})).toBeUndefined();

    expect(readValueBesideConfig(join(configDir, 'config.json'), 'CLOUDFLARE_ACCOUNT_ID', { CLOUDFLARE_ACCOUNT_ID: ' shell-account ' })).toBe('shell-account');

    writeFileSync(join(configDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=worker-account\n', 'utf-8');

    expect(readValueBesideConfig(join(configDir, 'config.json'), 'CLOUDFLARE_ACCOUNT_ID', { CLOUDFLARE_ACCOUNT_ID: 'shell-account' })).toBe('worker-account');

    return;
  });

  it('ignores a working directory env when the config folder has none', () => {
    expect(readTokenBesideConfig(join(configDir, 'config.json'), {})).toBeUndefined();

    return;
  });

  it('falls back to the shell when the config folder env lacks the key', () => {
    writeFileSync(join(configDir, '.env'), [
      '# CLOUDFLARE_API_TOKEN=commented-token',
      'OTHER_KEY=value',
      '',
    ].join('\n'), 'utf-8');

    expect(readTokenBesideConfig(join(configDir, 'config.json'), { CLOUDFLARE_API_TOKEN: ' shell-token ' })).toBe('shell-token');

    return;
  });

  it('skips commented and look-alike keys before the real token line', () => {
    writeFileSync(join(configDir, '.env'), [
      '# CLOUDFLARE_API_TOKEN=old',
      'OLD_CLOUDFLARE_API_TOKEN=stale',
      'CLOUDFLARE_API_TOKEN=real-token',
      '',
    ].join('\r\n'), 'utf-8');

    expect(readTokenBesideConfig(join(configDir, 'config.json'), {})).toBe('real-token');

    return;
  });

  it('prefers the env next to the config over the shell', () => {
    writeFileSync(join(configDir, '.env'), 'CLOUDFLARE_API_TOKEN="worker-token"\n', 'utf-8');

    expect(readTokenBesideConfig(join(configDir, 'config.json'), { CLOUDFLARE_API_TOKEN: 'shell-token' })).toBe('worker-token');

    return;
  });

  it('reads the token the same way Bootstrap.loadEnv does', () => {
    const cases = [
      [
        'CLOUDFLARE_API_TOKEN="tok#en" # comment',
        'tok#en',
      ],
      [
        'CLOUDFLARE_API_TOKEN=\'tok#en\' # comment',
        'tok#en',
      ],
      [
        'CLOUDFLARE_API_TOKEN="tok\\"en"',
        'tok"en',
      ],
      [
        'CLOUDFLARE_API_TOKEN=plain-token',
        'plain-token',
      ],
      [
        '   CLOUDFLARE_API_TOKEN=indented-token   ',
        'indented-token',
      ],
      [
        '\texport CLOUDFLARE_API_TOKEN="exported # token"',
        undefined,
      ],
      [
        'CLOUDFLARE_API_TOKEN=plain-token # kept as written',
        'plain-token # kept as written',
      ],
      [
        'export CLOUDFLARE_API_TOKEN=exported-token',
        undefined,
      ],
      [
        '# CLOUDFLARE_API_TOKEN=commented-token',
        undefined,
      ],
      [
        'CLOUDFLARE_API_TOKEN="unterminated',
        undefined,
      ],
      [
        'CLOUDFLARE_API_TOKEN="token" trailing',
        undefined,
      ],
      [
        [
          'CLOUDFLARE_API_TOKEN=',
          'CLOUDFLARE_API_TOKEN=second-token',
        ].join('\r\n'),
        undefined,
      ],
      [
        [
          'CLOUDFLARE_API_TOKEN=first-token',
          'CLOUDFLARE_API_TOKEN=second-token',
        ].join('\n'),
        'first-token',
      ],
    ];
    const previousToken = process.env['CLOUDFLARE_API_TOKEN'];

    try {
      for (const testCase of cases) {
        writeFileSync(join(configDir, '.env'), `${testCase[0]}\n`, 'utf-8');

        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

        Bootstrap.loadEnv(configDir);

        const loaded = process.env['CLOUDFLARE_API_TOKEN'];

        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

        expect([
          testCase[0],
          (loaded === '') ? undefined : loaded,
        ]).toEqual(testCase);

        expect([
          testCase[0],
          readTokenBesideConfig(join(configDir, 'config.json'), {}),
        ]).toEqual(testCase);
      }
    } finally {
      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }
    }

    return;
  });

  it('hands Wrangler the account the script resolved over one exported in the shell', () => {
    const shellEnv = {
      PATH: '/usr/bin',
      CLOUDFLARE_ACCOUNT_ID: 'other-worker-account',
    };
    const wranglerEnv = buildWranglerEnv(shellEnv, 'worker-token', 'worker-account');

    expect(wranglerEnv['CLOUDFLARE_ACCOUNT_ID']).toBe('worker-account');

    expect(wranglerEnv['CLOUDFLARE_API_TOKEN']).toBe('worker-token');

    expect(shellEnv['CLOUDFLARE_ACCOUNT_ID']).toBe('other-worker-account');

    expect(buildWranglerEnv(shellEnv, 'worker-token')['CLOUDFLARE_ACCOUNT_ID']).toBe('other-worker-account');

    return;
  });

  it('hands Wrangler the worker token over an exported shell token', () => {
    const shellEnv = {
      PATH: '/usr/bin',
      CLOUDFLARE_API_TOKEN: 'shell-token',
    };

    writeFileSync(join(configDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    const wranglerEnv = buildWranglerEnv(shellEnv, readTokenBesideConfig(join(configDir, 'config.json'), shellEnv));

    expect(wranglerEnv['CLOUDFLARE_API_TOKEN']).toBe('worker-token');

    expect(wranglerEnv['PATH']).toBe('/usr/bin');

    expect(shellEnv['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

    return;
  });

  it('sets the account only when it is not empty and never changes the base env', () => {
    const shellEnv = Object.freeze({
      PATH: '/usr/bin',
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
    });

    expect(buildWranglerEnv(shellEnv, 'worker-token', '')).toStrictEqual({
      PATH: '/usr/bin',
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
      CLOUDFLARE_API_TOKEN: 'worker-token',
    });

    expect(buildWranglerEnv(shellEnv, undefined, 'worker-account')).toStrictEqual({
      PATH: '/usr/bin',
      CLOUDFLARE_ACCOUNT_ID: 'worker-account',
    });

    expect(shellEnv).toStrictEqual({
      PATH: '/usr/bin',
      CLOUDFLARE_ACCOUNT_ID: 'shell-account',
    });

    return;
  });

  it('stops wrangler dev from binding the worker .env into the local Worker', () => {
    const shellEnv = Object.freeze({
      PATH: '/usr/bin',
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'true',
    });
    const devEnv = buildWranglerDevEnv(shellEnv, 'worker-token');

    expect(devEnv).toStrictEqual({
      PATH: '/usr/bin',
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
      CLOUDFLARE_API_TOKEN: 'worker-token',
    });

    expect(buildWranglerDevEnv({ PATH: '/usr/bin' }, undefined)).toStrictEqual({
      PATH: '/usr/bin',
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: 'false',
    });

    expect(shellEnv['CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV']).toBe('true');

    return;
  });

  it('copies the env unchanged when no token was found', () => {
    const shellEnv = { PATH: '/usr/bin' };
    const wranglerEnv = buildWranglerEnv(shellEnv, undefined);

    expect(wranglerEnv).toStrictEqual({ PATH: '/usr/bin' });

    expect(wranglerEnv).not.toBe(shellEnv);

    return;
  });

  return;
});
