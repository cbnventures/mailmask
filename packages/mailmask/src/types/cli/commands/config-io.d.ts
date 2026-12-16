import type { Stats } from 'node:fs';

import type { Bootstrap } from '@cbnventures/nova/toolkit';

import type { Lib_Schema_ConfigSchema } from '../../lib/schema.d.ts';

/**
 * CLI - Commands - Config IO.
 *
 * @since 1.1.0
 */
export type Cli_Commands_ConfigIo_PairedConfigEntries = string[];

export type Cli_Commands_ConfigIo_LoadedEnvEntryOriginalValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadedEnvEntryLoadedValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadedEnvEntry = {
  originalValue: Cli_Commands_ConfigIo_LoadedEnvEntryOriginalValue;
  loadedValue: Cli_Commands_ConfigIo_LoadedEnvEntryLoadedValue;
};

export type Cli_Commands_ConfigIo_LoadedEnvEntries = Map<string, Cli_Commands_ConfigIo_LoadedEnvEntry>;

export type Cli_Commands_ConfigIo_WarnedSharedRootKeys = Set<string>;

export type Cli_Commands_ConfigIo_NoticedConfigPaths = Set<string>;

/**
 * CLI - Commands - Config IO - Assert Valid Worker Folder Name.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName = string;

export type Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns = void;

/**
 * CLI - Commands - Config IO - Build Temp File Path.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_BuildTempFilePath_FilePath = string;

export type Cli_Commands_ConfigIo_BuildTempFilePath_Returns = string;

export type Cli_Commands_ConfigIo_BuildTempFilePath_FileName = string;

export type Cli_Commands_ConfigIo_BuildTempFilePath_HiddenName = string;

/**
 * CLI - Commands - Config IO - Create Worker Folder.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_Returns = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_ConfigIo_CreateWorkerFolder_CandidateWorkerName = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_WorkerName = string;

export type Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * CLI - Commands - Config IO - Delete Worker Folder.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName = string;

export type Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns = void;

/**
 * CLI - Commands - Config IO - Discover Config Dirs.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns = string[];

/**
 * CLI - Commands - Config IO - Drop Retired Settings.
 *
 * @since 1.1.0
 */
export type Cli_Commands_ConfigIo_DropRetiredSettings_ConfigPath = string;

export type Cli_Commands_ConfigIo_DropRetiredSettings_Parsed = unknown;

export type Cli_Commands_ConfigIo_DropRetiredSettings_Returns = void;

export type Cli_Commands_ConfigIo_DropRetiredSettings_Settings = unknown;

export type Cli_Commands_ConfigIo_DropRetiredSettings_RetiredKey = string;

export type Cli_Commands_ConfigIo_DropRetiredSettings_RetiredKeys = Cli_Commands_ConfigIo_DropRetiredSettings_RetiredKey[];

/**
 * CLI - Commands - Config IO - Find Active Config Dir.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_FindActiveConfigDir_Returns = string | undefined;

/**
 * CLI - Commands - Config IO - Get Created Worker Folder Message.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName = string;

export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns = string;

/**
 * CLI - Commands - Config IO - Get Delete Worker Folder Prompt.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse = boolean;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns = string;

export type Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = string;

/**
 * CLI - Commands - Config IO - Get Deploy Hint.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetDeployHint_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetDeployHint_Returns = string;

export type Cli_Commands_ConfigIo_GetDeployHint_FolderName = string | undefined;

/**
 * CLI - Commands - Config IO - Get Loaded Env File Path.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetLoadedEnvFilePath_ConfigDir = string;

export type Cli_Commands_ConfigIo_GetLoadedEnvFilePath_Returns = string;

export type Cli_Commands_ConfigIo_GetLoadedEnvFilePath_FileName = string;

/**
 * CLI - Commands - Config IO - Get Migrate Skipped Message.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTargetPath = string;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultSkipped = string[];

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTakenEntries = string[];

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result = {
  targetPath: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTargetPath;
  skipped: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultSkipped;
  takenEntries: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_ResultTakenEntries;
};

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns = string;

export type Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = string;

/**
 * CLI - Commands - Config IO - Get Worker Folder Name.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_Returns = string | undefined;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir = string;

export type Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName = string;

/**
 * CLI - Commands - Config IO - Has Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns = boolean;

export type Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = string;

/**
 * CLI - Commands - Config IO - Is Env Value Tail.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_IsEnvValueTail_Tail = string;

export type Cli_Commands_ConfigIo_IsEnvValueTail_Returns = boolean;

export type Cli_Commands_ConfigIo_IsEnvValueTail_TrimmedTail = string;

/**
 * CLI - Commands - Config IO - List Worker Folders.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ListWorkerFolders_Returns = string[];

/**
 * CLI - Commands - Config IO - Load Config.
 *
 * @since 0.0.1
 */
