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

import { Logger } from '@cbnventures/nova/toolkit';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createProgram, main } from '../../cli/index.js';
import { interactiveMenu } from '../../cli/menu/interactive.js';
import { APP_NAME, CONFIG_FILE_NAME, DEFAULT_WORKER_FOLDER } from '../../lib/item.js';
import { Runner as TelnyxAdapter } from '../../lib/telnyx.js';

import type {
  Tests_Cli_Index_CliMenuInteractiveJs_InteractiveMenuMock,
  Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_AlphaConfig,
  Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_CustomConfigPath,
  Tests_Cli_Index_CreateProgram_ConfigHome,
  Tests_Cli_Index_CreateProgram_CwdSpy,
  Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_ConfigPath,
  Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Messages,
  Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Output,
  Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Saved,
  Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_StdoutSpy,
  Tests_Cli_Index_CreateProgram_HandsTheBareCommandToTheInteractiveMenu_DefaultConfigPath,
  Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Cases,
  Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CustomConfigPath,
  Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Output,
  Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_StdoutSpy,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_CommandLines,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_ConfigPath,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Output,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_PublicKey,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Saved,
  Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_StdoutSpy,
  Tests_Cli_Index_CreateProgram_PreviousAppData,
  Tests_Cli_Index_CreateProgram_PreviousXdgConfigHome,
  Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_CustomConfigPath,
  Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_SearchSpy,
  Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLines,
  Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ConfigPath,
  Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ErrorSpy,
  Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ConfigPath,
  Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ErrorSpy,
  Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_PreviousExitCode,
  Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ValidConfigPath,
  Tests_Cli_Index_CreateProgram_TempRoot,
  Tests_Cli_Index_CreateProgram_WorkDir,
  Tests_Cli_Index_RunCli_Args,
  Tests_Cli_Index_RunCli_Returns,
  Tests_Cli_Index_WriteTestConfig_ConfigPath,
  Tests_Cli_Index_WriteTestConfig_ProviderName,
  Tests_Cli_Index_WriteTestConfig_Returns,
  Tests_Cli_Index_WriteTestConfig_WorkerName,
} from '../../types/tests/cli/index.test.d.ts';

vi.mock('../../cli/menu/interactive.js', () => {
  const interactiveMenuMock: Tests_Cli_Index_CliMenuInteractiveJs_InteractiveMenuMock = vi.fn();

  return { interactiveMenu: interactiveMenuMock };
});

/**
 * Tests - CLI - Run CLI.
 *
 * Parses one command line through a fresh program, the same way the "mailmask"
 * bin does, so each call starts without options left over from the last one.
 *
 * @param {Tests_Cli_Index_RunCli_Args} args - Args.
 *
 * @returns {Tests_Cli_Index_RunCli_Returns}
 *
 * @since 1.3.0
 */
async function runCli(args: Tests_Cli_Index_RunCli_Args): Tests_Cli_Index_RunCli_Returns {
  await createProgram().parseAsync([
    'node',
    'mailmask',
    ...args,
  ]);

  return;
}

/**
 * Tests - CLI - Write Test Config.
 *
 * Writes a minimal valid config.json with one Telnyx provider, so each case can
 * tell which config file the CLI read from its worker name or provider name.
 *
 * @param {Tests_Cli_Index_WriteTestConfig_ConfigPath}   configPath   - Config path.
 * @param {Tests_Cli_Index_WriteTestConfig_WorkerName}   workerName   - Worker name.
 * @param {Tests_Cli_Index_WriteTestConfig_ProviderName} providerName - Provider name.
 *
 * @returns {Tests_Cli_Index_WriteTestConfig_Returns}
 *
 * @since 1.3.0
 */
function writeTestConfig(configPath: Tests_Cli_Index_WriteTestConfig_ConfigPath, workerName: Tests_Cli_Index_WriteTestConfig_WorkerName, providerName: Tests_Cli_Index_WriteTestConfig_ProviderName): Tests_Cli_Index_WriteTestConfig_Returns {
  writeFileSync(configPath, JSON.stringify({
    destinations: [{
      name: 'personal',
      email: 'me@inbox.test',
    }],
    aliases: [],
    phone_providers: [{
      type: 'telnyx',
      name: providerName,
      api_key: 'KEY_TEST_ONLY',
      public_key: 'cHVibGljLWtleS1wbGFjZWhvbGRlci0zMi1ieXRlcyE=',
    }],
    notifiers: [],
    settings: {
      worker_name: workerName,
      base_domain: 'mail.example.com',
      subaddressing: true,
      add_alias_headers: true,
    },
  }), 'utf-8');

  return;
}

