import {
  existsSync,
  lstatSync,
  lutimesSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';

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
  buildTempFilePath,
  createWorkerFolder,
  loadConfig,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  resolveActiveConfigPath,
  saveConfig,
} from '../../../cli/commands/config-io.js';
import { loadEnvToken, saveEnvToken } from '../../../cli/commands/deploy.js';
import { APP_NAME, CONFIG_FILE_NAME, DEFAULT_WORKER_FOLDER } from '../../../lib/item.js';
import { LIB_REGEX_ENV_TEMP_FILE } from '../../../lib/regex.js';
import { configSchema } from '../../../lib/schema.js';

import type {
  Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Path,
  Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Returns,
  Tests_Cli_Commands_WorkerEnvSafety_MakeOld_OldTime,
  Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Path,
  Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Returns,
  Tests_Cli_Commands_WorkerEnvSafety_SavedKeys,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ConfigHome,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Cases,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Result,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_RootDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_TargetDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesNewWorkerFoldersAndTheConfigFolderReadableOnlyByTheirOwner_ConfigPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheFirstRunDefaultFolderReadableOnlyByItsOwner_ConfigPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheMigrateTargetReadableOnlyByItsOwner_RootDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BetaDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BothDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_ExpectedTaken,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_LegacyEntries,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_Result,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_RootDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TakenCases,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TargetDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_EnvPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_StderrSpy,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_ConfigTemp,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_EnvTemp,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_OriginalEnv,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Cases,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Loaded,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_Lines,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_RootDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_StderrSpy,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerADir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerBDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_ConfigPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_DefaultDir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_OutsidePath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Lines,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_ProfilePath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_StderrSpy,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_EnvPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Lines,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_StderrSpy,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_ConfigPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Dir,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Kept,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkPath,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkTarget,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_OldTime,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Stale,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_TempRoot,
  Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_WorkDir,
} from '../../../types/tests/cli/commands/worker-env-safety.test.d.ts';

/**
 * Tests - CLI - Commands - Worker Env Safety - Saved Keys.
 *
 * Environment keys these tests change, restored after each one.
 *
 * @since 1.3.0
 */
const savedKeys: Tests_Cli_Commands_WorkerEnvSafety_SavedKeys = [
  'XDG_CONFIG_HOME',
  'APPDATA',
  'CLOUDFLARE_API_TOKEN',
  'MAILMASK_TEST_OTHER',
  'NODE_OPTIONS',
  'NODE_TLS_REJECT_UNAUTHORIZED',
  'NOVA_ENV_PROFILE',
];

/**
 * Tests - CLI - Commands - Worker Env Safety - Folder Mode.
 *
 * The permission bits of a folder as three octal digits.
 *
 * @param {Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Path} path - Path.
 *
 * @returns {Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Returns}
 *
 * @since 1.3.0
 */
function folderMode(path: Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Path): Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Returns {
  return statSync(path)['mode'].toString(8).slice(-3);
}

/**
 * Tests - CLI - Commands - Worker Env Safety - Make Old.
 *
 * Writes a file and dates it an hour back, like a temp file left by a write that was
 * interrupted earlier.
 *
 * @param {Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Path} path - Path.
 *
 * @returns {Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Returns}
 *
 * @since 1.3.0
 */
function makeOld(path: Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Path): Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Returns {
  const oldTime: Tests_Cli_Commands_WorkerEnvSafety_MakeOld_OldTime = new Date(Date.now() - (60 * 60 * 1000));

  writeFileSync(path, 'leftover\n', 'utf-8');
  utimesSync(path, oldTime, oldTime);

  return;
}

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety.
 *
 * A worker .env can't set Node.js options, worker folders are private to their owner,
 * temp files from interrupted writes are cleaned up, the first-run config goes through
 * the atomic writer, the token reader parses a .env line the way the loader does, a
 * migration keeps config.json and its .env together, and a shared root key is named
 * only when it is read.
 *
 * @since 1.3.0
 */
