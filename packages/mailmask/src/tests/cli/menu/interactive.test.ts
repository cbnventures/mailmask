import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

import { Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createWorkerFolder, loadEnvForConfig } from '../../../cli/commands/config-io.js';
import { deploy } from '../../../cli/commands/deploy.js';
import {
  aliasMenu,
  destinationMenu,
  interactiveMenu,
  notifierMenu,
  phoneAliasMenu,
  phoneProviderMenu,
  settingsFlow,
} from '../../../cli/menu/interactive.js';
import { Runner as PlivoAdapter } from '../../../lib/plivo.js';
import { Runner as TelnyxAdapter } from '../../../lib/telnyx.js';

import type {
  Tests_Cli_Menu_Interactive_AskedMessages_Returns,
  Tests_Cli_Menu_Interactive_CliCommandsDeployJs_DeployMock,
  Tests_Cli_Menu_Interactive_EditConfig_Config,
  Tests_Cli_Menu_Interactive_EditConfig_ConfigPath,
  Tests_Cli_Menu_Interactive_EditConfig_Edit,
  Tests_Cli_Menu_Interactive_EditConfig_Returns,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ConfigHome,
  Tests_Cli_Menu_Interactive_InteractiveMenu_LeftoverAnswers,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_BuysNothingWhenThePurchaseIsDeclinedTheSearchIsEmptyOrTheFlowIsCancelled_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAnAliasEditIsCancelled_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAPhoneAliasEditIsCancelled_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ConfigPath,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsAPhoneAliasLabelDestinationStateExpiryAndSenderRules_PhoneAlias,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesDestinationsAloneWhenAnEditIsCancelled_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesNotifiersAloneWhenAnEditIsCancelledOrClashes_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesProvidersAloneWhenAnEditIsCancelled_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesSettingsAloneWhenCancelledOrInvalid_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCases,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_OpensEachSubMenuFromTheMainMenuAndDeploysTheActiveWorker_Before,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_AlphaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_BetaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_OriginalEnv,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_AlphaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_BetaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_AlphaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_BetaConfig,
  Tests_Cli_Menu_Interactive_InteractiveMenu_SavedKeys,
  Tests_Cli_Menu_Interactive_InteractiveMenu_TempRoot,
  Tests_Cli_Menu_Interactive_InteractiveMenu_WorkDir,
  Tests_Cli_Menu_Interactive_Logged_Level,
  Tests_Cli_Menu_Interactive_Logged_Returns,
  Tests_Cli_Menu_Interactive_Printed_Returns,
  Tests_Cli_Menu_Interactive_Prompts_Actual,
  Tests_Cli_Menu_Interactive_Prompts_Module,
  Tests_Cli_Menu_Interactive_Prompts_Recorder,
  Tests_Cli_Menu_Interactive_ReadConfig_ConfigPath,
  Tests_Cli_Menu_Interactive_ReadConfig_Returns,
  Tests_Cli_Menu_Interactive_RecordedQuestions_Returns,
  Tests_Cli_Menu_Interactive_ValidateAnswer_Name,
  Tests_Cli_Menu_Interactive_ValidateAnswer_Question,
  Tests_Cli_Menu_Interactive_ValidateAnswer_Returns,
  Tests_Cli_Menu_Interactive_ValidateAnswer_Value,
} from '../../../types/tests/cli/menu/interactive.test.d.ts';

vi.mock('prompts', async (importOriginal) => {
  const actual: Tests_Cli_Menu_Interactive_Prompts_Actual = (await importOriginal<Tests_Cli_Menu_Interactive_Prompts_Module>())['default'];
  const recorder: Tests_Cli_Menu_Interactive_Prompts_Recorder = vi.fn((questions, options) => actual(questions, options));

  return {
    default: Object.assign(recorder, {
      inject: actual.inject,
      override: actual.override,
      prompt: actual.prompt,
      prompts: actual.prompts,
    }),
  };
});

vi.mock('../../../cli/commands/deploy.js', () => {
  const deployMock: Tests_Cli_Menu_Interactive_CliCommandsDeployJs_DeployMock = vi.fn();

  return { deploy: deployMock };
});

/**
 * Tests - CLI - Menu - Interactive - Read Config.
 *
 * Reads the config.json the menu wrote, so each case checks the saved result
 * instead of the calls that produced it.
 *
 * @param {Tests_Cli_Menu_Interactive_ReadConfig_ConfigPath} configPath - Config path.
 *
 * @returns {Tests_Cli_Menu_Interactive_ReadConfig_Returns}
 *
 * @since 1.3.0
 */
function readConfig(configPath: Tests_Cli_Menu_Interactive_ReadConfig_ConfigPath): Tests_Cli_Menu_Interactive_ReadConfig_Returns {
  return JSON.parse(readFileSync(configPath, 'utf-8'));
}

/**
 * Tests - CLI - Menu - Interactive - Edit Config.
 *
 * Changes the seeded config.json before a case runs, such as adding a second
 * destination or emptying a list.
 *
 * @param {Tests_Cli_Menu_Interactive_EditConfig_ConfigPath} configPath - Config path.
 * @param {Tests_Cli_Menu_Interactive_EditConfig_Edit}       edit       - Edit.
 *
 * @returns {Tests_Cli_Menu_Interactive_EditConfig_Returns}
 *
 * @since 1.3.0
 */
function editConfig(configPath: Tests_Cli_Menu_Interactive_EditConfig_ConfigPath, edit: Tests_Cli_Menu_Interactive_EditConfig_Edit): Tests_Cli_Menu_Interactive_EditConfig_Returns {
  const config: Tests_Cli_Menu_Interactive_EditConfig_Config = readConfig(configPath);

  edit(config);

  writeFileSync(configPath, JSON.stringify(config), 'utf-8');

  return;
}

/**
 * Tests - CLI - Menu - Interactive - Logged.
 *
 * Returns the plain text of every message the menu logged at one level.
 *
 * @param {Tests_Cli_Menu_Interactive_Logged_Level} level - Level.
 *
 * @returns {Tests_Cli_Menu_Interactive_Logged_Returns}
 *
 * @since 1.3.0
 */
function logged(level: Tests_Cli_Menu_Interactive_Logged_Level): Tests_Cli_Menu_Interactive_Logged_Returns {
  return vi.mocked(Logger[level]).mock.calls.map((call) => stripVTControlCharacters(String(call[0])));
}

/**
 * Tests - CLI - Menu - Interactive - Printed.
 *
 * Returns the plain text the menu wrote to stdout, such as list output.
 *
 * @returns {Tests_Cli_Menu_Interactive_Printed_Returns}
 *
 * @since 1.3.0
 */
function printed(): Tests_Cli_Menu_Interactive_Printed_Returns {
  return vi.mocked(process.stdout.write).mock.calls.map((call) => stripVTControlCharacters(String(call[0]))).join('');
}

/**
 * Tests - CLI - Menu - Interactive - Recorded Questions.
 *
 * Returns every question the menu asked, in order.
 *
 * @returns {Tests_Cli_Menu_Interactive_RecordedQuestions_Returns}
 *
 * @since 1.3.0
 */
function recordedQuestions(): Tests_Cli_Menu_Interactive_RecordedQuestions_Returns {
  return vi.mocked(prompts).mock.calls.flatMap((call) => [call[0]].flat());
}

/**
 * Tests - CLI - Menu - Interactive - Asked Messages.
 *
 * Returns the plain text of every question the menu asked, in order.
 *
 * @returns {Tests_Cli_Menu_Interactive_AskedMessages_Returns}
 *
 * @since 1.3.0
 */
function askedMessages(): Tests_Cli_Menu_Interactive_AskedMessages_Returns {
  return recordedQuestions().map((question) => stripVTControlCharacters(String(question['message'])));
}

/**
 * Tests - CLI - Menu - Interactive - Validate Answer.
 *
 * Runs the validator of the last asked question with the given name. Injected
 * answers skip validators, so each case checks them through this.
 *
 * @param {Tests_Cli_Menu_Interactive_ValidateAnswer_Name}  name  - Name.
 * @param {Tests_Cli_Menu_Interactive_ValidateAnswer_Value} value - Value.
 *
 * @returns {Tests_Cli_Menu_Interactive_ValidateAnswer_Returns}
 *
 * @since 1.3.0
 */