/**
 * Tests - CLI - Create Program.
 *
 * @since 1.3.0
 */
describe('createProgram', () => {
  let tempRoot: Tests_Cli_Index_CreateProgram_TempRoot = '';
  let configHome: Tests_Cli_Index_CreateProgram_ConfigHome = '';
  let workDir: Tests_Cli_Index_CreateProgram_WorkDir = '';
  let previousXdgConfigHome: Tests_Cli_Index_CreateProgram_PreviousXdgConfigHome = undefined;
  let previousAppData: Tests_Cli_Index_CreateProgram_PreviousAppData = undefined;
  let cwdSpy: Tests_Cli_Index_CreateProgram_CwdSpy = undefined;

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-cli-index-test-'));
    configHome = join(tempRoot, 'config-home');
    workDir = join(tempRoot, 'work');

    mkdirSync(configHome, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    previousXdgConfigHome = process.env['XDG_CONFIG_HOME'];
    previousAppData = process.env['APPDATA'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    return;
  });

  afterEach(() => {
    if (cwdSpy !== undefined) {
      cwdSpy.mockRestore();
    }

    vi.restoreAllMocks();

    if (previousXdgConfigHome === undefined) {
      Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
    } else {
      Reflect.set(process.env, 'XDG_CONFIG_HOME', previousXdgConfigHome);
    }

    if (previousAppData === undefined) {
      Reflect.deleteProperty(process.env, 'APPDATA');
    } else {
      Reflect.set(process.env, 'APPDATA', previousAppData);
    }

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('reads short c after phone search as the country', async () => {
    const customConfigPath: Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_CustomConfigPath = join(workDir, 'custom.json');
    const searchSpy: Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_SearchSpy = vi.spyOn(TelnyxAdapter, 'searchNumbers').mockResolvedValue([]);

    writeTestConfig(join(workDir, CONFIG_FILE_NAME), 'mailmask-cwd', 'telnyx');
    writeTestConfig(customConfigPath, 'mailmask-custom', 'telnyx-custom');

    await createProgram().parseAsync([
      'node',
      'mailmask',
      'phone',
      'search',
      'telnyx',
      '-c',
      'CA',
    ]);

    expect(searchSpy).toHaveBeenCalledTimes(1);

    expect(searchSpy).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'telnyx' }), {
      countryCode: 'CA',
      areaCode: undefined,
      limit: 10,
    });

    await createProgram().parseAsync([
      'node',
      'mailmask',
      'phone',
      'search',
      'telnyx-custom',
      '--config',
      customConfigPath,
      '-c',
      'gb',
    ]);

    expect(searchSpy).toHaveBeenCalledTimes(2);

    expect(searchSpy).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'telnyx-custom' }), {
      countryCode: 'GB',
      areaCode: undefined,
      limit: 10,
    });

    return;
  });

  it('keeps config and worker options on other subcommands', async () => {
    const customConfigPath: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CustomConfigPath = join(workDir, 'custom.json');
    const stdoutSpy: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const cases: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Cases = [
      {
        args: [
          'settings',
          'show',
          '-c',
          customConfigPath,
        ],
        workerName: 'mailmask-custom',
      },
      {
        args: [
          'settings',
          'show',
          '--config',
          customConfigPath,
        ],
        workerName: 'mailmask-custom',
      },
      {
        args: [
          'settings',
          'show',
          '-w',
          'work-mail',
        ],
        workerName: 'mailmask-folder',
      },
      {
        args: [
          '-c',
          customConfigPath,
          'settings',
          'show',
        ],
        workerName: 'mailmask-custom',
      },
      {
        args: [
          '-w',
          'work-mail',
          'settings',
          'show',
        ],
        workerName: 'mailmask-folder',
      },
      {
        args: [
          'settings',
          'show',
        ],
        workerName: 'mailmask-cwd',
      },
    ];

    mkdirSync(join(configHome, APP_NAME, 'work-mail'), { recursive: true });

    writeTestConfig(join(workDir, CONFIG_FILE_NAME), 'mailmask-cwd', 'telnyx');
    writeTestConfig(customConfigPath, 'mailmask-custom', 'telnyx');
    writeTestConfig(join(configHome, APP_NAME, 'work-mail', CONFIG_FILE_NAME), 'mailmask-folder', 'telnyx');

    for (const testCase of cases) {
      stdoutSpy.mockClear();

      await createProgram().parseAsync([
        'node',
        'mailmask',
        ...testCase['args'],
      ]);

      const output: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Output = stdoutSpy.mock.calls.map((call) => String(call[0])).join('');

      expect(output).toContain(`worker_name\t${testCase['workerName']}\n`);
    }

    return;
  });

  it('adds the worker folder to deploy hints', async () => {
    const alphaConfig: Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_AlphaConfig = join(configHome, APP_NAME, 'alpha', CONFIG_FILE_NAME);
    const customConfigPath: Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_CustomConfigPath = join(workDir, 'custom.json');

    mkdirSync(dirname(alphaConfig), { recursive: true });

    writeTestConfig(alphaConfig, 'mailmask-alpha', 'telnyx');
    writeTestConfig(customConfigPath, 'mailmask-custom', 'telnyx');

    await createProgram().parseAsync([
      'node',
      'mailmask',
      'destination',
      'edit',
      'personal',
      '--email',
      'me2@inbox.test',
      '-w',
      'alpha',
    ]);

    expect(Logger['info']).toHaveBeenCalledWith('Destination "personal" (me2@inbox.test) updated. Run "npx mailmask deploy --worker alpha" to apply.');

    await createProgram().parseAsync([
      'node',
      'mailmask',
      'destination',
      'edit',
      'personal',
      '--email',
      'me3@inbox.test',
      '-c',
      customConfigPath,
    ]);

    expect(Logger['info']).toHaveBeenCalledWith('Destination "personal" (me3@inbox.test) updated. Run "npx mailmask deploy" to apply.');

    return;
  });

  it('manages resources through direct commands', async () => {
    const configPath: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_ConfigPath = join(workDir, 'custom.json');
    const stdoutSpy: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const publicKey: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_PublicKey = 'cHVibGljLWtleS1wbGFjZWhvbGRlci0zMi1ieXRlcyE=';
    const commandLines: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_CommandLines = [
      [
        'destination',
        'add',
        ' home ',
        ' Me@Home.test ',
        '--phone',
        '+15550100300',
      ],
      [
        'destination',
        'add',
        'work',
        'work@inbox.test',
      ],
      [
        'destination',
        'edit',
        'work',
        '--email',
        'work2@inbox.test',
        '--phone',
        '+15550100301',
      ],
      [
        'destination',
        'edit',
        'work',
        '--clear-phone',
      ],
      [
        'destination',
        'edit',
        'work',
        '--name',
        'office',
      ],
      [
        'destination',
        'phone',
        'office',
        '+15550100302',
      ],
      [
        'destination',
        'phone',
        'office',
        'none',
      ],
      [
        'destination',
        'add',
        'spare',
        'spare@inbox.test',
      ],
      [
        'destination',
        'remove',
        'spare',
      ],
      [
        'destination',
        'list',
      ],
      [
        'alias',
        'add',
        '-d',
        'personal',
        '-a',
        'shop',
        '-l',
        'Shop',
        '-e',
        '7d',
        '--allow',
        '*@shop.com, ',
        '--block',
        'spam@junk.test',
      ],
      [
        'alias',
        'add',
        '-d',
        'personal',
        '-s',
        'random',
      ],
      [
        'alias',
        'edit',
        'shop',
        '--label',
        'Store',
        '--destination',
        'office',
        '--expires',
        'never',
        '--allow',
        'a@shop.com',
        '--block',
        'b@junk.test',
        '--disable',
      ],
      [
        'alias',
        'edit',
        'shop',
        '--clear-label',
        '--clear-allow',
        '--clear-block',
        '--enable',
        '-a',
        'store',
      ],
      [
        'alias',
        'enable',
        'store',
      ],
      [
        'alias',
        'disable',
        'store',
      ],
      [
        'alias',
        'expire',
        'store',
        '30d',
      ],
      [
        'alias',
        'expire',
        'store',
        'never',
      ],
      [
        'alias',
        'list',
      ],
      [
        'alias',
        'add',
        '-d',
        'personal',
        '-a',
        'gone',
      ],
      [
        'alias',
        'remove',
        'gone',
      ],
      [
        'notifier',
        'add-apprise',
        'apprise',
        '--url',
        'https://apprise.example.com',
        '--urls',
        'tgram://token/chat',
      ],
      [
        'notifier',
        'add-apprise',
        'apprise-bare',
        '--url',
        'https://apprise.example.com',
      ],
      [
        'notifier',
        'add-discord',
        'discord',
        '--webhook-url',
        'https://discord.com/api/webhooks/1/abc',
      ],
      [
        'notifier',
        'add-email',
        'email',
        '--from',
        'alerts@mail.example.com',
        '--to',
        'me@inbox.test',
      ],
      [
        'notifier',
        'add-gotify',
        'gotify',
        '--url',
        'https://gotify.example.com',
        '--token',
        'gotify-token',
      ],
      [
        'notifier',
        'add-matrix',
        'matrix',
        '--homeserver-url',
        'https://matrix.example.com',
        '--room-id',
        '!room:example.com',
        '--access-token',
        'matrix-token',
      ],
      [
        'notifier',
        'add-ntfy',
        'ntfy',
        '--server',
        'https://ntfy.example.com',
        '--topic',
        'mail',
        '--token',
        'tk_test',
      ],
      [
        'notifier',
        'add-reverse-proxy',
        'proxy',
        '--url',
        'https://proxy.example.com/context',
        '--token',
        'proxy-token',
      ],
      [
        'notifier',
        'add-reverse-proxy',
        'proxy-open',
        '--url',
        'https://proxy.example.com/open',
      ],
      [
        'notifier',
        'add-pushover',
        'pushover',
        '--user-key',
        'user-key',
        '--app-token',
        'app-token',
      ],
      [
        'notifier',
        'add-slack',
        'slack',
        '--webhook-url',
        'https://hooks.slack.com/services/T/B/C',
      ],
      [
        'notifier',
        'add-telegram',
        'telegram',
        '--bot-token',
        '123:abc',
        '--chat-id',
        '42',
      ],
      [
        'notifier',
        'add-webhook',
        'webhook',
        '--url',
        'https://hooks.example.com/mail',
        '--token',
        'hook-token',
      ],
      [
        'notifier',
        'add-webhook',
        'webhook-open',
        '--url',
        'https://hooks.example.com/open',
      ],
      [
        'notifier',
        'edit',
        'apprise',
        '--name',
        'apprise-main',
        '--url',
        'https://apprise2.example.com',
        '--urls',
        'tgram://token/other',
      ],
      [
        'notifier',
        'edit',
        'apprise-main',
        '--clear-urls',
      ],
      [
        'notifier',
        'edit',
        'discord',
        '--webhook-url',
        'https://discord.com/api/webhooks/2/def',
      ],
      [
        'notifier',
        'edit',
        'email',
        '--from',
        'notices@mail.example.com',
        '--to',
        'work2@inbox.test',
      ],
      [
        'notifier',
        'edit',
        'matrix',
        '--homeserver-url',
        'https://matrix2.example.com',
        '--room-id',
        '!other:example.com',
        '--access-token',
        'matrix-token-2',
      ],
      [
        'notifier',
        'edit',
        'ntfy',
        '--server',
        'https://ntfy2.example.com',
        '--topic',
        'alerts',
      ],
      [
        'notifier',
        'edit',
        'pushover',
        '--user-key',
        'user-key-2',
        '--app-token',
        'app-token-2',
      ],
      [
        'notifier',
        'edit',
        'telegram',
        '--bot-token',
        '456:def',
        '--chat-id',
        '43',
      ],
      [
        'notifier',
        'edit',
        'webhook',
        '--token',
        'hook-token-2',
      ],
      [
        'notifier',
        'edit',
        'webhook',
        '--clear-token',
      ],
      [
        'notifier',
        'list',
      ],
      [
        'notifier',
        'remove',
        'webhook-open',
      ],
      [
        'phone',
        'provider',
        'add-telnyx',
        'telnyx',
        '--api-key',
        'KEY_TEST_ONLY',
        '--public-key',
        publicKey,
        '--countries',
        'us, ca',
      ],
      [
        'phone',
        'provider',
        'add-telnyx',
        'telnyx-any',
        '--api-key',
        'KEY_TEST_ONLY',
        '--public-key',
        publicKey,
      ],
      [
        'phone',
        'provider',
        'add-plivo',
        'plivo',
        '--auth-id',
        'AUTH_ID',
        '--auth-token',
        'AUTH_TOKEN',
      ],
      [
        'phone',
        'provider',
        'edit',
        'telnyx',
        '--name',
        'telnyx-main',
        '--api-key',
        'KEY_TEST_TWO',
        '--public-key',
        publicKey,
        '--countries',
        'GB',
      ],
      [
        'phone',
        'provider',
        'edit',
        'telnyx-main',
        '--clear-countries',
      ],
      [
        'phone',
        'provider',
        'edit',
        'plivo',
        '--auth-id',
        'AUTH_ID_2',
        '--auth-token',
        'AUTH_TOKEN_2',
      ],
      [
        'phone',
        'provider',
        'remove',
        'telnyx-any',
      ],
      [
        'phone',
        'provider',
        'list',
      ],
      [
        'phone',
        'provider',
        'connect',
      ],
      [
        'phone',
        'list',
      ],
      [
        'settings',
        'edit',
        '--worker-name',
        ' mailmask-edited ',
        '--base-domain',
        ' Mail.Example.com ',
        '--subaddressing',
        'off',
        '--add-alias-headers',
        'ON',
        '--send-from-aliases',
        'false',
      ],
      [
        'settings',
        'show',
      ],
      ['validate'],
      ['generate'],
    ];

    writeTestConfig(configPath, 'mailmask-custom', 'telnyx-seed');

    for (const commandLine of commandLines) {
      await runCli([
        ...commandLine,
        '-c',
        configPath,
      ]);
    }

    const saved: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Saved = JSON.parse(readFileSync(configPath, 'utf-8'));
    const output: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Output = stdoutSpy.mock.calls.map((call) => String(call[0])).join('');

    expect(saved['destinations'].map((destination) => destination['name'])).toEqual([
      'home',
      'office',
      'personal',
    ]);

    expect(saved['destinations'][0]).toEqual({
      name: 'home',
      email: 'me@home.test',
      phone: '+15550100300',
    });

    expect(saved['aliases'].find((alias) => alias['address'] === 'store')).toEqual(expect.objectContaining({
      destination: 'office',
      enabled: false,
    }));

    expect(saved['aliases'].some((alias) => alias['address'] === 'gone')).toBe(false);

    expect(saved['notifiers'].map((notifier) => notifier['name']).sort()).toEqual([
      'apprise-bare',
      'apprise-main',
      'discord',
      'email',
      'gotify',
      'matrix',
      'ntfy',
      'proxy',
      'proxy-open',
      'pushover',
      'slack',
      'telegram',
      'webhook',
    ]);

    expect(saved['phone_providers'].map((provider) => provider['name'])).toEqual([
      'plivo',
      'telnyx-main',
      'telnyx-seed',
    ]);

    expect(saved['settings']).toEqual(expect.objectContaining({
      worker_name: 'mailmask-edited',
      base_domain: 'mail.example.com',
      subaddressing: false,
      add_alias_headers: true,
      send_from_aliases: false,
    }));

    expect(output).toContain('office\twork2@inbox.test\t\n');

    expect(output).toContain('send_from_aliases\tfalse\n');

    expect(existsSync(join(workDir, 'wrangler.toml'))).toBe(true);

    return;
  });

  it('rejects invalid direct commands', async () => {
    const configPath: Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ConfigPath = join(workDir, 'custom.json');
    const errorSpy: Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);
    const commandLines: Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLines = [
      {
        args: [
          'alias',
          'edit',
          'shop',
        ],
        message: 'Provide at least one field to update (e.g. --label, --address, --destination, --expires, --allow, --block).',
      },
      {
        args: [
          'alias',
          'edit',
          'shop',
          '--enable',
          '--disable',
        ],
        message: 'Cannot use --enable and --disable together.',
      },
      {
        args: [
          'destination',
          'edit',
          'personal',
        ],
        message: 'Provide at least one field to update (--name, --email, --phone, or --clear-phone).',
      },
      {
        args: [
          'notifier',
          'edit',
          'missing',
        ],
        message: 'Provide at least one field to update.',
      },
      {
        args: [
          'phone',
          'provider',
          'edit',
          'telnyx',
        ],
        message: 'Provide at least one field to update.',
      },
      {
        args: [
          'phone',
          'edit',
          '+15550100400',
        ],
        message: 'Provide at least one field to update (e.g. --label, --destination, --expires, --allow, --block).',
      },
      {
        args: [
          'phone',
          'edit',
          '+15550100400',
          '--enable',
          '--disable',
        ],
        message: 'Cannot use --enable and --disable together.',
      },
      {
        args: [
          'settings',
          'edit',
        ],
        message: 'Provide at least one setting to update (--worker-name, --base-domain, --subaddressing, --add-alias-headers, or --send-from-aliases).',
      },
      {
        args: [
          'settings',
          'edit',
          '--subaddressing',
          'maybe',
        ],
        message: 'Invalid value "maybe" for --subaddressing. Use "on", "off", "true", or "false".',
      },
    ];

    writeTestConfig(configPath, 'mailmask-custom', 'telnyx');

    for (const commandLine of commandLines) {
      await expect(runCli([
        ...commandLine['args'],
        '-c',
        configPath,
      ])).rejects.toThrow(commandLine['message']);
    }

    expect(errorSpy).not.toHaveBeenCalled();

    return;
  });

  it('reports failures through the exit code', async () => {
    const configPath: Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ConfigPath = join(workDir, 'invalid.json');
    const errorSpy: Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ErrorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);
    const previousExitCode: Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_PreviousExitCode = process.exitCode;
    const validConfigPath: Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ValidConfigPath = join(workDir, 'valid.json');

    writeTestConfig(validConfigPath, 'mailmask-valid', 'telnyx');

    writeFileSync(configPath, JSON.stringify({
      destinations: [],
      aliases: [{
        address: 'shop',
        destination: 'missing',
      }],
      notifiers: [],
      settings: {
        worker_name: 'mailmask',
        base_domain: 'mail.example.com',
        subaddressing: true,
        add_alias_headers: true,
      },
    }), 'utf-8');

    try {
      for (const commandLine of [
        ['validate'],
        ['generate'],
        ['deploy'],
        [
          'validate',
          '-c',
          join(workDir, 'missing.json'),
        ],
        [
          'phone',
          'add',
          '+15550100400',
          '-p',
          'telnyx',
          '-d',
          'personal',
          '--buy',
          '-c',
          validConfigPath,
        ],
        [
          'phone',
          'release',
          '+15550100400',
          '-c',
          validConfigPath,
        ],
      ]) {
        process.exitCode = undefined;

        await runCli([
          ...commandLine,
          ...((commandLine.includes('-c') === true) ? [] : [
            '-c',
            configPath,
          ]),
        ]);

        expect(process.exitCode).toBe(1);
      }

      expect(errorSpy).toHaveBeenCalledWith('Config is invalid:');

      expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Run again with --buy --yes to buy it.'));

      expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Run again with --yes to release it.'));
    } finally {
      process.exitCode = previousExitCode;
    }

    return;
  });

  it('explains aliases and settings without a custom domain', async () => {
    const configPath: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_ConfigPath = join(workDir, 'custom.json');
    const stdoutSpy: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    writeTestConfig(configPath, 'mailmask-custom', 'telnyx');

    await runCli([
      'settings',
      'edit',
      '--base-domain',
      '',
      '-c',
      configPath,
    ]);

    const saved: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Saved = JSON.parse(readFileSync(configPath, 'utf-8'));

    expect(saved['settings']['base_domain']).toBeUndefined();

    await runCli([
      'alias',
      'add',
      '-d',
      'personal',
      '-a',
      'shop',
      '-c',
      configPath,
    ]);

    await runCli([
      'alias',
      'list',
      '-c',
      configPath,
    ]);

    await runCli([
      'settings',
      'show',
      '-c',
      configPath,
    ]);

    const output: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Output = stdoutSpy.mock.calls.map((call) => String(call[0])).join('');
    const messages: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Messages = [
      ...vi.mocked(Logger['info']).mock.calls,
      ...vi.mocked(Logger['warn']).mock.calls,
    ].map((call) => String(call[0]));

    expect(`${output}${messages.join('\n')}`).not.toContain('undefined');

    expect(output).toContain('shop\tpersonal\tactive\t\n');

    expect(output).toContain('base_domain\t(none, workers.dev)\n');

    expect(messages.some((message) => message.startsWith('Created shop.'))).toBe(true);

    expect(messages.filter((message) => message.includes('Email aliases need a base domain'))).toHaveLength(2);

    return;
  });

  it('hands the bare command to the interactive menu', async () => {
    const defaultConfigPath: Tests_Cli_Index_CreateProgram_HandsTheBareCommandToTheInteractiveMenu_DefaultConfigPath = join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME);

    vi.mocked(interactiveMenu).mockClear();

    await main([
      'node',
      'mailmask',
    ]);

    expect(existsSync(defaultConfigPath)).toBe(true);

    expect(interactiveMenu).toHaveBeenCalledTimes(1);

    expect(interactiveMenu).toHaveBeenCalledWith({ configDirs: [join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER)] });

    return;
  });

  return;
});