describe('workerEnvSafety', () => {
  let tempRoot: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_TempRoot = '';
  let configHome: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ConfigHome = '';
  let workDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_WorkDir = '';
  let originalEnv: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_OriginalEnv = new Map();

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-worker-env-safety-'));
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

    // The first run prints where it created the default folder; keep that out of test output.
    vi.spyOn(process.stderr, 'write').mockReturnValue(true);

    return;
  });

  afterEach(() => {
    // Clears keys this test loaded, so the next test starts from the shell.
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

    return;
  });

  it('skips NODE_* keys in a worker .env and names each one on stderr without its value', () => {
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Dir = dirname(createWorkerFolder('node-keys'));
    const envPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_EnvPath = join(dir, '.env');
    const stderrSpy: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);

    writeFileSync(envPath, [
      'NODE_OPTIONS=--require /tmp/evil-hook.js',
      'NODE_TLS_REJECT_UNAUTHORIZED=0',
      'MAILMASK_TEST_OTHER=folder-value',
      '',
    ].join('\n'), 'utf-8');

    loadEnvForConfig(dir);

    expect(process.env['NODE_OPTIONS']).toBeUndefined();

    expect(process.env['NODE_TLS_REJECT_UNAUTHORIZED']).toBeUndefined();

    expect(process.env['MAILMASK_TEST_OTHER']).toBe('folder-value');

    const lines: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Lines = stderrSpy['mock']['calls'].map((call) => String(call[0]));

    expect(lines).toEqual([
      `Skipped NODE_OPTIONS in "${envPath}". The CLI doesn't load NODE_* keys from a worker .env.\n`,
      `Skipped NODE_TLS_REJECT_UNAUTHORIZED in "${envPath}". The CLI doesn't load NODE_* keys from a worker .env.\n`,
    ]);

    expect(lines.join('')).not.toContain('evil-hook');

    return;
  });

  it('names a NODE_* key in a worker .env even when the shell already has that value', () => {
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_Dir = dirname(createWorkerFolder('node-same'));
    const envPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_EnvPath = join(dir, '.env');
    const stderrSpy: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);

    writeFileSync(envPath, 'NODE_OPTIONS=--no-warnings\n', 'utf-8');

    Reflect.set(process.env, 'NODE_OPTIONS', '--no-warnings');

    loadEnvForConfig(dir);

    expect(process.env['NODE_OPTIONS']).toBe('--no-warnings');

    expect(stderrSpy['mock']['calls'].map((call) => String(call[0]))).toEqual([`Skipped NODE_OPTIONS in "${envPath}". The CLI doesn't load NODE_* keys from a worker .env.\n`]);

    return;
  });

  it('skips NODE_* keys from a Nova profile file and keeps the shell value', () => {
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Dir = join(tempRoot, 'profiled-worker');
    const profilePath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_ProfilePath = join(dir, '.env.development');

    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'nova.config.json'), `${JSON.stringify({ environment: { profiles: { enabled: true } } })}\n`, 'utf-8');
    writeFileSync(profilePath, [
      'NODE_OPTIONS=--require /tmp/evil-hook.js',
      'NODE_TLS_REJECT_UNAUTHORIZED=0',
      'MAILMASK_TEST_OTHER=profile-value',
      '',
    ].join('\n'), 'utf-8');

    Reflect.set(process.env, 'NOVA_ENV_PROFILE', 'development');
    Reflect.set(process.env, 'NODE_TLS_REJECT_UNAUTHORIZED', '1');

    const stderrSpy: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);

    loadEnvForConfig(dir);

    expect(process.env['MAILMASK_TEST_OTHER']).toBe('profile-value');

    expect(process.env['NODE_OPTIONS']).toBeUndefined();

    // A profile file replaces inherited values, so the shell's own value must come back.
    expect(process.env['NODE_TLS_REJECT_UNAUTHORIZED']).toBe('1');

    const lines: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Lines = stderrSpy['mock']['calls'].map((call) => String(call[0])).filter((line) => line.startsWith('Skipped ') === true);

    expect(lines).toEqual([
      `Skipped NODE_OPTIONS in "${profilePath}". The CLI doesn't load NODE_* keys from a worker .env.\n`,
      `Skipped NODE_TLS_REJECT_UNAUTHORIZED in "${profilePath}". The CLI doesn't load NODE_* keys from a worker .env.\n`,
    ]);

    expect(lines.join('')).not.toContain('evil-hook');

    return;
  });

  it('names temp files after the file they replace', () => {
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_Dir = join(tempRoot, 'names');
    const configTemp: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_ConfigTemp = buildTempFilePath(join(dir, CONFIG_FILE_NAME));
    const envTemp: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_EnvTemp = buildTempFilePath(join(dir, '.env'));

    expect(dirname(configTemp)).toBe(dir);

    expect(LIB_REGEX_ENV_TEMP_FILE.test(basename(configTemp))).toBe(true);

    expect(basename(configTemp).startsWith('.config.json.')).toBe(true);

    expect(dirname(envTemp)).toBe(dir);

    expect(LIB_REGEX_ENV_TEMP_FILE.test(basename(envTemp))).toBe(true);

    expect(basename(envTemp).startsWith('.env.')).toBe(true);

    expect(buildTempFilePath(join(dir, '.env'))).not.toBe(envTemp);

    return;
  });

  it('creates new worker folders and the config folder readable only by their owner', () => {
    const configPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesNewWorkerFoldersAndTheConfigFolderReadableOnlyByTheirOwner_ConfigPath = createWorkerFolder('private-a');

    // Windows has no POSIX folder modes.
    if (process.platform !== 'win32') {
      expect(folderMode(dirname(configPath))).toBe('700');

      expect(folderMode(dirname(dirname(configPath)))).toBe('700');
    }

    return;
  });

  it('creates the first-run default folder readable only by its owner', () => {
    const configPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheFirstRunDefaultFolderReadableOnlyByItsOwner_ConfigPath = resolveActiveConfigPath();

    expect(configPath).toBe(join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME));

    // Windows has no POSIX folder modes.
    if (process.platform !== 'win32') {
      expect(folderMode(dirname(configPath))).toBe('700');

      expect(folderMode(dirname(dirname(configPath)))).toBe('700');
    }

    return;
  });

  it('creates the migrate target readable only by its owner', () => {
    const rootDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheMigrateTargetReadableOnlyByItsOwner_RootDir = join(configHome, APP_NAME);

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{}\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy-token\n', 'utf-8');

    migrateLegacyRootConfig();

    expect(existsSync(join(rootDir, DEFAULT_WORKER_FOLDER, CONFIG_FILE_NAME))).toBe(true);

    // Windows has no POSIX folder modes.
    if (process.platform !== 'win32') {
      expect(folderMode(join(rootDir, DEFAULT_WORKER_FOLDER))).toBe('700');
    }

    return;
  });

  it('sweeps stale temp files from interrupted writes on the next config or .env write', () => {
    const configPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_ConfigPath = createWorkerFolder('sweep-a');
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Dir = dirname(configPath);
    const stale: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Stale = [
      '.config.json.0123456789ab.tmp',
      '.env.abcdef012345.tmp',

      // Older releases named the .env temp file with a double dot.
      '..env.012345abcdef.tmp',
    ];
    const kept: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Kept = [
      'notes.tmp',
      '.config.json.not-ours.tmp',
      '.env.0123456789ab.tmp.bak',
      '.env.ABCDEF543210.tmp',
      '.envrc.0123456789ab.tmp',
      '...env.0123456789ab.tmp',
      'x.env.0123456789ab.tmp',
      '.config.0123456789ab.tmp',
      '.wrangler.toml.0123456789ab.tmp',
    ];

    for (const name of [
      ...stale,
      ...kept,
    ]) {
      makeOld(join(dir, name));
    }

    // A temp file from a write that may still be running is left alone.
    writeFileSync(join(dir, '.env.fedcba987654.tmp'), 'in progress\n', 'utf-8');

    const linkTarget: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkTarget = join(tempRoot, 'outside-target.txt');
    const linkPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkPath = join(dir, '.config.json.0a0a0a0a0a0a.tmp');
    const oldTime: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_OldTime = new Date(Date.now() - (60 * 60 * 1000));

    // An old symlink with our temp name is not a regular file, so the sweep leaves it and its target alone.
    // Windows needs extra rights to make a link, so the link part runs on POSIX only.
    if (process.platform !== 'win32') {
      makeOld(linkTarget);
      symlinkSync(linkTarget, linkPath);
      lutimesSync(linkPath, oldTime, oldTime);
    }

    saveConfig(configPath, configSchema.parse(loadConfig(configPath)));

    if (process.platform !== 'win32') {
      expect(lstatSync(linkPath).isSymbolicLink()).toBe(true);

      expect(readFileSync(linkTarget, 'utf-8')).toBe('leftover\n');
    }

    for (const name of stale) {
      expect([
        name,
        existsSync(join(dir, name)),
      ]).toEqual([
        name,
        false,
      ]);
    }

    for (const name of [
      ...kept,
      '.env.fedcba987654.tmp',
    ]) {
      expect([
        name,
        existsSync(join(dir, name)),
      ]).toEqual([
        name,
        true,
      ]);
    }

    makeOld(join(dir, '.config.json.ba9876543210.tmp'));

    saveEnvToken('fresh-token', dir);

    expect(existsSync(join(dir, '.config.json.ba9876543210.tmp'))).toBe(false);

    expect(existsSync(join(dir, '.env.fedcba987654.tmp'))).toBe(true);

    return;
  });

  it('seeds the first-run config through the atomic writer', () => {
    const defaultDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_DefaultDir = join(configHome, APP_NAME, DEFAULT_WORKER_FOLDER);
    const outsidePath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_OutsidePath = join(tempRoot, 'outside', 'planted.json');

    mkdirSync(defaultDir, { recursive: true });
    mkdirSync(dirname(outsidePath), { recursive: true });

    // A dangling link is "missing" to existsSync; a copy would write through it to the outside file.
    // Windows needs extra rights to make a link, so the link part runs on POSIX only.
    if (process.platform !== 'win32') {
      symlinkSync(outsidePath, join(defaultDir, CONFIG_FILE_NAME));
    }

    makeOld(join(defaultDir, '.config.json.0123456789ab.tmp'));

    const configPath: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_ConfigPath = resolveActiveConfigPath();

    expect(configPath).toBe(join(defaultDir, CONFIG_FILE_NAME));

    expect(existsSync(outsidePath)).toBe(false);

    expect(lstatSync(configPath).isSymbolicLink()).toBe(false);

    expect(configSchema.parse(loadConfig(configPath))['settings']['worker_name']).toBe('mailmask');

    if (process.platform !== 'win32') {
      expect(statSync(configPath)['mode'] % parseInt('1000', 8)).toBe(parseInt('600', 8));
    }

    expect(existsSync(join(defaultDir, '.config.json.0123456789ab.tmp'))).toBe(false);

    return;
  });

  it('reads a .env value the same way Bootstrap.loadEnv does', () => {
    const dir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Dir = dirname(createWorkerFolder('parse-a'));
    const cases: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Cases = [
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

    for (const testCase of cases) {
      writeFileSync(join(dir, '.env'), `${testCase[0]}\n`, 'utf-8');

      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

      Bootstrap.loadEnv(dir);

      const loaded: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Loaded = process.env['CLOUDFLARE_API_TOKEN'];

      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

      expect([
        testCase[0],
        (loaded === '') ? undefined : loaded,
      ]).toEqual(testCase);

      expect([
        testCase[0],
        loadEnvToken(dir),
      ]).toEqual(testCase);
    }

    return;
  });

  it('reminds about a shared root key only when that key is read and missing from the worker .env', () => {
    const rootDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_RootDir = join(configHome, APP_NAME);
    const workerADir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerBDir = join(rootDir, 'worker-b');

    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    writeFileSync(join(rootDir, '.env'), [
      'CLOUDFLARE_API_TOKEN=shared-secret-value',
      'MAILMASK_TEST_OTHER=from-shared-root',
      '',
    ].join('\n'), 'utf-8');
    writeFileSync(join(workerBDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-b-token\n', 'utf-8');

    const stderrSpy: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_StderrSpy = vi.spyOn(process.stderr, 'write').mockReturnValue(true);

    // Loading a worker .env reads no key on its own, so it names none.
    loadEnvForConfig(workerADir);

    expect(stderrSpy).not.toHaveBeenCalled();

    expect(loadEnvToken(workerADir)).toBeUndefined();

    expect(loadEnvToken(workerADir)).toBeUndefined();

    const lines: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_Lines = stderrSpy['mock']['calls'].map((call) => String(call[0]));

    expect(lines).toEqual([`CLOUDFLARE_API_TOKEN is in "${join(rootDir, '.env')}", which isn't read for this Worker anymore. Move it into "${join(workerADir, '.env')}".\n`]);

    // The shared root .env itself, and a worker whose .env has the key, get no reminder.
    expect(loadEnvToken(rootDir)).toBe('shared-secret-value');

    expect(loadEnvToken(workerBDir)).toBe('worker-b-token');

    expect(stderrSpy).toHaveBeenCalledTimes(1);

    expect(lines.join('')).not.toContain('shared-secret-value');

    return;
  });

  it('keeps config.json and its .env together when the migrate target already has either one', () => {
    const rootDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_RootDir = join(configHome, APP_NAME);
    const legacyEntries: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_LegacyEntries = [
      CONFIG_FILE_NAME,
      '.env',
      'wrangler.toml',
      '.wrangler',
    ];
    const betaDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BetaDir = join(rootDir, 'beta');
    const bothDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BothDir = join(rootDir, 'both');
    const takenCases: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TakenCases = [
      [
        dirname(createWorkerFolder('alpha')),
        [CONFIG_FILE_NAME],
      ],
      [
        betaDir,
        ['.env'],
      ],
      [
        bothDir,
        [
          CONFIG_FILE_NAME,
          '.env',
        ],
      ],
    ];

    mkdirSync(betaDir, { recursive: true });
    writeFileSync(join(betaDir, '.env'), 'CLOUDFLARE_API_TOKEN=beta\n', 'utf-8');

    mkdirSync(bothDir, { recursive: true });
    writeFileSync(join(bothDir, CONFIG_FILE_NAME), '{"both":true}\n', 'utf-8');
    writeFileSync(join(bothDir, '.env'), 'CLOUDFLARE_API_TOKEN=both\n', 'utf-8');

    mkdirSync(join(rootDir, '.wrangler'), { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{"legacy":true}\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');
    writeFileSync(join(rootDir, 'wrangler.toml'), 'name = "legacy"\n', 'utf-8');

    for (const takenCase of takenCases) {
      const targetDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TargetDir = takenCase[0];
      const result: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_Result = migrateLegacyRootConfig(basename(targetDir));
      const expectedTaken: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_ExpectedTaken = takenCase[1];

      expect(result['moved']).toEqual([]);

      expect(result['skipped']).toEqual(legacyEntries);

      expect(Reflect.get(result, 'takenEntries')).toEqual(expectedTaken);

      for (const entry of legacyEntries) {
        expect([
          entry,
          existsSync(join(rootDir, entry)),
        ]).toEqual([
          entry,
          true,
        ]);
      }

      expect(existsSync(join(targetDir, 'wrangler.toml'))).toBe(false);

      expect(existsSync(join(targetDir, '.wrangler'))).toBe(false);
    }

    expect(existsSync(join(rootDir, 'alpha', '.env'))).toBe(false);

    expect(existsSync(join(betaDir, CONFIG_FILE_NAME))).toBe(false);

    expect(readFileSync(join(betaDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=beta\n');

    expect(readFileSync(join(bothDir, CONFIG_FILE_NAME), 'utf-8')).toBe('{"both":true}\n');

    expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy\n');

    return;
  });

  it('counts a dangling symlink in the migrate target as taken', () => {
    // Windows needs extra rights to make a link.
    if (process.platform === 'win32') {
      return;
    }

    const rootDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_RootDir = join(configHome, APP_NAME);
    const cases: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Cases = [
      [
        'dangling-config',
        CONFIG_FILE_NAME,
      ],
      [
        'dangling-env',
        '.env',
      ],
    ];

    mkdirSync(rootDir, { recursive: true });
    writeFileSync(join(rootDir, CONFIG_FILE_NAME), '{"legacy":true}\n', 'utf-8');
    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=legacy\n', 'utf-8');

    for (const testCase of cases) {
      const targetDir: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_TargetDir = join(rootDir, testCase[0]);

      mkdirSync(targetDir, { recursive: true });
      symlinkSync(join(tempRoot, 'missing-target'), join(targetDir, testCase[1]));

      const result: Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Result = migrateLegacyRootConfig(testCase[0]);

      expect(result['moved']).toEqual([]);

      expect(Reflect.get(result, 'takenEntries')).toEqual([testCase[1]]);

      expect(readFileSync(join(rootDir, CONFIG_FILE_NAME), 'utf-8')).toBe('{"legacy":true}\n');

      expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=legacy\n');

      expect(existsSync(join(tempRoot, 'missing-target'))).toBe(false);
    }

    return;
  });

  return;
});
