import type { MockInstance } from 'vitest';

import type { migrateLegacyRootConfig } from '../../../../cli/commands/config-io.js';

/**
 * Tests - CLI - Commands - Worker Env Safety - Saved Keys.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_SavedKeys = string[];

/**
 * Tests - CLI - Commands - Worker Env Safety - Folder Mode.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Path = string;

export type Tests_Cli_Commands_WorkerEnvSafety_FolderMode_Returns = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Make Old.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Path = string;

export type Tests_Cli_Commands_WorkerEnvSafety_MakeOld_Returns = void;

export type Tests_Cli_Commands_WorkerEnvSafety_MakeOld_OldTime = Date;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_TempRoot = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ConfigHome = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_WorkDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_OriginalEnv = Map<string, string | undefined>;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Counts A Dangling Symlink In The Migrate Target As Taken.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_RootDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Cases = [string, string][];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_TargetDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CountsADanglingSymlinkInTheMigrateTargetAsTaken_Result = ReturnType<typeof migrateLegacyRootConfig>;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Creates New Worker Folders And The Config Folder Readable Only By Their Owner.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesNewWorkerFoldersAndTheConfigFolderReadableOnlyByTheirOwner_ConfigPath = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Creates The First Run Default Folder Readable Only By Its Owner.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheFirstRunDefaultFolderReadableOnlyByItsOwner_ConfigPath = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Creates The Migrate Target Readable Only By Its Owner.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_CreatesTheMigrateTargetReadableOnlyByItsOwner_RootDir = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Keeps Config Json And Its Env Together When The Migrate Target Already Has Either One.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_RootDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_LegacyEntries = string[];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BetaDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_BothDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TakenCases = [string, string[]][];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_TargetDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_Result = ReturnType<typeof migrateLegacyRootConfig>;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_KeepsConfigJsonAndItsEnvTogetherWhenTheMigrateTargetAlreadyHasEitherOne_ExpectedTaken = string[];

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Names A NODE Key In A Worker Env Even When The Shell Already Has That Value.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_EnvPath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesANODEKeyInAWorkerEnvEvenWhenTheShellAlreadyHasThatValue_StderrSpy = MockInstance<typeof process.stderr.write>;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Names Temp Files After The File They Replace.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_ConfigTemp = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_NamesTempFilesAfterTheFileTheyReplace_EnvTemp = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Reads A Env Value The Same Way Bootstrap Load Env Does.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Case = [string, string | undefined];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Cases = Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Case[];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_ReadsAEnvValueTheSameWayBootstrapLoadEnvDoes_Loaded = string | undefined;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Reminds About A Shared Root Key Only When That Key Is Read And Missing From The Worker Env.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_RootDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerADir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_WorkerBDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_StderrSpy = MockInstance<typeof process.stderr.write>;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_RemindsAboutASharedRootKeyOnlyWhenThatKeyIsReadAndMissingFromTheWorkerEnv_Lines = string[];

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Seeds The First Run Config Through The Atomic Writer.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_DefaultDir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_OutsidePath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SeedsTheFirstRunConfigThroughTheAtomicWriter_ConfigPath = string;

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Skips NODE Keys From A Nova Profile File And Keeps The Shell Value.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_ProfilePath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_StderrSpy = MockInstance<typeof process.stderr.write>;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysFromANovaProfileFileAndKeepsTheShellValue_Lines = string[];

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Skips NODE Keys In A Worker Env And Names Each One On Stderr Without Its Value.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_EnvPath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_StderrSpy = MockInstance<typeof process.stderr.write>;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SkipsNODEKeysInAWorkerEnvAndNamesEachOneOnStderrWithoutItsValue_Lines = string[];

/**
 * Tests - CLI - Commands - Worker Env Safety - Worker Env Safety - Sweeps Stale Temp Files From Interrupted Writes On The Next Config Or Env Write.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_ConfigPath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Dir = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Stale = string[];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_Kept = string[];

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkTarget = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_LinkPath = string;

export type Tests_Cli_Commands_WorkerEnvSafety_WorkerEnvSafety_SweepsStaleTempFilesFromInterruptedWritesOnTheNextConfigOrEnvWrite_OldTime = Date;
