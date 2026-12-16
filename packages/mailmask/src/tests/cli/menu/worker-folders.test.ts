import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createWorkerFolder, discoverConfigDirs } from '../../../cli/commands/config-io.js';
import {
  getWorkerConfigChoices,
  manageWorkerFolders,
  pickOrCreateWorkerConfig,
  resolveInteractiveConfigPath,
} from '../../../cli/menu/worker-folders.js';
import { APP_NAME, CONFIG_FILE_NAME, DEFAULT_WORKER_FOLDER } from '../../../lib/item.js';

import type {
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_ConfigHome,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_InfoSpy,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootDir,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_TargetDir,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_AlphaConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_BetaConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_ConfigDirs,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_ExpectedConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_MigratedPath,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootDir,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_AlphaConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Created,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_GammaConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Picked,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousAppData,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousXdgConfigHome,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterCancel,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterDelete,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterRename,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaDir,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedConfig,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedDir,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_TempRoot,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_WarnSpy,
  Tests_Cli_Menu_WorkerFolders_WorkerFolders_WorkDir,
} from '../../../types/tests/cli/menu/worker-folders.test.d.ts';

describe('workerFolders', () => {
  let tempRoot: Tests_Cli_Menu_WorkerFolders_WorkerFolders_TempRoot = '';
  let configHome: Tests_Cli_Menu_WorkerFolders_WorkerFolders_ConfigHome = '';
  let workDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_WorkDir = '';
  let previousXdgConfigHome: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousXdgConfigHome = undefined;
  let previousAppData: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousAppData = undefined;
  let infoSpy: Tests_Cli_Menu_WorkerFolders_WorkerFolders_InfoSpy = undefined;
  let warnSpy: Tests_Cli_Menu_WorkerFolders_WorkerFolders_WarnSpy = undefined;

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-worker-folders-test-'));
    configHome = join(tempRoot, 'config-home');
    workDir = join(tempRoot, 'work');

    mkdirSync(configHome, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    previousXdgConfigHome = process.env['XDG_CONFIG_HOME'];
    previousAppData = process.env['APPDATA'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    infoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    warnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    infoSpy = undefined;
    warnSpy = undefined;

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

  it('picks and creates worker folder', async () => {
    const alphaConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_AlphaConfig = createWorkerFolder('alpha');

    createWorkerFolder('beta');

    prompts.inject([alphaConfig]);

    const picked: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Picked = await resolveInteractiveConfigPath();

    expect(picked).toBe(alphaConfig);

    prompts.inject([
      '__create__',
      'gamma',
    ]);

    const created: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Created = await pickOrCreateWorkerConfig(discoverConfigDirs());
    const gammaConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_GammaConfig = join(configHome, APP_NAME, 'gamma', CONFIG_FILE_NAME);

    expect(created).toBe(gammaConfig);

    expect(existsSync(gammaConfig)).toBe(true);

    expect(infoSpy).toHaveBeenCalledWith(`Created worker folder "gamma" at "${gammaConfig}".`);

    return;
  });

  it('marks the current folder and offers go back in the picker', async () => {
    const alphaConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_AlphaConfig = createWorkerFolder('alpha');
    const betaConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_BetaConfig = createWorkerFolder('beta');
    const configDirs: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_ConfigDirs = discoverConfigDirs();

    expect(getWorkerConfigChoices(configDirs, betaConfig)).toEqual([
      {
        title: `alpha (${dirname(alphaConfig)})`,
        value: alphaConfig,
      },
      {
        title: `beta (${dirname(betaConfig)}) (current)`,
        value: betaConfig,
      },
      {
        title: '+ Create new worker folder',
        value: '__create__',
      },
      {
        title: chalk.dim('Go back'),
        value: '__back__',
      },
    ]);

    expect(getWorkerConfigChoices(configDirs).at(-1)).toEqual({
      title: chalk.dim('Exit'),
      value: '__back__',
    });

    prompts.inject(['__back__']);

    expect(await pickOrCreateWorkerConfig(configDirs, betaConfig)).toBeUndefined();

    return;
  });

  it('migrates legacy root config', async () => {
    const rootDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootDir = join(configHome, APP_NAME);
    const rootConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootConfig = join(rootDir, CONFIG_FILE_NAME);

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(rootConfig, '{}', 'utf-8');

    prompts.inject([
      'migrate',
      DEFAULT_WORKER_FOLDER,
    ]);

    const migratedPath: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_MigratedPath = await manageWorkerFolders(rootConfig);
    const expectedConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_ExpectedConfig = join(rootDir, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME);

    expect(migratedPath).toBe(expectedConfig);

    expect(existsSync(expectedConfig)).toBe(true);

    expect(infoSpy).toHaveBeenCalledWith(`Switched active worker config to "${expectedConfig}".`);

    return;
  });

  it('leaves old files at the root when the migrate target has an env', async () => {
    const rootDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootDir = join(configHome, APP_NAME);
    const rootConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootConfig = join(rootDir, CONFIG_FILE_NAME);
    const targetDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_TargetDir = join(rootDir, 'taken');

    mkdirSync(targetDir, { recursive: true });
    writeFileSync(join(targetDir, '.env'), 'CLOUDFLARE_API_TOKEN=taken\n', 'utf-8');
    writeFileSync(rootConfig, '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');

    prompts.inject([
      'migrate',
      'taken',
    ]);

    await manageWorkerFolders(rootConfig);

    expect(warnSpy).toHaveBeenCalledWith(`Left config.json and .env in "${rootDir}" because "${targetDir}" already has a .env.`);

    expect(existsSync(join(targetDir, CONFIG_FILE_NAME))).toBe(false);

    expect(existsSync(rootConfig)).toBe(true);

    return;
  });

  it('renames and deletes worker folders', async () => {
    const alphaConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaConfig = createWorkerFolder('alpha');
    const alphaDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaDir = join(configHome, APP_NAME, 'alpha');
    const renamedDir: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedDir = join(configHome, APP_NAME, 'alpha-new');
    const renamedConfig: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedConfig = join(renamedDir, CONFIG_FILE_NAME);

    prompts.inject([
      'rename',
      alphaDir,
      'alpha-new',
    ]);

    const afterRename: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterRename = await manageWorkerFolders(alphaConfig);

    expect(afterRename).toBe(renamedConfig);

    expect(existsSync(alphaDir)).toBe(false);

    expect(infoSpy).toHaveBeenCalledWith(`Switched active worker config to "${renamedConfig}".`);

    prompts.inject([
      'delete',
      renamedDir,
      false,
    ]);

    const afterCancel: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterCancel = await manageWorkerFolders(renamedConfig);

    expect(afterCancel).toBeUndefined();

    expect(warnSpy).toHaveBeenCalledWith('Deletion cancelled.');

    prompts.inject([
      'delete',
      renamedDir,
      true,
    ]);

    const afterDelete: Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterDelete = await manageWorkerFolders(renamedConfig);

    expect(existsSync(renamedDir)).toBe(false);

    expect(afterDelete).toBe(join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME));

    return;
  });

  return;
});
