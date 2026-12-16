import type { MockInstance } from 'vitest';

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_TempRoot = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_ConfigHome = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_WorkDir = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousXdgConfigHome = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PreviousAppData = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_InfoSpy = MockInstance | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_WarnSpy = MockInstance | undefined;

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders - Leaves Old Files At The Root When The Migrate Target Has An Env.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootDir = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_RootConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_LeavesOldFilesAtTheRootWhenTheMigrateTargetHasAnEnv_TargetDir = string;

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders - Marks The Current Folder And Offers Go Back In The Picker.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_AlphaConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_BetaConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MarksTheCurrentFolderAndOffersGoBackInThePicker_ConfigDirs = string[];

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders - Migrates Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootDir = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_RootConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_MigratedPath = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_MigratesLegacyRootConfig_ExpectedConfig = string;

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders - Picks And Creates Worker Folder.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_AlphaConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Picked = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_Created = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_PicksAndCreatesWorkerFolder_GammaConfig = string;

/**
 * Tests - CLI - Menu - Worker Folders - Worker Folders - Renames And Deletes Worker Folders.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AlphaDir = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedDir = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_RenamedConfig = string;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterRename = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterCancel = string | undefined;

export type Tests_Cli_Menu_WorkerFolders_WorkerFolders_RenamesAndDeletesWorkerFolders_AfterDelete = string | undefined;
