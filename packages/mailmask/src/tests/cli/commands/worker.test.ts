import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import { Command } from 'commander';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { createWorkerFolder } from '../../../cli/commands/config-io.js';
import {
  attachConfigOptions,
  registerWorkerCommand,
  resolveCommandConfig,
} from '../../../cli/commands/worker.js';
import { APP_NAME, CONFIG_FILE_NAME, workerFolderNameRule } from '../../../lib/item.js';

import type {
  Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_ExplicitConfig,
  Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_NoShortCmd,
  Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_Program,
  Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_SubCmd,
  Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_WorkerConfig,
  Tests_Cli_Commands_Worker_WorkerCommand_ConfigHome,
  Tests_Cli_Commands_Worker_WorkerCommand_ErrorSpy,
  Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_DeleteProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_MigrateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_RenameProg,
  Tests_Cli_Commands_Worker_WorkerCommand_InfoSpy,
  Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_MigrateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_RootDir,
  Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_TargetDir,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_CreateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_DeleteProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_EmptyListProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_ListProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_RenameProg,
  Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_StdoutOutput,
  Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_EmptyMigrateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_MigrateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_RootDir,
  Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_AlphaConfig,
  Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_StderrSpy,
  Tests_Cli_Commands_Worker_WorkerCommand_PreviousAppData,
  Tests_Cli_Commands_Worker_WorkerCommand_PreviousXdgConfigHome,
  Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_CreateProg,
  Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_DeleteProg,
  Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_OriginalIsTty,
  Tests_Cli_Commands_Worker_WorkerCommand_StdoutSpy,
  Tests_Cli_Commands_Worker_WorkerCommand_TempRoot,
  Tests_Cli_Commands_Worker_WorkerCommand_ValidatesMissingFolderBeforeConfirm_DeleteProg,
  Tests_Cli_Commands_Worker_WorkerCommand_WarnSpy,
  Tests_Cli_Commands_Worker_WorkerCommand_WorkDir,
} from '../../../types/tests/cli/commands/worker.test.d.ts';