function validateAnswer(name: Tests_Cli_Menu_Interactive_ValidateAnswer_Name, value: Tests_Cli_Menu_Interactive_ValidateAnswer_Value): Tests_Cli_Menu_Interactive_ValidateAnswer_Returns {
  const question: Tests_Cli_Menu_Interactive_ValidateAnswer_Question = recordedQuestions().findLast((recordedQuestion) => recordedQuestion['name'] === name && typeof recordedQuestion['validate'] === 'function');

  if (question === undefined || typeof question['validate'] !== 'function') {
    throw new Error(`No "${name}" question with a validator was asked.`);
  }

  return Reflect.apply(question['validate'], undefined, [value]);
}

/**
 * Tests - CLI - Menu - Interactive - Menu.
 *
 * Switching or losing the active worker folder in the menu must reset the keys the
 * previous worker's .env loaded and load the next worker's .env.
 *
 * @since 1.3.0
 */
describe('interactiveMenu', () => {
  const savedKeys: Tests_Cli_Menu_Interactive_InteractiveMenu_SavedKeys = [
    'XDG_CONFIG_HOME',
    'APPDATA',
    'MAILMASK_TEST_SWITCH',
    'MAILMASK_TEST_ONLY_A',
  ];
  let tempRoot: Tests_Cli_Menu_Interactive_InteractiveMenu_TempRoot = '';
  let configHome: Tests_Cli_Menu_Interactive_InteractiveMenu_ConfigHome = '';
  let workDir: Tests_Cli_Menu_Interactive_InteractiveMenu_WorkDir = '';
  let originalEnv: Tests_Cli_Menu_Interactive_InteractiveMenu_OriginalEnv = new Map();

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-interactive-test-'));
    configHome = join(tempRoot, 'config-home');
    workDir = join(tempRoot, 'work');
    originalEnv = new Map(savedKeys.map((key) => [
      key,
      process.env[key],
    ]));

    mkdirSync(configHome, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    for (const key of savedKeys) {
      Reflect.deleteProperty(process.env, key);
    }

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    vi.spyOn(process.stdout, 'write').mockReturnValue(true);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'error').mockImplementation(() => undefined);

    vi.mocked(prompts).mockClear();

    vi.mocked(deploy).mockReset();

    return;
  });

  afterEach(() => {
    const leftoverAnswers: Tests_Cli_Menu_Interactive_InteractiveMenu_LeftoverAnswers = Reflect.get(prompts.prompt, '_injected') ?? [];

    // Clear before asserting, so one broken case cannot feed answers to the next.
    Reflect.set(prompts.prompt, '_injected', undefined);

    loadEnvForConfig(join(tempRoot, 'empty'));

    vi.restoreAllMocks();

    for (const entry of originalEnv.entries()) {
      if (entry[1] === undefined) {
        Reflect.deleteProperty(process.env, entry[0]);
      } else {
        Reflect.set(process.env, entry[0], entry[1]);
      }
    }

    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    expect(leftoverAnswers).toEqual([]);

    return;
  });

  it('reloads the env when switching from worker A to worker B', async () => {
    const alphaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_AlphaConfig = createWorkerFolder('alpha');
    const betaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_BetaConfig = createWorkerFolder('beta');

    writeFileSync(join(dirname(alphaConfig), '.env'), [
      'MAILMASK_TEST_SWITCH=from-a',
      'MAILMASK_TEST_ONLY_A=only-a',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(join(dirname(betaConfig), '.env'), 'MAILMASK_TEST_SWITCH=from-b\n', 'utf-8');

    prompts.inject(['exit']);

    await interactiveMenu({ config: alphaConfig });

    expect(process.env['MAILMASK_TEST_SWITCH']).toBe('from-a');

    prompts.inject([
      'switch-worker',
      betaConfig,
      'exit',
    ]);

    await interactiveMenu({ config: alphaConfig });

    expect(process.env['MAILMASK_TEST_SWITCH']).toBe('from-b');

    expect(process.env['MAILMASK_TEST_ONLY_A']).toBeUndefined();

    return;
  });

  it('reloads the env when deleting the current worker folder', async () => {
    const alphaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_AlphaConfig = createWorkerFolder('alpha');
    const betaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_BetaConfig = createWorkerFolder('beta');

    writeFileSync(join(dirname(alphaConfig), '.env'), [
      'MAILMASK_TEST_SWITCH=from-a',
      'MAILMASK_TEST_ONLY_A=only-a',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(join(dirname(betaConfig), '.env'), 'MAILMASK_TEST_SWITCH=from-b\n', 'utf-8');

    prompts.inject([
      'manage-workers',
      'delete',
      dirname(alphaConfig),
      true,
      'exit',
    ]);

    await interactiveMenu({ config: alphaConfig });

    expect(process.env['MAILMASK_TEST_SWITCH']).toBe('from-b');

    expect(process.env['MAILMASK_TEST_ONLY_A']).toBeUndefined();

    return;
  });

  /**
   * Tests - CLI - Menu - Interactive - Menu Flows.
   *
   * Drives each menu with scripted answers against a worker folder seeded from
   * config.sample.json. Provider APIs and deploy are mocked, so nothing leaves
   * the machine.
   *
   * @since 1.3.0
   */
  describe('menu flows', () => {
    let configPath: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ConfigPath = '';

    beforeEach(() => {
      configPath = createWorkerFolder('main');

      for (const adapter of [
        TelnyxAdapter,
        PlivoAdapter,
      ]) {
        vi.spyOn(adapter, 'checkCredentials').mockResolvedValue(undefined);

        vi.spyOn(adapter, 'searchNumbers').mockResolvedValue([]);

        vi.spyOn(adapter, 'ownsNumber').mockResolvedValue(true);

        vi.spyOn(adapter, 'buyNumber').mockResolvedValue('purchased');

        vi.spyOn(adapter, 'releaseNumber').mockResolvedValue(undefined);
      }

      return;
    });

    it('opens each sub-menu from the main menu and deploys the active worker', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_OpensEachSubMenuFromTheMainMenuAndDeploysTheActiveWorker_Before = readConfig(configPath);

      prompts.inject([
        'aliases',
        'back',
        'phone-aliases',
        'back',
        'phone-providers',
        'back',
        'destinations',
        'back',
        'notifiers',
        'back',
        'settings',
        new Error('cancelled'),
        'deploy',
        'exit',
      ]);

      await interactiveMenu({ config: configPath });

      expect(askedMessages()).toEqual(expect.arrayContaining([
        'Manage Aliases',
        'Manage Phone Aliases',
        'Manage Phone Providers',
        'Manage Destinations',
        'Manage Notifiers',
        'Worker name:',
      ]));

      expect(vi.mocked(deploy)).toHaveBeenCalledTimes(1);

      expect(vi.mocked(deploy)).toHaveBeenCalledWith(configPath, true);

      expect(readConfig(configPath)).toEqual(before);

      return;
    });

    it('logs a failed action and keeps the main menu open', async () => {
      vi.mocked(deploy).mockRejectedValueOnce(new Error('Cloudflare is down'));

      prompts.inject([
        'deploy',
        'deploy',
        'exit',
      ]);

      await interactiveMenu({ config: configPath });

      expect(logged('error')).toEqual(['Error: Cloudflare is down']);

      expect(vi.mocked(deploy)).toHaveBeenCalledTimes(2);

      return;
    });

    it('stops when the main menu is cancelled', async () => {
      prompts.inject([new Error('cancelled')]);

      await interactiveMenu({ config: configPath });

      expect(vi.mocked(prompts)).toHaveBeenCalledTimes(1);

      expect(vi.mocked(deploy)).not.toHaveBeenCalled();

      return;
    });

    it('keeps the current worker when switching or managing folders is backed out', async () => {
      prompts.inject([
        'switch-worker',
        '__back__',
        'manage-workers',
        'back',
        'exit',
      ]);

      await interactiveMenu({ config: configPath });

      expect(askedMessages().filter((message) => message.startsWith('What would you like to do?'))).toEqual([
        `What would you like to do? (${configPath})`,
        `What would you like to do? (${configPath})`,
        `What would you like to do? (${configPath})`,
      ]);

      return;
    });

    it('returns before the main menu when no worker folder is picked', async () => {
      const alphaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_AlphaConfig = createWorkerFolder('alpha');
      const betaConfig: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_BetaConfig = createWorkerFolder('beta');

      prompts.inject(['__back__']);

      await interactiveMenu({
        configDirs: [
          dirname(alphaConfig),
          dirname(betaConfig),
        ],
      });

      expect(askedMessages()).toEqual(['Select a worker folder']);

      return;
    });

    it('saves trimmed settings', async () => {
      editConfig(configPath, (config) => {
        Reflect.deleteProperty(config['settings'], 'send_from_aliases');

        return;
      });

      prompts.inject([
        ' my-worker ',
        ' Mail.Example.COM ',
        false,
        false,
        undefined,
      ]);

      await settingsFlow(configPath);

      expect(readConfig(configPath)['settings']).toEqual({
        worker_name: 'my-worker',
        base_domain: 'mail.example.com',
        subaddressing: false,
        add_alias_headers: false,
        send_from_aliases: false,
      });

      expect(logged('info')).toEqual(['Settings updated. Deploy to apply.']);

      return;
    });

    it('leaves settings alone when cancelled or invalid', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesSettingsAloneWhenCancelledOrInvalid_Before = readConfig(configPath);

      prompts.inject([
        'other-worker',
        new Error('cancelled'),
      ]);

      await settingsFlow(configPath);

      prompts.inject([
        'Not A Worker Name!',
        undefined,
        undefined,
        undefined,
        undefined,
      ]);

      await settingsFlow(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('error')).toEqual([expect.stringContaining('Error: ')]);

      expect(logged('info')).toEqual([]);

      return;
    });

    it('creates word, random, and custom aliases with their options', async () => {
      prompts.inject([
        'create',
        'words',
        'personal',
        ' Shopping ',
        '7d',
        ' *@shop.com, , news@shop.com ',
        ' spam@shop.com ',
        'create',
        'random',
        'personal',
        '',
        'never',
        '',
        '',
        'create',
        'custom',
        'my-custom',
        'personal',
        '',
        'never',
        '',
        '',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases']).toHaveLength(5);

      expect(readConfig(configPath)['aliases'].find((alias) => alias['label'] === 'Shopping')).toEqual({
        address: expect.any(String),
        destination: 'personal',
        label: 'Shopping',
        enabled: true,
        expires_at: expect.any(String),
        allowed_senders: [
          '*@shop.com',
          'news@shop.com',
        ],
        blocked_senders: ['spam@shop.com'],
      });

      expect(readConfig(configPath)['aliases'].find((alias) => alias['address'] === 'my-custom')).toEqual({
        address: 'my-custom',
        destination: 'personal',
        enabled: true,
      });

      expect(readConfig(configPath)['aliases'].filter((alias) => alias['label'] === undefined && alias['address'] !== 'my-custom')).toEqual([{
        address: expect.any(String),
        destination: 'personal',
        enabled: true,
      }]);

      expect(logged('info')).toEqual([
        `Created ${readConfig(configPath)['aliases'].filter((alias) => alias['label'] === 'Shopping').map((alias) => alias['address']).join('')}@example.com (Shopping). Deploy to start receiving mail.`,
        `Created ${readConfig(configPath)['aliases'].filter((alias) => alias['label'] === undefined && alias['address'] !== 'my-custom').map((alias) => alias['address']).join('')}@example.com. Deploy to start receiving mail.`,
        'Created my-custom@example.com. Deploy to start receiving mail.',
      ]);

      expect(validateAnswer('address', '   ')).toBe('Address is required');

      expect(validateAnswer('address', 'shop')).toBe(true);

      return;
    });

    it('stops creating an alias on cancel, a missing destination, or a duplicate address', async () => {
      prompts.inject([
        'create',
        'words',
        'personal',
        new Error('cancelled'),
        'create',
        'custom',
        'velvet-harbor-42',
        'personal',
        '',
        'never',
        '',
        '',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases']).toHaveLength(2);

      expect(logged('error')).toHaveLength(1);

      expect(logged('error')[0]).toContain('velvet-harbor-42');

      editConfig(configPath, (config) => {
        Reflect.set(config, 'destinations', []);
        Reflect.set(config, 'aliases', []);
        Reflect.set(config, 'phone_aliases', []);

        return;
      });

      prompts.inject([
        'create',
        'list',
        'modify',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(logged('warn')).toEqual(['Add a destination first. Aliases need an inbox to forward to.']);

      expect(logged('info')).toEqual([
        'No aliases yet.',
        'No aliases yet.',
      ]);

      expect(readConfig(configPath)['aliases']).toEqual([]);

      return;
    });

    it('lists aliases with their destination, status, and label', async () => {
      editConfig(configPath, (config) => {
        config['aliases'].push({
          address: 'no-label',
          destination: 'personal',
          enabled: false,
        });

        return;
      });

      prompts.inject([
        'list',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(printed()).toContain('  velvet-harbor-42@example.com -> personal [active]  Online shopping\n');

      expect(printed()).toContain('  trial-signup@example.com -> personal [');

      expect(printed()).toContain('  no-label@example.com -> personal [disabled]\n');

      return;
    });

    it('clears the base domain and explains aliases without a custom domain', async () => {
      editConfig(configPath, (config) => {
        Reflect.deleteProperty(config['settings'], 'send_from_aliases');

        return;
      });

      prompts.inject([
        'mailmask',
        '  ',
        false,
        false,
        false,
      ]);

      await settingsFlow(configPath);

      expect(readConfig(configPath)['settings']['base_domain']).toBeUndefined();

      prompts.inject([
        'create',
        'custom',
        'no-domain',
        'personal',
        '',
        'never',
        '',
        '',
        'list',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(logged('info')).toContain('Created no-domain. Deploy to start receiving mail.');

      expect(logged('warn').filter((message) => message.startsWith('Email aliases need a base domain'))).toHaveLength(2);

      expect(printed()).toContain('  no-domain -> personal [active]\n');

      expect(printed()).not.toContain('undefined');

      return;
    });

    it('edits an alias label, address, and destination', async () => {
      editConfig(configPath, (config) => {
        config['destinations'].push({
          name: 'work',
          email: 'work@example.com',
        });

        return;
      });

      prompts.inject([
        'modify',
        'velvet-harbor-42',
        'label',
        ' Groceries ',
        'modify',
        'velvet-harbor-42',
        'address',
        'pantry',
        'modify',
        'pantry',
        'destination',
        'work',
        'modify',
        'pantry',
        'label',
        '',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases'].find((alias) => alias['address'] === 'velvet-harbor-42')).toBeUndefined();

      expect(readConfig(configPath)['aliases'].find((alias) => alias['address'] === 'pantry')).toEqual({
        address: 'pantry',
        destination: 'work',
        enabled: true,
      });

      expect(logged('info')).toEqual([
        'Alias "velvet-harbor-42" (Groceries) updated. Deploy to apply.',
        'Alias "pantry" (Groceries) updated. Cloudflare Email Routing rules will update on next deploy.',
        'Alias "pantry" (Groceries) updated. Deploy to apply.',
        'Alias "pantry" updated. Deploy to apply.',
      ]);

      expect(validateAnswer('address', ' ')).toBe('Address is required');

      expect(validateAnswer('address', 'pantry')).toBe(true);

      return;
    });

    it('enables, disables, re-dates, and sets sender rules on an alias', async () => {
      prompts.inject([
        'modify',
        'trial-signup',
        'disable',
        'modify',
        'trial-signup',
        'expiry',
        'never',
        'modify',
        'trial-signup',
        'allowed-senders',
        ' a@x.com, b@y.com ',
        'modify',
        'trial-signup',
        'blocked-senders',
        'spam@x.com',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases'].find((alias) => alias['address'] === 'trial-signup')).toEqual({
        address: 'trial-signup',
        destination: 'personal',
        label: 'Free trial',
        enabled: false,
        allowed_senders: [
          'a@x.com',
          'b@y.com',
        ],
        blocked_senders: ['spam@x.com'],
      });

      prompts.inject([
        'modify',
        'trial-signup',
        'enable',
        'modify',
        'trial-signup',
        'expiry',
        '2099-01-31',
        'modify',
        'trial-signup',
        'allowed-senders',
        '',
        'modify',
        'trial-signup',
        'blocked-senders',
        '',
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases'].find((alias) => alias['address'] === 'trial-signup')).toEqual({
        address: 'trial-signup',
        destination: 'personal',
        label: 'Free trial',
        enabled: true,
        expires_at: expect.stringContaining('2099-01-31'),
      });

      expect(logged('info')).toEqual([
        'Alias "trial-signup" (Free trial) disabled. Deploy to apply.',
        'Alias "trial-signup" (Free trial) now expires: never. Deploy to apply.',
        'Alias "trial-signup" (Free trial) updated. Deploy to apply.',
        'Alias "trial-signup" (Free trial) updated. Deploy to apply.',
        'Alias "trial-signup" (Free trial) enabled. Deploy to apply.',
        expect.stringContaining('Alias "trial-signup" (Free trial) now expires: 2099-01-31'),
        'Alias "trial-signup" (Free trial) updated. Deploy to apply.',
        'Alias "trial-signup" (Free trial) updated. Deploy to apply.',
      ]);

      return;
    });

    it('removes an alias only after confirmation', async () => {
      prompts.inject([
        'modify',
        'velvet-harbor-42',
        'remove',
        false,
        'back',
      ]);

      await aliasMenu(configPath);

      // Declining keeps the alias in the saved config.
      expect(readConfig(configPath)['aliases'].map((alias) => alias['address'])).toEqual([
        'trial-signup',
        'velvet-harbor-42',
      ]);

      expect(logged('info')).toEqual([]);

      prompts.inject([
        'modify',
        'velvet-harbor-42',
        'remove',
        true,
        'back',
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)['aliases'].map((alias) => alias['address'])).toEqual(['trial-signup']);

      expect(logged('info')).toEqual(['Alias "velvet-harbor-42" (Online shopping) removed. Deploy to apply.']);

      return;
    });

    it('changes nothing when an alias edit is cancelled', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAnAliasEditIsCancelled_Before = readConfig(configPath);

      prompts.inject([
        'modify',
        new Error('cancelled'),
        'modify',
        'velvet-harbor-42',
        new Error('cancelled'),
        ...[
          'label',
          'address',
          'destination',
          'expiry',
          'allowed-senders',
          'blocked-senders',
        ].flatMap((action) => [
          'modify',
          'velvet-harbor-42',
          action,
          new Error('cancelled'),
        ]),
        new Error('cancelled'),
      ]);

      await aliasMenu(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('info')).toEqual([]);

      return;
    });

    it('adds a phone alias with a number the account already has', async () => {
      prompts.inject([
        'add',
        'telnyx',
        'personal',
        'existing',
        '+15550100155',
        ' Bank ',
        'never',
        ' +1555* ',
        ' SPAM ',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(readConfig(configPath)['phone_aliases']).toContainEqual({
        number: '+15550100155',
        provider: 'telnyx',
        destination: 'personal',
        label: 'Bank',
        enabled: true,
        allowed_senders: ['+1555*'],
        blocked_senders: ['SPAM'],
      });

      expect(TelnyxAdapter['ownsNumber']).toHaveBeenCalledWith(expect.objectContaining({ name: 'telnyx' }), '+15550100155');

      expect(TelnyxAdapter['buyNumber']).not.toHaveBeenCalled();

      expect(logged('info')).toEqual(['Created phone alias +15550100155 (Bank) (attached). Deploy to start receiving texts.']);

      expect(validateAnswer('number', ' ')).toBe('Number is required');

      expect(validateAnswer('number', '+15550100155')).toBe(true);

      return;
    });

    it('searches for and buys a number after confirmation', async () => {
      vi.mocked(PlivoAdapter['searchNumbers']).mockResolvedValue([{
        number: '+12125550100',
        features: [
          'sms',
          'voice',
        ],
      }]);

      prompts.inject([
        'add',
        'plivo',
        'personal',
        'buy',
        ' us ',
        ' 212 ',
        '+12125550100',
        '',
        'never',
        '',
        '',
        true,
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(PlivoAdapter['searchNumbers']).toHaveBeenCalledWith(expect.objectContaining({ name: 'plivo' }), {
        countryCode: 'US',
        areaCode: '212',
        limit: 10,
      });

      expect(recordedQuestions().filter((question) => question['message'] === 'Number to buy:').map((question) => question['choices'])).toEqual([[{
        title: '+12125550100 (sms, voice)',
        value: '+12125550100',
      }]]);

      expect(PlivoAdapter['buyNumber']).toHaveBeenCalledWith(expect.objectContaining({ name: 'plivo' }), '+12125550100');

      expect(readConfig(configPath)['phone_aliases']).toContainEqual({
        number: '+12125550100',
        provider: 'plivo',
        destination: 'personal',
        enabled: true,
      });

      expect(logged('info')).toEqual(['Created phone alias +12125550100 (purchased). Deploy to start receiving texts.']);

      return;
    });

    it('buys nothing when the purchase is declined, the search is empty, or the flow is cancelled', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_BuysNothingWhenThePurchaseIsDeclinedTheSearchIsEmptyOrTheFlowIsCancelled_Before = readConfig(configPath);

      vi.mocked(TelnyxAdapter['searchNumbers']).mockResolvedValueOnce([]).mockResolvedValue([{
        number: '+12125550100',
        features: ['sms'],
      }]);

      prompts.inject([
        'add',
        'telnyx',
        'personal',
        'buy',
        'US',
        '',
        'add',
        'telnyx',
        'personal',
        'buy',
        'US',
        '212',
        '+12125550100',
        '',
        'never',
        '',
        '',
        false,
        'add',
        new Error('cancelled'),
        'add',
        'telnyx',
        'personal',
        'buy',
        'US',
        new Error('cancelled'),
        'add',
        'telnyx',
        'personal',
        'buy',
        'US',
        '212',
        new Error('cancelled'),
        'add',
        'telnyx',
        'personal',
        'existing',
        new Error('cancelled'),
        'add',
        'telnyx',
        'personal',
        'existing',
        '+15550100155',
        '',
        new Error('cancelled'),
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(TelnyxAdapter['searchNumbers']).toHaveBeenNthCalledWith(1, expect.objectContaining({ name: 'telnyx' }), {
        countryCode: 'US',
        areaCode: undefined,
        limit: 10,
      });

      expect(TelnyxAdapter['buyNumber']).not.toHaveBeenCalled();

      expect(TelnyxAdapter['ownsNumber']).not.toHaveBeenCalled();

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('info')).toEqual([
        'No numbers found. Try another area code or country.',
        'Nothing was bought.',
      ]);

      return;
    });

    it('asks for a phone provider and a phone destination before adding a phone alias', async () => {
      editConfig(configPath, (config) => {
        Reflect.set(config, 'phone_aliases', []);
        Reflect.set(config, 'phone_providers', []);

        return;
      });

      prompts.inject([
        'add',
        'list',
        'modify',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      editConfig(configPath, (config) => {
        Reflect.set(config, 'phone_providers', [{
          type: 'plivo',
          name: 'plivo',
          auth_id: 'AUTH_ID',
          auth_token: 'AUTH_TOKEN',
        }]);
        Reflect.set(config, 'destinations', [{
          name: 'personal',
          email: 'you@example.com',
        }]);

        return;
      });

      prompts.inject([
        'add',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(logged('warn')).toEqual([
        'Add a phone provider first. Phone aliases need a Telnyx or Plivo account.',
        'Give a destination a phone number first. Phone aliases forward texts to it.',
      ]);

      expect(logged('info')).toEqual([
        'No phone aliases yet.',
        'No phone aliases yet.',
      ]);

      expect(readConfig(configPath)['phone_aliases']).toEqual([]);

      return;
    });

    it('lists phone aliases with their destination, status, and label', async () => {
      editConfig(configPath, (config) => {
        (config['phone_aliases'] ?? []).push({
          number: '+15550100102',
          provider: 'telnyx',
          destination: 'personal',
          enabled: false,
        });

        return;
      });

      prompts.inject([
        'list',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(printed()).toContain('  +15550100100 -> personal [active]  Food delivery app\n');

      expect(printed()).toContain('  +15550100101 -> personal [');

      expect(printed()).toContain('  +15550100102 -> personal [disabled]\n');

      return;
    });

    it('edits a phone alias label, destination, state, expiry, and sender rules', async () => {
      editConfig(configPath, (config) => {
        config['destinations'].push({
          name: 'work',
          email: 'work@example.com',
          phone: '+15550100198',
        }, {
          name: 'mail-only',
          email: 'mail-only@example.com',
        });

        return;
      });

      prompts.inject([
        'modify',
        '+15550100100',
        'label',
        ' Takeout ',
        'modify',
        '+15550100100',
        'destination',
        'work',
        'modify',
        '+15550100100',
        'disable',
        'modify',
        '+15550100100',
        'expiry',
        '2099-02-01',
        'modify',
        '+15550100100',
        'allowed-senders',
        '+1555*, ACME',
        'modify',
        '+15550100100',
        'blocked-senders',
        'SPAM',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(recordedQuestions().filter((question) => question['message'] === 'Forward texts to:' && question['name'] === 'destination').map((question) => question['choices'])).toEqual([[
        {
          title: 'personal (+15550100199)',
          value: 'personal',
        },
        {
          title: 'work (+15550100198)',
          value: 'work',
        },
      ]]);

      expect((readConfig(configPath)['phone_aliases'] ?? []).find((phoneAlias) => phoneAlias['number'] === '+15550100100')).toEqual({
        number: '+15550100100',
        provider: 'telnyx',
        destination: 'work',
        label: 'Takeout',
        enabled: false,
        expires_at: expect.stringContaining('2099-02-01'),
        allowed_senders: [
          '+1555*',
          'ACME',
        ],
        blocked_senders: ['SPAM'],
      });

      prompts.inject([
        'modify',
        '+15550100100',
        'label',
        '',
        'modify',
        '+15550100100',
        'enable',
        'modify',
        '+15550100100',
        'expiry',
        'never',
        'modify',
        '+15550100100',
        'allowed-senders',
        '',
        'modify',
        '+15550100100',
        'blocked-senders',
        '',
        'back',
      ]);

      await phoneAliasMenu(configPath);

      const phoneAlias: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsAPhoneAliasLabelDestinationStateExpiryAndSenderRules_PhoneAlias = (readConfig(configPath)['phone_aliases'] ?? []).find((configPhoneAlias) => configPhoneAlias['number'] === '+15550100100');

      expect(phoneAlias).toEqual({
        number: '+15550100100',
        provider: 'telnyx',
        destination: 'work',
        enabled: true,
      });

      expect(logged('info')).toEqual([
        'Phone alias "+15550100100" (Takeout) updated. Deploy to apply.',
        'Phone alias "+15550100100" (Takeout) updated. Deploy to apply.',
        'Phone alias "+15550100100" (Takeout) disabled. Deploy to apply.',
        expect.stringContaining('Phone alias "+15550100100" (Takeout) now expires: 2099-02-01'),
        'Phone alias "+15550100100" (Takeout) updated. Deploy to apply.',
        'Phone alias "+15550100100" (Takeout) updated. Deploy to apply.',
        'Phone alias "+15550100100" updated. Deploy to apply.',
        'Phone alias "+15550100100" enabled. Deploy to apply.',
        'Phone alias "+15550100100" now expires: never. Deploy to apply.',
        'Phone alias "+15550100100" updated. Deploy to apply.',
        'Phone alias "+15550100100" updated. Deploy to apply.',
      ]);

      return;
    });

    it('removes or releases a phone alias only after confirmation', async () => {
      prompts.inject([
        'modify',
        '+15550100100',
        'remove',
        false,
        'modify',
        '+15550100100',
        'release',
        false,
        'modify',
        '+15550100101',
        'remove',
        true,
        'modify',
        '+15550100100',
        'release',
        true,
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(TelnyxAdapter['releaseNumber']).toHaveBeenCalledTimes(1);

      expect(TelnyxAdapter['releaseNumber']).toHaveBeenCalledWith(expect.objectContaining({ name: 'telnyx' }), '+15550100100');

      expect(PlivoAdapter['releaseNumber']).not.toHaveBeenCalled();

      expect(readConfig(configPath)['phone_aliases']).toEqual([]);

      expect(logged('info')).toEqual([
        'Phone alias "+15550100101" (Store loyalty program) removed. The number is still on the provider account. Deploy to apply.',
        'Released "+15550100100" (Food delivery app) and removed its phone alias. Deploy to apply.',
      ]);

      return;
    });

    it('keeps the phone alias when the provider refuses the release', async () => {
      vi.mocked(TelnyxAdapter['releaseNumber']).mockRejectedValueOnce(new Error('Telnyx refused the release'));

      prompts.inject([
        'modify',
        '+15550100100',
        'release',
        true,
        'back',
      ]);

      await phoneAliasMenu(configPath);

      expect(logged('error')).toEqual(['Error: Telnyx refused the release']);

      expect((readConfig(configPath)['phone_aliases'] ?? []).map((phoneAlias) => phoneAlias['number'])).toEqual([
        '+15550100100',
        '+15550100101',
      ]);

      return;
    });

    it('changes nothing when a phone alias edit is cancelled', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAPhoneAliasEditIsCancelled_Before = readConfig(configPath);

      prompts.inject([
        'modify',
        new Error('cancelled'),
        'modify',
        '+15550100100',
        new Error('cancelled'),
        ...[
          'label',
          'destination',
          'expiry',
          'allowed-senders',
          'blocked-senders',
        ].flatMap((action) => [
          'modify',
          '+15550100100',
          action,
          new Error('cancelled'),
        ]),
        new Error('cancelled'),
      ]);

      await phoneAliasMenu(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('info')).toEqual([]);

      return;
    });

    it('adds Telnyx and Plivo providers and checks their credentials', async () => {
      vi.mocked(PlivoAdapter['checkCredentials']).mockRejectedValueOnce(new Error('Invalid auth token'));

      prompts.inject([
        'add',
        'telnyx',
        'telnyx-two',
        ' KEY_TWO ',
        ' PUBLIC_TWO ',
        ' us, ca ',
        'add',
        'plivo',
        'plivo-two',
        ' AUTH_ID_TWO ',
        ' AUTH_TOKEN_TWO ',
        'add',
        'telnyx',
        'telnyx-three',
        'KEY_THREE',
        'PUBLIC_THREE',
        '',
        'add',
        'plivo',
        undefined,
        'AUTH_ID',
        'AUTH_TOKEN',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect(readConfig(configPath)['phone_providers']).toEqual([
        expect.objectContaining({ name: 'plivo' }),
        {
          type: 'plivo',
          name: 'plivo-two',
          auth_id: 'AUTH_ID_TWO',
          auth_token: 'AUTH_TOKEN_TWO',
        },
        expect.objectContaining({ name: 'telnyx' }),
        {
          type: 'telnyx',
          name: 'telnyx-three',
          api_key: 'KEY_THREE',
          public_key: 'PUBLIC_THREE',
        },
        {
          type: 'telnyx',
          name: 'telnyx-two',
          api_key: 'KEY_TWO',
          public_key: 'PUBLIC_TWO',
          destination_countries: [
            'US',
            'CA',
          ],
        },
      ]);

      expect(TelnyxAdapter['checkCredentials']).toHaveBeenCalledTimes(2);

      expect(PlivoAdapter['checkCredentials']).toHaveBeenCalledWith(expect.objectContaining({ name: 'plivo-two' }));

      expect(logged('info')).toEqual([
        'Phone provider "telnyx-two" added. Checking the credentials...',
        'Phone provider "telnyx-two" accepted the credentials.',
        'Phone provider "plivo-two" added. Checking the credentials...',
        'Phone provider "telnyx-three" added. Checking the credentials...',
        'Phone provider "telnyx-three" accepted the credentials.',
      ]);

      expect(logged('warn')).toEqual(['The provider was saved, but the check failed: Invalid auth token']);

      // Leaving the name empty suggests the provider type, which "plivo" already uses.
      expect(logged('error')).toEqual([expect.stringContaining('"plivo"')]);

      expect(validateAnswer('name', ' ')).toBe('Name is required');

      expect(validateAnswer('name', 'telnyx-two')).toBe(true);

      return;
    });

    it('lists phone providers and skips empty lists', async () => {
      prompts.inject([
        'add',
        'telnyx',
        'telnyx-two',
        new Error('cancelled'),
        'list',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect(printed()).toContain('  plivo  plivo\n');

      expect(printed()).toContain('  telnyx  telnyx\n');

      expect(readConfig(configPath)['phone_providers']).toHaveLength(2);

      editConfig(configPath, (config) => {
        Reflect.set(config, 'phone_aliases', []);
        Reflect.set(config, 'phone_providers', []);

        return;
      });

      prompts.inject([
        'list',
        'modify',
        'remove',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect(logged('info')).toEqual([
        'No phone providers yet.',
        'No phone providers yet.',
      ]);

      expect(askedMessages().filter((message) => message === 'Phone provider to remove:')).toEqual([]);

      return;
    });

    it('edits a Telnyx provider and keeps the API key when left empty', async () => {
      vi.mocked(TelnyxAdapter['checkCredentials']).mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Unknown API key'));

      prompts.inject([
        'modify',
        'telnyx',
        'telnyx-main',
        '',
        ' NEW_PUBLIC ',
        ' gb ',
        'modify',
        'telnyx-main',
        'telnyx-main',
        ' NEW_KEY ',
        'NEW_PUBLIC',
        '',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect((readConfig(configPath)['phone_providers'] ?? []).find((phoneProvider) => phoneProvider['name'] === 'telnyx-main')).toEqual({
        type: 'telnyx',
        name: 'telnyx-main',
        api_key: 'NEW_KEY',
        public_key: 'NEW_PUBLIC',
      });

      expect(logged('info')).toEqual([
        'Phone provider "telnyx-main" updated. Checking the credentials...',
        'Phone provider "telnyx-main" accepted the credentials.',
        'Phone provider "telnyx-main" updated. Checking the credentials...',
      ]);

      expect(logged('warn')).toEqual(['The provider was saved, but the check failed: Unknown API key']);

      expect(validateAnswer('publicKey', ' ')).toBe('Public key is required');

      expect(validateAnswer('publicKey', 'NEW_PUBLIC')).toBe(true);

      expect(validateAnswer('name', '')).toBe('Name is required');

      return;
    });

    it('keeps the saved Telnyx API key when the field is left empty', async () => {
      prompts.inject([
        'modify',
        'telnyx',
        'telnyx',
        '',
        'PUBLIC',
        'us',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect((readConfig(configPath)['phone_providers'] ?? []).find((phoneProvider) => phoneProvider['name'] === 'telnyx')).toEqual({
        type: 'telnyx',
        name: 'telnyx',
        api_key: 'replace_with_your_api_key',
        public_key: 'PUBLIC',
        destination_countries: ['US'],
      });

      return;
    });

    it('edits a Plivo provider and keeps the auth token when left empty', async () => {
      vi.mocked(PlivoAdapter['checkCredentials']).mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Bad auth ID'));

      prompts.inject([
        'modify',
        'plivo',
        'plivo',
        ' NEW_ID ',
        '',
        'modify',
        'plivo',
        'plivo',
        'NEW_ID',
        ' NEW_TOKEN ',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect((readConfig(configPath)['phone_providers'] ?? []).find((phoneProvider) => phoneProvider['name'] === 'plivo')).toEqual({
        type: 'plivo',
        name: 'plivo',
        auth_id: 'NEW_ID',
        auth_token: 'NEW_TOKEN',
      });

      expect(logged('info')).toEqual([
        'Phone provider "plivo" updated. Checking the credentials...',
        'Phone provider "plivo" accepted the credentials.',
        'Phone provider "plivo" updated. Checking the credentials...',
      ]);

      expect(logged('warn')).toEqual(['The provider was saved, but the check failed: Bad auth ID']);

      expect(validateAnswer('authId', ' ')).toBe('Auth ID is required');

      expect(validateAnswer('authId', 'NEW_ID')).toBe(true);

      expect(validateAnswer('name', ' ')).toBe('Name is required');

      expect(validateAnswer('name', 'plivo')).toBe(true);

      return;
    });

    it('leaves providers alone when an edit is cancelled', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesProvidersAloneWhenAnEditIsCancelled_Before = readConfig(configPath);

      prompts.inject([
        'modify',
        new Error('cancelled'),
        'modify',
        'telnyx',
        'telnyx',
        new Error('cancelled'),
        'modify',
        'plivo',
        'plivo',
        new Error('cancelled'),
        'remove',
        new Error('cancelled'),
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(PlivoAdapter['checkCredentials']).not.toHaveBeenCalled();

      expect(TelnyxAdapter['checkCredentials']).not.toHaveBeenCalled();

      return;
    });

    it('removes an unused phone provider and refuses one still in use', async () => {
      editConfig(configPath, (config) => {
        (config['phone_providers'] ?? []).push({
          type: 'plivo',
          name: 'spare',
          auth_id: 'SPARE_ID',
          auth_token: 'SPARE_TOKEN',
        });

        return;
      });

      prompts.inject([
        'remove',
        'plivo',
        'remove',
        'spare',
        'back',
      ]);

      await phoneProviderMenu(configPath);

      expect((readConfig(configPath)['phone_providers'] ?? []).map((phoneProvider) => phoneProvider['name'])).toEqual([
        'plivo',
        'telnyx',
      ]);

      expect(logged('error')).toEqual(['Error: Phone provider "plivo" is still used by: +15550100101.']);

      expect(logged('info')).toEqual(['Phone provider "spare" removed.']);

      return;
    });

    it('adds destinations with and without a phone number', async () => {
      prompts.inject([
        'add',
        ' work ',
        ' Work@Example.COM ',
        ' +15550100198 ',
        'add',
        'backup',
        'backup@example.com',
        '',
        'add',
        'unused',
        new Error('cancelled'),
        'list',
        'back',
      ]);

      await destinationMenu(configPath);

      expect(readConfig(configPath)['destinations']).toEqual([
        {
          name: 'backup',
          email: 'backup@example.com',
        },
        {
          name: 'personal',
          email: 'you@example.com',
          phone: '+15550100199',
        },
        {
          name: 'work',
          email: 'work@example.com',
          phone: '+15550100198',
        },
      ]);

      expect(logged('info')).toEqual([
        'Destination "work" (work@example.com) added. Cloudflare will email it a verification link on the next deploy.',
        'Destination "backup" (backup@example.com) added. Cloudflare will email it a verification link on the next deploy.',
      ]);

      expect(printed()).toContain('  personal  you@example.com  +15550100199\n');

      expect(printed()).toContain('  backup  backup@example.com\n');

      expect(validateAnswer('name', ' ')).toBe('Name is required');

      expect(validateAnswer('name', 'work')).toBe(true);

      expect(validateAnswer('email', ' ')).toBe('Email is required');

      expect(validateAnswer('email', 'work@example.com')).toBe(true);

      return;
    });

    it('renames a destination for its aliases and clears a phone number', async () => {
      editConfig(configPath, (config) => {
        config['destinations'].push({
          name: 'work',
          email: 'work@example.com',
          phone: '+15550100198',
        }, {
          name: 'backup',
          email: 'backup@example.com',
        });

        return;
      });

      prompts.inject([
        'modify',
        'personal',
        ' home ',
        'you@example.com',
        '+15550100199',
        'modify',
        'work',
        'work',
        'work@example.com',
        ' ',
        'back',
      ]);

      await destinationMenu(configPath);

      expect(recordedQuestions().filter((question) => question['message'] === 'Destination to modify:').slice(0, 1).map((question) => question['choices'])).toEqual([[
        {
          title: 'personal (you@example.com, +15550100199)',
          value: 'personal',
        },
        {
          title: 'work (work@example.com, +15550100198)',
          value: 'work',
        },
        {
          title: 'backup (backup@example.com)',
          value: 'backup',
        },
      ]]);

      expect(readConfig(configPath)['destinations']).toEqual([
        {
          name: 'backup',
          email: 'backup@example.com',
        },
        {
          name: 'home',
          email: 'you@example.com',
          phone: '+15550100199',
        },
        {
          name: 'work',
          email: 'work@example.com',
        },
      ]);

      expect(readConfig(configPath)['aliases'].map((alias) => alias['destination'])).toEqual([
        'home',
        'home',
      ]);

      expect((readConfig(configPath)['phone_aliases'] ?? []).map((phoneAlias) => phoneAlias['destination'])).toEqual([
        'home',
        'home',
      ]);

      expect(logged('info')).toEqual([
        'Destination "home" (you@example.com) updated. Deploy to apply.',
        'Destination "work" (work@example.com) updated. Deploy to apply.',
      ]);

      expect(validateAnswer('email', '')).toBe('Email is required');

      expect(validateAnswer('name', ' ')).toBe('Name is required');

      expect(validateAnswer('name', 'home')).toBe(true);

      return;
    });

    it('leaves destinations alone when an edit is cancelled', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesDestinationsAloneWhenAnEditIsCancelled_Before = readConfig(configPath);

      prompts.inject([
        'modify',
        new Error('cancelled'),
        'modify',
        'personal',
        'personal',
        new Error('cancelled'),
        'remove',
        new Error('cancelled'),
        'back',
      ]);

      await destinationMenu(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('info')).toEqual([]);

      return;
    });

    it('removes an unused destination and refuses one still in use', async () => {
      editConfig(configPath, (config) => {
        config['destinations'].push({
          name: 'work',
          email: 'work@example.com',
        });

        return;
      });

      prompts.inject([
        'remove',
        'personal',
        'remove',
        'work',
        'back',
      ]);

      await destinationMenu(configPath);

      expect(recordedQuestions().filter((question) => question['message'] === 'Destination to remove:').slice(0, 1).map((question) => question['choices'])).toEqual([[
        {
          title: 'personal (you@example.com, +15550100199)',
          value: 'personal',
        },
        {
          title: 'work (work@example.com)',
          value: 'work',
        },
      ]]);

      expect(readConfig(configPath)['destinations'].map((destination) => destination['name'])).toEqual(['personal']);

      expect(logged('error')).toEqual([expect.stringContaining('"personal"')]);

      expect(logged('info')).toEqual(['Destination "work" (work@example.com) removed. Deploy to apply.']);

      return;
    });

    it('reports empty destination lists without asking', async () => {
      editConfig(configPath, (config) => {
        Reflect.set(config, 'destinations', []);
        Reflect.set(config, 'aliases', []);
        Reflect.set(config, 'phone_aliases', []);

        return;
      });

      prompts.inject([
        'list',
        'modify',
        'remove',
        'back',
      ]);

      await destinationMenu(configPath);

      expect(logged('info')).toEqual([
        'No destinations yet.',
        'No destinations yet.',
      ]);

      expect(askedMessages()).toEqual([
        'Manage Destinations',
        'Manage Destinations',
        'Manage Destinations',
        'Manage Destinations',
      ]);

      return;
    });

    it('adds ntfy and reverse proxy notifiers', async () => {
      prompts.inject([
        'ntfy',
        ' alerts ',
        ' https://ntfy.example.com ',
        ' mail ',
        ' tk_abc ',
        'ntfy-reverse-proxy',
        ' rp ',
        ' https://rp.example.com ',
        '',
        'ntfy-reverse-proxy',
        'rp-two',
        'https://rp2.example.com',
        ' ctx-token ',
        'ntfy',
        'unused',
        new Error('cancelled'),
        'ntfy-reverse-proxy',
        'unused',
        new Error('cancelled'),
        'back',
      ]);

      await notifierMenu(configPath);

      expect(readConfig(configPath)['notifiers'].slice(-3)).toEqual([
        {
          type: 'ntfy',
          name: 'alerts',
          server: 'https://ntfy.example.com',
          topic: 'mail',
          token: 'tk_abc',
        },
        {
          type: 'ntfy-reverse-proxy',
          name: 'rp',
          url: 'https://rp.example.com',
        },
        {
          type: 'ntfy-reverse-proxy',
          name: 'rp-two',
          url: 'https://rp2.example.com',
          token: 'ctx-token',
        },
      ]);

      expect(logged('info')).toEqual([
        'Notifier "alerts" added. Deploy to apply.',
        'Notifier "rp" added. Deploy to apply.',
        'Notifier "rp-two" added. Deploy to apply.',
      ]);

      return;
    });

    it('lists and removes notifiers', async () => {
      prompts.inject([
        'list',
        'remove',
        new Error('cancelled'),
        'remove',
        'slack',
        'back',
      ]);

      await notifierMenu(configPath);

      expect(printed()).toContain('  phone  ntfy\n');

      expect(printed()).toContain('  slack  slack\n');

      expect(readConfig(configPath)['notifiers'].map((notifier) => notifier['name'])).not.toContain('slack');

      expect(readConfig(configPath)['notifiers']).toHaveLength(10);

      expect(logged('info')).toEqual(['Notifier "slack" removed. Deploy to apply.']);

      editConfig(configPath, (config) => {
        Reflect.set(config, 'notifiers', []);

        return;
      });

      prompts.inject([
        'list',
        'modify',
        'remove',
        'back',
      ]);

      await notifierMenu(configPath);

      expect(logged('info').slice(1)).toEqual([
        'No notifiers yet.',
        'No notifiers yet.',
      ]);

      return;
    });

    const notifierCases: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCases = [
      {
        label: 'apprise with new notification URLs',
        pick: 'apprise',
        answers: [
          'apprise',
          ' https://apprise.example.com/notify/new ',
          ' json://hook ',
        ],
        expected: {
          type: 'apprise',
          name: 'apprise',
          url: 'https://apprise.example.com/notify/new',
          urls: 'json://hook',
        },
        required: { url: 'URL is required' },
      },
      {
        label: 'apprise with cleared notification URLs',
        pick: 'apprise',
        answers: [
          'apprise-alerts',
          'https://apprise.example.com/notify/mailmask',
          ' NONE ',
        ],
        expected: {
          type: 'apprise',
          name: 'apprise-alerts',
          url: 'https://apprise.example.com/notify/mailmask',
        },
        required: { name: 'Name is required' },
      },
      {
        label: 'apprise with kept notification URLs',
        pick: 'apprise',
        answers: [
          'apprise',
          'https://apprise.example.com/notify/mailmask',
          '',
        ],
        expected: {
          type: 'apprise',
          name: 'apprise',
          url: 'https://apprise.example.com/notify/mailmask',
          urls: 'discord://webhook-id/webhook-token',
        },
        required: {},
      },
      {
        label: 'discord with a kept webhook',
        pick: 'discord',
        answers: [
          'discord',
          '',
        ],
        expected: {
          type: 'discord',
          name: 'discord',
          webhook_url: 'https://discord.com/api/webhooks/replace/id',
        },
        required: {},
      },
      {
        label: 'discord with a new webhook',
        pick: 'discord',
        answers: [
          'discord',
          ' https://discord.com/api/webhooks/new/token ',
        ],
        expected: {
          type: 'discord',
          name: 'discord',
          webhook_url: 'https://discord.com/api/webhooks/new/token',
        },
        required: {},
      },
      {
        label: 'email',
        pick: 'email',
        answers: [
          'email',
          ' alerts@example.com ',
          ' me@example.com ',
        ],
        expected: {
          type: 'email',
          name: 'email',
          from: 'alerts@example.com',
          to: 'me@example.com',
        },
        required: {
          from: 'Sender email is required',
          to: 'Recipient email is required',
        },
      },
      {
        label: 'gotify with a new token',
        pick: 'gotify',
        answers: [
          'gotify',
          ' https://gotify2.example.com ',
          ' new-token ',
        ],
        expected: {
          type: 'gotify',
          name: 'gotify',
          url: 'https://gotify2.example.com',
          token: 'new-token',
        },
        required: { url: 'URL is required' },
      },
      {
        label: 'gotify with a kept token',
        pick: 'gotify',
        answers: [
          'gotify',
          'https://gotify.example.com',
          '',
        ],
        expected: {
          type: 'gotify',
          name: 'gotify',
          url: 'https://gotify.example.com',
          token: 'replace_with_your_application_token',
        },
        required: {},
      },
      {
        label: 'matrix with a new access token',
        pick: 'matrix',
        answers: [
          'matrix',
          ' https://matrix2.example.com ',
          ' !room2:example.com ',
          ' new-access-token ',
        ],
        expected: {
          type: 'matrix',
          name: 'matrix',
          homeserver_url: 'https://matrix2.example.com',
          room_id: '!room2:example.com',
          access_token: 'new-access-token',
        },
        required: {
          homeserver_url: 'Homeserver URL is required',
          room_id: 'Room ID is required',
        },
      },
      {
        label: 'matrix with a kept access token',
        pick: 'matrix',
        answers: [
          'matrix',
          'https://matrix.example.com',
          '!replace:example.com',
          '',
        ],
        expected: {
          type: 'matrix',
          name: 'matrix',
          homeserver_url: 'https://matrix.example.com',
          room_id: '!replace:example.com',
          access_token: 'replace_with_your_access_token',
        },
        required: {},
      },
      {
        label: 'ntfy with a new token',
        pick: 'phone',
        answers: [
          'phone',
          ' https://ntfy2.example.com ',
          ' topic2 ',
          ' tk_new ',
        ],
        expected: {
          type: 'ntfy',
          name: 'phone',
          server: 'https://ntfy2.example.com',
          topic: 'topic2',
          token: 'tk_new',
        },
        required: {
          server: 'Server URL is required',
          topic: 'Topic is required',
        },
      },
      {
        label: 'ntfy with a kept token',
        pick: 'phone',
        answers: [
          'phone',
          'https://ntfy.example.com',
          'mailmask',
          '',
        ],
        expected: {
          type: 'ntfy',
          name: 'phone',
          server: 'https://ntfy.example.com',
          topic: 'mailmask',
          token: 'tk_replace_with_your_token',
        },
        required: {},
      },
      {
        label: 'reverse proxy with a new token',
        pick: 'reverse-proxy',
        answers: [
          'reverse-proxy',
          ' https://rp2.example.com ',
          ' ctx-token ',
        ],
        expected: {
          type: 'ntfy-reverse-proxy',
          name: 'reverse-proxy',
          url: 'https://rp2.example.com',
          token: 'ctx-token',
        },
        required: { url: 'URL is required' },
      },
      {
        label: 'reverse proxy with a cleared token',
        pick: 'reverse-proxy',
        answers: [
          'reverse-proxy',
          'https://mailmask.ntfy.example.com',
          'none',
        ],
        expected: {
          type: 'ntfy-reverse-proxy',
          name: 'reverse-proxy',
          url: 'https://mailmask.ntfy.example.com',
        },
        required: {},
      },
      {
        label: 'pushover with a new app token',
        pick: 'pushover',
        answers: [
          'pushover',
          ' new-user ',
          ' new-app ',
        ],
        expected: {
          type: 'pushover',
          name: 'pushover',
          user_key: 'new-user',
          app_token: 'new-app',
        },
        required: { user_key: 'User key is required' },
      },
      {
        label: 'pushover with a kept app token',
        pick: 'pushover',
        answers: [
          'pushover',
          'replace_with_your_user_key',
          '',
        ],
        expected: {
          type: 'pushover',
          name: 'pushover',
          user_key: 'replace_with_your_user_key',
          app_token: 'replace_with_your_application_token',
        },
        required: {},
      },
      {
        label: 'slack with a kept webhook',
        pick: 'slack',
        answers: [
          'slack',
          '',
        ],
        expected: {
          type: 'slack',
          name: 'slack',
          webhook_url: 'https://hooks.slack.com/services/replace/with/your-webhook',
        },
        required: {},
      },
      {
        label: 'slack with a new webhook',
        pick: 'slack',
        answers: [
          'slack',
          ' https://hooks.slack.com/services/new/hook/value ',
        ],
        expected: {
          type: 'slack',
          name: 'slack',
          webhook_url: 'https://hooks.slack.com/services/new/hook/value',
        },
        required: {},
      },
      {
        label: 'telegram with a new bot token',
        pick: 'telegram',
        answers: [
          'telegram',
          ' new-bot-token ',
          ' 12345 ',
        ],
        expected: {
          type: 'telegram',
          name: 'telegram',
          bot_token: 'new-bot-token',
          chat_id: '12345',
        },
        required: { chat_id: 'Chat ID is required' },
      },
      {
        label: 'telegram with a kept bot token',
        pick: 'telegram',
        answers: [
          'telegram',
          '',
          'replace_with_your_chat_id',
        ],
        expected: {
          type: 'telegram',
          name: 'telegram',
          bot_token: 'replace_with_your_bot_token',
          chat_id: 'replace_with_your_chat_id',
        },
        required: {},
      },
      {
        label: 'webhook with a new token',
        pick: 'webhook',
        answers: [
          'webhook',
          ' https://notifications.example.com/new ',
          ' bearer-two ',
        ],
        expected: {
          type: 'webhook',
          name: 'webhook',
          url: 'https://notifications.example.com/new',
          token: 'bearer-two',
        },
        required: { url: 'URL is required' },
      },
      {
        label: 'webhook with a cleared token',
        pick: 'webhook',
        answers: [
          'webhook',
          'https://notifications.example.com/mailmask',
          ' None ',
        ],
        expected: {
          type: 'webhook',
          name: 'webhook',
          url: 'https://notifications.example.com/mailmask',
        },
        required: {},
      },
    ];

    it.each(notifierCases)('edits $label', async (notifierCase) => {
      prompts.inject([
        'modify',
        notifierCase['pick'],
        ...notifierCase['answers'],
        'back',
      ]);

      await notifierMenu(configPath);

      expect(readConfig(configPath)['notifiers'].find((notifier) => notifier['name'] === notifierCase['expected']['name'])).toEqual(notifierCase['expected']);

      expect(logged('info')).toEqual([`Notifier "${notifierCase['expected']['name']}" updated. Deploy to apply.`]);

      expect(logged('error')).toEqual([]);

      for (const requiredEntry of Object.entries(notifierCase['required'])) {
        expect(validateAnswer(requiredEntry[0], '  ')).toBe(requiredEntry[1]);

        expect(validateAnswer(requiredEntry[0], 'value')).toBe(true);
      }

      return;
    });

    it('leaves notifiers alone when an edit is cancelled or clashes', async () => {
      const before: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesNotifiersAloneWhenAnEditIsCancelledOrClashes_Before = readConfig(configPath);

      prompts.inject([
        'modify',
        new Error('cancelled'),
        'modify',
        'phone',
        'phone',
        new Error('cancelled'),
        'modify',
        'slack',
        'discord',
        '',
        'back',
      ]);

      await notifierMenu(configPath);

      expect(readConfig(configPath)).toEqual(before);

      expect(logged('error')).toEqual(['Error: Notifier "discord" already exists.']);

      expect(logged('info')).toEqual([]);

      return;
    });

    return;
  });

  return;
});