export type Cli_Commands_ConfigIo_LoadConfig_ConfigPath = string;

export type Cli_Commands_ConfigIo_LoadConfig_Returns = unknown;

export type Cli_Commands_ConfigIo_LoadConfig_ConfigRaw = string;

export type Cli_Commands_ConfigIo_LoadConfig_Parsed = unknown;

/**
 * CLI - Commands - Config IO - Load Env For Config.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_Returns = void;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryOriginalValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryLoadedValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry = {
  originalValue: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryOriginalValue;
  loadedValue: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntryLoadedValue;
};

export type Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = Record<string, string | undefined>;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_FileNodeKeys = string[];

export type Cli_Commands_ConfigIo_LoadEnvForConfig_NodeKeys = string[];

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = string;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = string | undefined;

export type Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys = string[];

/**
 * CLI - Commands - Config IO - Make Private Config Root.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns = void;

/**
 * CLI - Commands - Config IO - Make Private Dir.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_MakePrivateDir_DirPath = string;

export type Cli_Commands_ConfigIo_MakePrivateDir_Returns = void;

export type Cli_Commands_ConfigIo_MakePrivateDir_PrivateMode = number;

export type Cli_Commands_ConfigIo_MakePrivateDir_FirstCreated = string | undefined;

export type Cli_Commands_ConfigIo_MakePrivateDir_Stop = string;

export type Cli_Commands_ConfigIo_MakePrivateDir_Current = string;

/**
 * CLI - Commands - Config IO - Migrate Legacy Root Config.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns_TakenEntries = string[];

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns = ReturnType<typeof Bootstrap.migrateRootConfigToSubdir> & {
  takenEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns_TakenEntries;
};

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = string;

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = string[];

export type Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries = boolean;

/**
 * CLI - Commands - Config IO - Normalize Config.
 *
 * @since 0.0.1
 */
export type Cli_Commands_ConfigIo_NormalizeConfig_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_ConfigIo_NormalizeConfig_Returns = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_ConfigIo_NormalizeConfig_SortedDestinations = Lib_Schema_ConfigSchema['destinations'];

export type Cli_Commands_ConfigIo_NormalizeConfig_SortedAliases = Lib_Schema_ConfigSchema['aliases'];

export type Cli_Commands_ConfigIo_NormalizeConfig_PhoneProviders = Lib_Schema_ConfigSchema['phone_providers'];

export type Cli_Commands_ConfigIo_NormalizeConfig_PhoneAliases = Lib_Schema_ConfigSchema['phone_aliases'];

