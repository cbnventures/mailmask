import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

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
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  getCreatedWorkerFolderMessage,
  getDeleteWorkerFolderPrompt,
  getDeployHint,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  hasLegacyRootConfig,
  listWorkerFolders,
  loadConfig,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
  saveConfig,
} from '../../../cli/commands/config-io.js';
import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  workerFolderNameRule,
} from '../../../lib/item.js';
import { configSchema } from '../../../lib/schema.js';

import type {
  Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_HintConfigPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_LooseConfigPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Discovered,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstParsed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Listed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_RenamedDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondParsed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_CwdSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsBadWorkerFolderNamesWithTheSharedRule_InvalidName,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_AlphaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_BetaDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousOnlyA,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerADir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerBDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnv,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnvSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_WorkerDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result,
  Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousAppData,
  Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousXdgConfigHome,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousOnlyA,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousShellVar,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerADir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerBDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerCDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ConfigPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ExpectedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_Parsed,
  Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_StderrSpy,
  Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot,
  Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_ExplicitDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_PreviousToken,
  Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_RootDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingInode,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingPath,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_FileMode,
  Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SeededPath,
} from '../../../types/tests/cli/commands/config-io.test.d.ts';

describe('configIo', () => {
  let tempRoot: Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot = '';
  let configHome: Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome = '';
  let workDir: Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir = '';
  let previousXdgConfigHome: Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousXdgConfigHome = undefined;
  let previousAppData: Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousAppData = undefined;
  let cwdSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_CwdSpy = undefined;

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-config-io-test-'));
    configHome = join(tempRoot, 'config-home');
    workDir = join(tempRoot, 'work');

    mkdirSync(configHome, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    previousXdgConfigHome = process.env['XDG_CONFIG_HOME'];
    previousAppData = process.env['APPDATA'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    return;
  });

  afterEach(() => {
    if (cwdSpy !== undefined) {
      cwdSpy.mockRestore();
    }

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

  it('seeds default worker config', () => {
    const stderrSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);
    const configPath: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ConfigPath = resolveActiveConfigPath();
    const expectedPath: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ExpectedPath = join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME);

    expect(stderrSpy.mock.calls.map((call) => String(call[0]))).toEqual([`Created worker folder "${DEFAULT_WORKER_FOLDER}" at "${expectedPath}".\n`]);

    stderrSpy.mockRestore();

    expect(configPath).toBe(expectedPath);

    expect(existsSync(configPath)).toBe(true);

    const parsed: Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_Parsed = configSchema.parse(loadConfig(configPath));

    expect(parsed['settings']['worker_name']).toBe('mailmask');

    return;
  });

  it('resolves explicit and worker paths', () => {
    const explicitPath: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitPath = join(workDir, 'custom.json');

    expect(resolveActiveConfigPath(explicitPath)).toBe(explicitPath);

    const expectedWorkerDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir = join(configHome, APP_NAME, 'client-a');

    // A mistyped --worker names the folder and points to the list instead of a raw file error.
    expect(() => resolveActiveConfigPath(undefined, 'client-a')).toThrow('Worker folder "client-a" does not exist. Run "npx mailmask worker list".');

    expect(existsSync(expectedWorkerDir)).toBe(false);

    createWorkerFolder('client-a');

    const workerPath: Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerPath = resolveActiveConfigPath(undefined, 'client-a');

    expect(workerPath).toBe(join(expectedWorkerDir, CONFIG_FILE_NAME));

    expect(() => resolveActiveConfigPath(undefined, '../escape')).toThrow('Invalid worker folder name');

    return;
  });

  it('creates lists renames and deletes folders', () => {
    const firstPath: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstPath = createWorkerFolder('client-a');
    const secondPath: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondPath = createWorkerFolder('client_b');

    expect(existsSync(firstPath)).toBe(true);

    expect(existsSync(secondPath)).toBe(true);

    const firstParsed: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstParsed = configSchema.parse(loadConfig(firstPath));
    const secondParsed: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondParsed = configSchema.parse(loadConfig(secondPath));

    expect(firstParsed['settings']['worker_name']).toBe('client-a');

    expect(secondParsed['settings']['worker_name']).toBe('client-b');

    expect(() => createWorkerFolder('client-a')).toThrow('already has a "config.json"');

    expect(() => createWorkerFolder('Invalid Name')).toThrow('Invalid worker folder name');

    const listed: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Listed = listWorkerFolders();

    expect(listed).toEqual([
      join(configHome, APP_NAME, 'client-a'),
      join(configHome, APP_NAME, 'client_b'),
    ]);

    const discovered: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Discovered = discoverConfigDirs();

    expect(discovered).toContain(join(configHome, APP_NAME, 'client-a'));

    expect(discovered).toContain(join(configHome, APP_NAME, 'client_b'));

    writeFileSync(join(configHome, APP_NAME, 'client-a', '.env'), 'CLOUDFLARE_API_TOKEN=client-a-token\n', 'utf-8');

    const renamedDir: Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_RenamedDir = renameWorkerFolder('client-a', 'client-renamed');

    expect(renamedDir).toBe(join(configHome, APP_NAME, 'client-renamed'));

    expect(existsSync(join(renamedDir, CONFIG_FILE_NAME))).toBe(true);

    expect(readFileSync(join(renamedDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=client-a-token\n');

    expect(existsSync(join(configHome, APP_NAME, 'client-a', '.env'))).toBe(false);

    expect(existsSync(join(configHome, APP_NAME, 'client-a'))).toBe(false);

    deleteWorkerFolder('client-renamed');

    expect(existsSync(join(renamedDir, CONFIG_FILE_NAME))).toBe(false);

    expect(existsSync(join(renamedDir, '.env'))).toBe(false);

    expect(existsSync(renamedDir)).toBe(false);

    return;
  });

  it('migrates legacy root config', () => {
    expect(hasLegacyRootConfig()).toBe(false);

    expect(existsSync(join(configHome, APP_NAME))).toBe(false);

    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_RootDir = join(configHome, APP_NAME);

    mkdirSync(join(rootDir, '.wrangler', 'mailmask'), { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');
    writeFileSync(join(rootDir, 'wrangler.toml'), 'name = "mailmask"\n', 'utf-8');
    writeFileSync(join(rootDir, '.wrangler', 'mailmask', 'worker.js'), '// worker\n', 'utf-8');

    expect(hasLegacyRootConfig()).toBe(true);

    const result: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result = migrateLegacyRootConfig();

    expect(result['targetPath']).toBe(join(rootDir, DEFAULT_WORKER_FOLDER));

    expect(result['moved']).toEqual([
      CONFIG_FILE_NAME,
      '.env',
      'wrangler.toml',
      '.wrangler',
    ]);

    expect(result['skipped']).toEqual([]);

    expect(hasLegacyRootConfig()).toBe(false);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME))).toBe(true);

    expect(readFileSync(join(rootDir, DEFAULT_WORKER_FOLDER, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy\n');

    expect(existsSync(join(rootDir, CONFIG_FILE_NAME))).toBe(false);

    expect(existsSync(join(rootDir, '.env'))).toBe(false);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, 'wrangler.toml'))).toBe(true);

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, '.wrangler', 'mailmask', 'worker.js'))).toBe(true);

    return;
  });

  it('loads only the env next to the active config', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_RootDir = join(configHome, APP_NAME);
    const workerDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_WorkerDir = join(rootDir, 'worker-a');
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const loadEnv: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnv = Bootstrap['loadEnv'].bind(Bootstrap);

    mkdirSync(workerDir, { recursive: true });

    writeFileSync(join(workerDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(tempRoot, 'package.json'), '{"workspaces":[]}\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_API_TOKEN=cwd-token\n', 'utf-8');
    writeFileSync(join(tempRoot, '.env'), 'MAILMASK_TEST_PROJECT_ROOT=from-project-root\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'MAILMASK_TEST_SHARED=from-shared-root\n', 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_PROJECT_ROOT');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_SHARED');

    const loadEnvSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnvSpy = vi.spyOn(Bootstrap, 'loadEnv').mockImplementation((directory) => {
      loadEnv(directory);

      return;
    });

    try {
      loadEnvForConfig(workerDir);

      expect(loadEnvSpy.mock.calls.map((call) => call[0])).toEqual([workerDir]);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_PROJECT_ROOT']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_SHARED']).toBeUndefined();
    } finally {
      loadEnvSpy.mockRestore();

      loadEnvForConfig(join(tempRoot, 'empty'));

      Reflect.deleteProperty(process.env, 'MAILMASK_TEST_PROJECT_ROOT');
      Reflect.deleteProperty(process.env, 'MAILMASK_TEST_SHARED');

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }
    }

    return;
  });

  it('uses the root env for a legacy root config', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_RootDir = join(configHome, APP_NAME);
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];

    mkdirSync(rootDir, { recursive: true });

    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy-root-token\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'MAILMASK_TEST_CWD_ONLY=from-cwd\n', 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_CWD_ONLY');

    try {
      expect(resolveActiveConfigPath()).toBe(join(rootDir, CONFIG_FILE_NAME));

      loadEnvForConfig(dirname(resolveActiveConfigPath()));

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('legacy-root-token');

      expect(process.env['MAILMASK_TEST_CWD_ONLY']).toBeUndefined();
    } finally {
      loadEnvForConfig(join(tempRoot, 'empty'));

      Reflect.deleteProperty(process.env, 'MAILMASK_TEST_CWD_ONLY');

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }
    }

    return;
  });

  it('uses the env next to an explicit config path', () => {
    const explicitDir: Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_ExplicitDir = join(tempRoot, 'elsewhere');
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];

    mkdirSync(explicitDir, { recursive: true });
    mkdirSync(join(configHome, APP_NAME), { recursive: true });

    writeFileSync(join(explicitDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(explicitDir, '.env'), 'CLOUDFLARE_API_TOKEN=explicit-token\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'MAILMASK_TEST_CWD_ONLY=from-cwd\n', 'utf-8');
    writeFileSync(join(configHome, APP_NAME, '.env'), 'MAILMASK_TEST_SHARED=from-shared-root\n', 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_CWD_ONLY');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_SHARED');

    try {
      loadEnvForConfig(dirname(resolveActiveConfigPath(join(explicitDir, CONFIG_FILE_NAME))));

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('explicit-token');

      expect(process.env['MAILMASK_TEST_CWD_ONLY']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_SHARED']).toBeUndefined();
    } finally {
      loadEnvForConfig(join(tempRoot, 'empty'));

      Reflect.deleteProperty(process.env, 'MAILMASK_TEST_CWD_ONLY');
      Reflect.deleteProperty(process.env, 'MAILMASK_TEST_SHARED');

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }
    }

    return;
  });

  it('resets previously loaded env keys when switching workers', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerBDir = join(rootDir, 'worker-b');
    const workerCDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerCDir = join(rootDir, 'worker-c');
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const previousOnlyA: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousOnlyA = process.env['MAILMASK_TEST_ONLY_A'];
    const previousShellVar: Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousShellVar = process.env['MAILMASK_TEST_SHELL_VAR'];

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });
    mkdirSync(workerCDir, { recursive: true });

    writeFileSync(join(workerADir, '.env'), [
      'CLOUDFLARE_API_TOKEN=worker-a-token',
      'MAILMASK_TEST_ONLY_A=from-worker-a',
      'MAILMASK_TEST_SHELL_VAR=override-attempt',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(join(workerCDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-c-token\n', 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_ONLY_A');

    Reflect.set(process.env, 'MAILMASK_TEST_SHELL_VAR', 'from-shell');

    try {
      loadEnvForConfig(workerADir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

      expect(process.env['MAILMASK_TEST_ONLY_A']).toBe('from-worker-a');

      expect(process.env['MAILMASK_TEST_SHELL_VAR']).toBe('from-shell');

      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_ONLY_A']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_SHELL_VAR']).toBe('from-shell');

      loadEnvForConfig(workerADir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

      loadEnvForConfig(workerCDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-c-token');

      expect(process.env['MAILMASK_TEST_ONLY_A']).toBeUndefined();

      expect(process.env['MAILMASK_TEST_SHELL_VAR']).toBe('from-shell');
    } finally {
      loadEnvForConfig(workerBDir);

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }

      if (previousOnlyA === undefined) {
        Reflect.deleteProperty(process.env, 'MAILMASK_TEST_ONLY_A');
      } else {
        Reflect.set(process.env, 'MAILMASK_TEST_ONLY_A', previousOnlyA);
      }

      if (previousShellVar === undefined) {
        Reflect.deleteProperty(process.env, 'MAILMASK_TEST_SHELL_VAR');
      } else {
        Reflect.set(process.env, 'MAILMASK_TEST_SHELL_VAR', previousShellVar);
      }
    }

    return;
  });

  it('keeps track of keys loaded before an env file fails', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir = join(rootDir, 'worker-b');
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const loadEnv: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv = Bootstrap['loadEnv'].bind(Bootstrap);

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    writeFileSync(join(workerADir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-a-token\n', 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    const loadEnvSpy: Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy = vi.spyOn(Bootstrap, 'loadEnv').mockImplementation((directory) => {
      loadEnv(directory);

      if (directory === workerADir) {
        throw new Error('Unreadable .env file.');
      }

      return;
    });

    try {
      expect(() => loadEnvForConfig(workerADir)).toThrow('Unreadable .env file.');

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

      loadEnvSpy.mockRestore();

      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();
    } finally {
      loadEnvSpy.mockRestore();

      loadEnvForConfig(workerBDir);

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }
    }

    return;
  });

  it('leaves runtime changed env values alone when switching workers', () => {
    const workerADir: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerADir = join(configHome, APP_NAME, 'worker-a');
    const workerBDir: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerBDir = join(configHome, APP_NAME, 'worker-b');
    const previousToken: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const previousOnlyA: Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousOnlyA = process.env['MAILMASK_TEST_ONLY_A'];

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    writeFileSync(join(workerADir, '.env'), [
      'CLOUDFLARE_API_TOKEN=worker-a-token',
      'MAILMASK_TEST_ONLY_A=from-worker-a',
      '',
    ].join('\n'), 'utf-8');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'MAILMASK_TEST_ONLY_A');

    try {
      loadEnvForConfig(workerADir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('worker-a-token');

      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'changed-at-runtime');

      loadEnvForConfig(workerBDir);

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('changed-at-runtime');

      expect(process.env['MAILMASK_TEST_ONLY_A']).toBeUndefined();
    } finally {
      loadEnvForConfig(workerBDir);

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }

      if (previousOnlyA === undefined) {
        Reflect.deleteProperty(process.env, 'MAILMASK_TEST_ONLY_A');
      } else {
        Reflect.set(process.env, 'MAILMASK_TEST_ONLY_A', previousOnlyA);
      }
    }

    return;
  });

  it('explains bad worker folder names with the shared rule', () => {
    const invalidName: Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsBadWorkerFolderNamesWithTheSharedRule_InvalidName = 'Bad Name';

    expect(() => createWorkerFolder(invalidName)).toThrow(`Invalid worker folder name "${invalidName}". ${workerFolderNameRule}`);

    expect(() => resolveActiveConfigPath(undefined, 'con')).toThrow(`Invalid worker folder name "con". ${workerFolderNameRule}`);

    expect(() => renameWorkerFolder(invalidName, 'good-name')).toThrow(`Invalid worker folder name "${invalidName}". ${workerFolderNameRule}`);

    expect(() => renameWorkerFolder('good-name', '../escape')).toThrow(`Invalid worker folder name "../escape". ${workerFolderNameRule}`);

    expect(() => deleteWorkerFolder(invalidName)).toThrow(`Invalid worker folder name "${invalidName}". ${workerFolderNameRule}`);

    expect(() => migrateLegacyRootConfig(invalidName)).toThrow(`Invalid worker folder name "${invalidName}". ${workerFolderNameRule}`);

    return;
  });

  it('adds the worker folder to deploy hints and names created folders one way', () => {
    const hintConfigPath: Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_HintConfigPath = createWorkerFolder('hint-a');
    const looseConfigPath: Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_LooseConfigPath = join(workDir, CONFIG_FILE_NAME);

    expect(getWorkerFolderName(hintConfigPath)).toBe('hint-a');

    expect(getWorkerFolderName(looseConfigPath)).toBeUndefined();

    expect(getDeployHint(hintConfigPath)).toBe('Run "npx mailmask deploy --worker hint-a" to apply.');

    expect(getDeployHint(looseConfigPath)).toBe('Run "npx mailmask deploy" to apply.');

    expect(getCreatedWorkerFolderMessage('hint-a', hintConfigPath)).toBe(`Created worker folder "hint-a" at "${hintConfigPath}".`);

    return;
  });

  it('warns about secrets in the delete prompt', () => {
    const idlePrompt: Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt = getDeleteWorkerFolderPrompt('client-a', false);
    const activePrompt: Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt = getDeleteWorkerFolderPrompt('client-a', true);

    expect(idlePrompt).toBe('Delete worker folder "client-a"? Its .env file goes too, with the Cloudflare API token and any other secrets in it. The deployed Worker stays on Cloudflare.');

    expect(activePrompt).toBe('Delete worker folder "client-a" (currently in use)? Its .env file goes too, with the Cloudflare API token and any other secrets in it. The deployed Worker stays on Cloudflare.');

    return;
  });

  it('explains why migrate left every old file at the root', () => {
    const rootDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_RootDir = join(configHome, APP_NAME);
    const alphaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_AlphaDir = dirname(createWorkerFolder('alpha'));
    const betaDir: Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_BetaDir = join(rootDir, 'beta');

    mkdirSync(join(rootDir, '.wrangler'), { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');
    writeFileSync(join(rootDir, 'wrangler.toml'), 'name = "legacy"\n', 'utf-8');

    expect(getMigrateSkippedMessage(migrateLegacyRootConfig('alpha'))).toBe(`Left config.json, .env, wrangler.toml and .wrangler in "${rootDir}" because "${alphaDir}" already has a config.json.`);

    mkdirSync(betaDir, { recursive: true });
    writeFileSync(join(betaDir, '.env'), 'CLOUDFLARE_API_TOKEN=beta\n', 'utf-8');
    rmSync(join(rootDir, 'wrangler.toml'));
    rmSync(join(rootDir, '.wrangler'), {
      recursive: true,
      force: true,
    });

    expect(getMigrateSkippedMessage(migrateLegacyRootConfig('beta'))).toBe(`Left config.json and .env in "${rootDir}" because "${betaDir}" already has a .env.`);

    writeFileSync(join(betaDir, CONFIG_FILE_NAME), '{}', 'utf-8');

    expect(getMigrateSkippedMessage(migrateLegacyRootConfig('beta'))).toBe(`Left config.json and .env in "${rootDir}" because "${betaDir}" already has a config.json and a .env.`);

    // A plain name clash with no config.json or .env in the target keeps the older wording.
    expect(getMigrateSkippedMessage({
      targetPath: alphaDir,
      skipped: ['wrangler.toml'],
      takenEntries: [],
    })).toBe(`Skipped existing entries in "${alphaDir}": wrangler.toml.`);

    return;
  });

  it('writes config json readable only by its owner', () => {
    const seededPath: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SeededPath = resolveActiveConfigPath();
    const createdPath: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath = createWorkerFolder('owner-only');
    const existingPath: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingPath = join(workDir, 'existing.json');

    writeFileSync(existingPath, JSON.stringify(configSchema.parse(loadConfig(seededPath))), 'utf-8');

    chmodSync(existingPath, parseInt('644', 8));

    const existingInode: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingInode = statSync(existingPath)['ino'];

    saveConfig(existingPath, configSchema.parse(loadConfig(existingPath)));

    // A new inode shows the file was replaced by renaming a temporary file, not rewritten in place.
    expect(statSync(existingPath)['ino']).not.toBe(existingInode);

    expect(readdirSync(workDir).filter((entry) => entry.endsWith('.tmp') === true)).toEqual([]);

    if (process.platform !== 'win32') {
      for (const configPath of [
        seededPath,
        createdPath,
        existingPath,
      ]) {
        const fileMode: Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_FileMode = statSync(configPath)['mode'] % parseInt('1000', 8);

        expect(fileMode).toBe(parseInt('600', 8));
      }
    }

    return;
  });

  return;
});
