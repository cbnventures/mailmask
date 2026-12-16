import type { Bootstrap } from '@cbnventures/nova/toolkit';
import type { MockInstance } from 'vitest';

import type { Lib_Schema_ConfigSchema } from '../../../lib/schema.d.ts';

/**
 * Tests - CLI - Commands - Config IO - Config Io.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_TempRoot = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ConfigHome = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WorkDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousXdgConfigHome = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_PreviousAppData = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CwdSpy = MockInstance<() => string> | undefined;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Adds The Worker Folder To Deploy Hints And Names Created Folders One Way.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_HintConfigPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_AddsTheWorkerFolderToDeployHintsAndNamesCreatedFoldersOneWay_LooseConfigPath = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Creates Lists Renames And Deletes Folders.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_FirstParsed = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_SecondParsed = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Listed = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_Discovered = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_CreatesListsRenamesAndDeletesFolders_RenamedDir = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Explains Bad Worker Folder Names With The Shared Rule.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsBadWorkerFolderNamesWithTheSharedRule_InvalidName = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Explains Why Migrate Left Every Old File At The Root.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_AlphaDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ExplainsWhyMigrateLeftEveryOldFileAtTheRoot_BetaDir = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Keeps Track Of Keys Loaded Before An Env File Fails.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerADir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_WorkerBDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_PreviousToken = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnv = typeof Bootstrap.loadEnv;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_KeepsTrackOfKeysLoadedBeforeAnEnvFileFails_LoadEnvSpy = MockInstance<typeof Bootstrap.loadEnv>;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Leaves Runtime Changed Env Values Alone When Switching Workers.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerADir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_WorkerBDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousToken = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LeavesRuntimeChangedEnvValuesAloneWhenSwitchingWorkers_PreviousOnlyA = string | undefined;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Loads Only The Env Next To The Active Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_WorkerDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_PreviousToken = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnv = typeof Bootstrap.loadEnv;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_LoadsOnlyTheEnvNextToTheActiveConfig_LoadEnvSpy = MockInstance<typeof Bootstrap.loadEnv>;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Migrates Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_Moved = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_Skipped = string[];

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_TargetPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result = {
  moved: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_Moved;
  skipped: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_Skipped;
  targetPath: Tests_Cli_Commands_ConfigIo_ConfigIo_MigratesLegacyRootConfig_Result_TargetPath;
};

/**
 * Tests - CLI - Commands - Config IO - Config Io - Resets Previously Loaded Env Keys When Switching Workers.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerADir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerBDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_WorkerCDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousToken = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousOnlyA = string | undefined;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResetsPreviouslyLoadedEnvKeysWhenSwitchingWorkers_PreviousShellVar = string | undefined;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Resolves Explicit And Worker Paths.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExplicitPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_ExpectedWorkerDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_ResolvesExplicitAndWorkerPaths_WorkerPath = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Seeds Default Worker Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_StderrSpy = MockInstance<typeof process.stderr.write>;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ConfigPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_ExpectedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_SeedsDefaultWorkerConfig_Parsed = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Commands - Config IO - Config Io - Uses The Env Next To An Explicit Config Path.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_ExplicitDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheEnvNextToAnExplicitConfigPath_PreviousToken = string | undefined;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Uses The Root Env For A Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_RootDir = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_UsesTheRootEnvForALegacyRootConfig_PreviousToken = string | undefined;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Warns About Secrets In The Delete Prompt.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_IdlePrompt = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WarnsAboutSecretsInTheDeletePrompt_ActivePrompt = string;

/**
 * Tests - CLI - Commands - Config IO - Config Io - Writes Config Json Readable Only By Its Owner.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_SeededPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_CreatedPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingPath = string;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_ExistingInode = number;

export type Tests_Cli_Commands_ConfigIo_ConfigIo_WritesConfigJsonReadableOnlyByItsOwner_FileMode = number;