describe('workerCommand', () => {
  let tempRoot: Tests_Cli_Commands_Worker_WorkerCommand_TempRoot = '';
  let configHome: Tests_Cli_Commands_Worker_WorkerCommand_ConfigHome = '';
  let workDir: Tests_Cli_Commands_Worker_WorkerCommand_WorkDir = '';
  let previousXdgConfigHome: Tests_Cli_Commands_Worker_WorkerCommand_PreviousXdgConfigHome = undefined;
  let previousAppData: Tests_Cli_Commands_Worker_WorkerCommand_PreviousAppData = undefined;
  let stdoutSpy: Tests_Cli_Commands_Worker_WorkerCommand_StdoutSpy = undefined;
  let infoSpy: Tests_Cli_Commands_Worker_WorkerCommand_InfoSpy = undefined;
  let warnSpy: Tests_Cli_Commands_Worker_WorkerCommand_WarnSpy = undefined;
  let errorSpy: Tests_Cli_Commands_Worker_WorkerCommand_ErrorSpy = undefined;

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-worker-cmd-test-'));
    configHome = join(tempRoot, 'config-home');
    workDir = join(tempRoot, 'work');

    mkdirSync(configHome, { recursive: true });
    mkdirSync(workDir, { recursive: true });

    previousXdgConfigHome = process.env['XDG_CONFIG_HOME'];
    previousAppData = process.env['APPDATA'];

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    process.exitCode = undefined;

    vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    stdoutSpy = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    infoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    warnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);
    errorSpy = vi.spyOn(Logger, 'error').mockImplementation(() => undefined);

    return;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    stdoutSpy = undefined;
    infoSpy = undefined;
    warnSpy = undefined;
    errorSpy = undefined;
    process.exitCode = undefined;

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

  it('explains bad worker folder names', async () => {
    const renameProg: Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_RenameProg = new Command();
    const deleteProg: Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_DeleteProg = new Command();
    const migrateProg: Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_MigrateProg = new Command();

    registerWorkerCommand(renameProg);
    registerWorkerCommand(deleteProg);
    registerWorkerCommand(migrateProg);

    await renameProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'rename',
      'good-name',
      'Bad Name',
    ]);

    await deleteProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'delete',
      'Bad Name',
      '--yes',
    ]);

    await migrateProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'migrate',
      'con',
    ]);

    expect(process.exitCode).toBe(1);

    expect(errorSpy).toHaveBeenNthCalledWith(1, `Invalid worker folder name "Bad Name". ${workerFolderNameRule}`);

    expect(errorSpy).toHaveBeenNthCalledWith(2, `Invalid worker folder name "Bad Name". ${workerFolderNameRule}`);

    expect(errorSpy).toHaveBeenNthCalledWith(3, `Invalid worker folder name "con". ${workerFolderNameRule}`);

    return;
  });

  it('manages worker lifecycle', async () => {
    const emptyListProg: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_EmptyListProg = new Command();

    registerWorkerCommand(emptyListProg);

    await emptyListProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'list',
    ]);

    expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('No worker folders found.'));

    const createProg: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_CreateProg = new Command();

    registerWorkerCommand(createProg);

    await createProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'create',
      'alpha',
    ]);

    expect(process.exitCode).toBeUndefined();

    expect(existsSync(join(configHome, APP_NAME, 'alpha', CONFIG_FILE_NAME))).toBe(true);

    const listProg: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_ListProg = new Command();

    registerWorkerCommand(listProg);

    await listProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'list',
    ]);

    const stdoutOutput: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_StdoutOutput = (stdoutSpy !== undefined) ? stdoutSpy.mock.calls.map((call) => String(call[0])).join('') : '';

    expect(stdoutOutput).toBe(`alpha  ${join(configHome, APP_NAME, 'alpha')}  (current)\n`);

    const renameProg: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_RenameProg = new Command();

    registerWorkerCommand(renameProg);

    await renameProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'rename',
      'alpha',
      'beta',
    ]);

    expect(process.exitCode).toBeUndefined();

    expect(existsSync(join(configHome, APP_NAME, 'beta', CONFIG_FILE_NAME))).toBe(true);

    expect(existsSync(join(configHome, APP_NAME, 'alpha'))).toBe(false);

    const deleteProg: Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_DeleteProg = new Command();

    registerWorkerCommand(deleteProg);

    await deleteProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'delete',
      'beta',
      '--yes',
    ]);

    expect(process.exitCode).toBeUndefined();

    expect(existsSync(join(configHome, APP_NAME, 'beta'))).toBe(false);

    return;
  });

  it('validates missing folder before confirm', async () => {
    const deleteProg: Tests_Cli_Commands_Worker_WorkerCommand_ValidatesMissingFolderBeforeConfirm_DeleteProg = new Command();

    registerWorkerCommand(deleteProg);

    await deleteProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'delete',
      'missing-folder',
    ]);

    expect(process.exitCode).toBe(1);

    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Worker folder "missing-folder" does not exist.'));

    return;
  });

  it('refuses non interactive delete', async () => {
    const createProg: Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_CreateProg = new Command();

    registerWorkerCommand(createProg);

    await createProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'create',
      'keep-me',
    ]);

    const originalIsTty: Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_OriginalIsTty = process.stdin.isTTY;

    Object.defineProperty(process.stdin, 'isTTY', {
      value: false,
      configurable: true,
    });

    try {
      const deleteProg: Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_DeleteProg = new Command();

      registerWorkerCommand(deleteProg);

      await deleteProg.parseAsync([
        'node',
        'mailmask',
        'worker',
        'delete',
        'keep-me',
      ]);

      expect(process.exitCode).toBe(1);

      expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Refusing to delete worker folder "keep-me" without "--yes" in non-interactive mode.'));

      expect(existsSync(join(configHome, APP_NAME, 'keep-me'))).toBe(true);
    } finally {
      Object.defineProperty(process.stdin, 'isTTY', {
        value: originalIsTty,
        configurable: true,
      });
    }

    return;
  });

  it('migrates legacy root config', async () => {
    const rootDir: Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_RootDir = join(configHome, APP_NAME);

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}', 'utf-8');

    const migrateProg: Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_MigrateProg = new Command();

    registerWorkerCommand(migrateProg);

    await migrateProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'migrate',
      'legacy-one',
    ]);

    expect(process.exitCode).toBeUndefined();

    expect(existsSync(join(rootDir, 'legacy-one', CONFIG_FILE_NAME))).toBe(true);

    expect(existsSync(join(rootDir, CONFIG_FILE_NAME))).toBe(false);

    const emptyMigrateProg: Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_EmptyMigrateProg = new Command();

    registerWorkerCommand(emptyMigrateProg);

    await emptyMigrateProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'migrate',
    ]);

    expect(infoSpy).toHaveBeenCalledWith('No old config files found to move.');

    expect(warnSpy).not.toHaveBeenCalled();

    return;
  });

  it('leaves old files at the root when the migrate target has a config', async () => {
    const rootDir: Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_RootDir = join(configHome, APP_NAME);
    const targetDir: Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_TargetDir = join(rootDir, 'taken');

    mkdirSync(targetDir, { recursive: true });
    writeFileSync(join(targetDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');

    const migrateProg: Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_MigrateProg = new Command();

    registerWorkerCommand(migrateProg);

    await migrateProg.parseAsync([
      'node',
      'mailmask',
      'worker',
      'migrate',
      'taken',
    ]);

    expect(warnSpy).toHaveBeenCalledWith(`Left config.json and .env in "${rootDir}" because "${targetDir}" already has a config.json.`);

    expect(existsSync(join(targetDir, '.env'))).toBe(false);

    expect(existsSync(join(rootDir, '.env'))).toBe(true);

    return;
  });

  it('notes which worker folder is used when several exist and no flag picks one', () => {
    const stderrSpy: Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);
    const alphaConfig: Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_AlphaConfig = createWorkerFolder('alpha');

    resolveCommandConfig({});

    expect(stderrSpy).not.toHaveBeenCalled();

    createWorkerFolder('beta');

    resolveCommandConfig({});

    resolveCommandConfig({}, { worker: 'beta' });

    expect(stderrSpy.mock.calls.map((call) => String(call[0]))).toEqual([`Using worker folder "alpha" at "${join(configHome, APP_NAME, 'alpha')}". 2 worker folders exist; add "--worker <name>" to pick one.\n`]);

    expect(resolveCommandConfig({})).toBe(alphaConfig);

    return;
  });

  it('attaches config options and resolves config', () => {
    const program: Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_Program = new Command();
    const subCmd: Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_SubCmd = attachConfigOptions(program.command('sub'));
    const noShortCmd: Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_NoShortCmd = attachConfigOptions(program.command('search'), false);

    expect(subCmd.options.some((opt) => opt.short === '-c' && opt.long === '--config')).toBe(true);

    expect(subCmd.options.some((opt) => opt.short === '-w' && opt.long === '--worker')).toBe(true);

    expect(noShortCmd.options.some((opt) => opt.short === undefined && opt.long === '--config')).toBe(true);

    createWorkerFolder('work-mail');

    const workerConfig: Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_WorkerConfig = resolveCommandConfig({}, { worker: 'work-mail' });

    expect(workerConfig).toBe(join(configHome, APP_NAME, 'work-mail', CONFIG_FILE_NAME));

    const explicitConfig: Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_ExplicitConfig = resolveCommandConfig({ config: join(workDir, 'custom.json') });

    expect(explicitConfig).toBe(join(workDir, 'custom.json'));

    return;
  });

  return;
});