/**
 * CLI - Commands - Config IO - Parse Env Value.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ParseEnvValue_RawValue = string;

export type Cli_Commands_ConfigIo_ParseEnvValue_Returns = string | undefined;

export type Cli_Commands_ConfigIo_ParseEnvValue_TrimmedValue = string;

export type Cli_Commands_ConfigIo_ParseEnvValue_SingleQuoteEnd = number;

export type Cli_Commands_ConfigIo_ParseEnvValue_Result = string;

export type Cli_Commands_ConfigIo_ParseEnvValue_Escaped = boolean;

export type Cli_Commands_ConfigIo_ParseEnvValue_Position = number;

/**
 * CLI - Commands - Config IO - Path Entry Exists.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_PathEntryExists_EntryPath = string;

export type Cli_Commands_ConfigIo_PathEntryExists_Returns = boolean;

/**
 * CLI - Commands - Config IO - Read Env File Entries.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ReadEnvFileEntries_EnvFilePath = string;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_Returns = Map<string, string>;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_Entries = Map<string, string>;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_TrimmedLine = string;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_Match = RegExpMatchArray | null;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_Key = string;

export type Cli_Commands_ConfigIo_ReadEnvFileEntries_Value = string | undefined;

/**
 * CLI - Commands - Config IO - Read Env File Value.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ReadEnvFileValue_EnvFilePath = string;

export type Cli_Commands_ConfigIo_ReadEnvFileValue_Key = string;

export type Cli_Commands_ConfigIo_ReadEnvFileValue_Returns = string | undefined;

export type Cli_Commands_ConfigIo_ReadEnvFileValue_Value = string | undefined;

/**
 * CLI - Commands - Config IO - Read Env Value.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ReadEnvValue_Key = string;

export type Cli_Commands_ConfigIo_ReadEnvValue_ConfigDir = string;

export type Cli_Commands_ConfigIo_ReadEnvValue_Returns = string | undefined;

export type Cli_Commands_ConfigIo_ReadEnvValue_EnvFilePath = string;

export type Cli_Commands_ConfigIo_ReadEnvValue_FileValue = string | undefined;

export type Cli_Commands_ConfigIo_ReadEnvValue_ShellValue = string | undefined;

/**
 * CLI - Commands - Config IO - Rename Worker Folder.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_RenameWorkerFolder_OldName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_NewName = string;

export type Cli_Commands_ConfigIo_RenameWorkerFolder_Returns = string;

/**
 * CLI - Commands - Config IO - Resolve Active Config Path.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = string | undefined;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = string;

export type Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = string;

/**
 * CLI - Commands - Config IO - Save Config.
 *
 * @since 0.0.1
 */
export type Cli_Commands_ConfigIo_SaveConfig_ConfigPath = string;

export type Cli_Commands_ConfigIo_SaveConfig_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_ConfigIo_SaveConfig_Returns = void;

/**
 * CLI - Commands - Config IO - Sweep Stale Temp Files.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_SweepStaleTempFiles_DirPath = string;

export type Cli_Commands_ConfigIo_SweepStaleTempFiles_Returns = void;

export type Cli_Commands_ConfigIo_SweepStaleTempFiles_Names = string[];

export type Cli_Commands_ConfigIo_SweepStaleTempFiles_Cutoff = number;

export type Cli_Commands_ConfigIo_SweepStaleTempFiles_TempPath = string;

export type Cli_Commands_ConfigIo_SweepStaleTempFiles_TempStats = Stats;

/**
 * CLI - Commands - Config IO - Warn About Shared Root Key.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_WarnAboutSharedRootKey_EnvFilePath = string;

export type Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Key = string;

export type Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Returns = void;

export type Cli_Commands_ConfigIo_WarnAboutSharedRootKey_SharedEnvPath = string;

export type Cli_Commands_ConfigIo_WarnAboutSharedRootKey_WarningKey = string;

/**
 * CLI - Commands - Config IO - Write File Atomically.
 *
 * @since 1.3.0
 */
export type Cli_Commands_ConfigIo_WriteFileAtomically_FilePath = string;

export type Cli_Commands_ConfigIo_WriteFileAtomically_Content = string;

export type Cli_Commands_ConfigIo_WriteFileAtomically_Returns = void;

export type Cli_Commands_ConfigIo_WriteFileAtomically_ResolvedPath = string;

export type Cli_Commands_ConfigIo_WriteFileAtomically_TemporaryPath = string;
