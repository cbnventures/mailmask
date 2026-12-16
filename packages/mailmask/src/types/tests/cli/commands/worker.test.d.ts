import type { Command } from 'commander';
import type { MockInstance } from 'vitest';

/**
 * Tests - CLI - Commands - Worker - Worker Command.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_TempRoot = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_ConfigHome = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_WorkDir = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_PreviousXdgConfigHome = string | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_PreviousAppData = string | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_StdoutSpy = MockInstance<typeof process.stdout.write> | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_InfoSpy = MockInstance | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_WarnSpy = MockInstance | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_ErrorSpy = MockInstance | undefined;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Attaches Config Options And Resolves Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_Program = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_SubCmd = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_NoShortCmd = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_WorkerConfig = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_AttachesConfigOptionsAndResolvesConfig_ExplicitConfig = string;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Explains Bad Worker Folder Names.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_RenameProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_DeleteProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ExplainsBadWorkerFolderNames_MigrateProg = Command;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Leaves Old Files At The Root When The Migrate Target Has A Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_RootDir = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_TargetDir = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAConfig_MigrateProg = Command;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Manages Worker Lifecycle.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_EmptyListProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_CreateProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_ListProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_StdoutOutput = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_RenameProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_ManagesWorkerLifecycle_DeleteProg = Command;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Migrates Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_RootDir = string;

export type Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_MigrateProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_MigratesLegacyRootConfig_EmptyMigrateProg = Command;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Notes Which Worker Folder Is Used When Several Exist And No Flag Picks One.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_StderrSpy = MockInstance<typeof process.stderr.write>;

export type Tests_Cli_Commands_Worker_WorkerCommand_NotesWhichWorkerFolderIsUsedWhenSeveralExistAndNoFlagPicksOne_AlphaConfig = string;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Refuses Non Interactive Delete.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_CreateProg = Command;

export type Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_OriginalIsTty = boolean | undefined;

export type Tests_Cli_Commands_Worker_WorkerCommand_RefusesNonInteractiveDelete_DeleteProg = Command;

/**
 * Tests - CLI - Commands - Worker - Worker Command - Validates Missing Folder Before Confirm.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Worker_WorkerCommand_ValidatesMissingFolderBeforeConfirm_DeleteProg = Command;
