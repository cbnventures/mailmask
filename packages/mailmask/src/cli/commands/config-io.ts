import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';

import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
  workerFolderNameRule,
} from '../../lib/item.js';
import { getConfigSamplePath } from '../../lib/package-runtime.js';
import {
  LIB_REGEX_ENV_KEY_LINE,
  LIB_REGEX_ENV_TEMP_FILE,
  LIB_REGEX_LINE_BREAK,
  LIB_REGEX_NODE_ENV_KEY,
  LIB_REGEX_WORKER_NAME,
} from '../../lib/regex.js';
import { configSchema } from '../../lib/schema.js';

import type {
  Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName,
  Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns,
  Cli_Commands_ConfigIo_BuildTempFilePath_FileName,
  Cli_Commands_ConfigIo_BuildTempFilePath_FilePath,
  Cli_Commands_ConfigIo_BuildTempFilePath_HiddenName,
  Cli_Commands_ConfigIo_BuildTempFilePath_Returns,
  Cli_Commands_ConfigIo_CreateWorkerFolder_CandidateWorkerName,
  Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir,
  Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_CreateWorkerFolder_Returns,
  Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig,
  Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath,
  Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig,
  Cli_Commands_ConfigIo_CreateWorkerFolder_WorkerName,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName,
  Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns,
  Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns,
  Cli_Commands_ConfigIo_DropRetiredSettings_ConfigPath,
  Cli_Commands_ConfigIo_DropRetiredSettings_Parsed,
  Cli_Commands_ConfigIo_DropRetiredSettings_RetiredKeys,
  Cli_Commands_ConfigIo_DropRetiredSettings_Returns,
  Cli_Commands_ConfigIo_DropRetiredSettings_Settings,
  Cli_Commands_ConfigIo_FindActiveConfigDir_Returns,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName,
  Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote,
  Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns,
  Cli_Commands_ConfigIo_GetDeployHint_ConfigPath,
  Cli_Commands_ConfigIo_GetDeployHint_FolderName,
  Cli_Commands_ConfigIo_GetDeployHint_Returns,
  Cli_Commands_ConfigIo_GetLoadedEnvFilePath_ConfigDir,
  Cli_Commands_ConfigIo_GetLoadedEnvFilePath_FileName,
  Cli_Commands_ConfigIo_GetLoadedEnvFilePath_Returns,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result,
  Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns,
  Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath,
  Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot,
  Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir,
  Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName,
  Cli_Commands_ConfigIo_GetWorkerFolderName_Returns,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir,
  Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_IsEnvValueTail_Returns,
  Cli_Commands_ConfigIo_IsEnvValueTail_Tail,
  Cli_Commands_ConfigIo_IsEnvValueTail_TrimmedTail,
  Cli_Commands_ConfigIo_ListWorkerFolders_Returns,
  Cli_Commands_ConfigIo_LoadConfig_ConfigPath,
  Cli_Commands_ConfigIo_LoadConfig_Parsed,
  Cli_Commands_ConfigIo_LoadConfig_Returns,
  Cli_Commands_ConfigIo_LoadedEnvEntries,
  Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv,
  Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey,
  Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue,
  Cli_Commands_ConfigIo_LoadEnvForConfig_FileNodeKeys,
  Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry,
  Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey,
  Cli_Commands_ConfigIo_LoadEnvForConfig_NodeKeys,
  Cli_Commands_ConfigIo_LoadEnvForConfig_Returns,
  Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys,
  Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns,
  Cli_Commands_ConfigIo_MakePrivateDir_Current,
  Cli_Commands_ConfigIo_MakePrivateDir_DirPath,
  Cli_Commands_ConfigIo_MakePrivateDir_FirstCreated,
  Cli_Commands_ConfigIo_MakePrivateDir_PrivateMode,
  Cli_Commands_ConfigIo_MakePrivateDir_Returns,
  Cli_Commands_ConfigIo_MakePrivateDir_Stop,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder,
  Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath,
  Cli_Commands_ConfigIo_NormalizeConfig_Config,
  Cli_Commands_ConfigIo_NormalizeConfig_PhoneAliases,
  Cli_Commands_ConfigIo_NormalizeConfig_PhoneProviders,
  Cli_Commands_ConfigIo_NormalizeConfig_Returns,
  Cli_Commands_ConfigIo_NormalizeConfig_SortedAliases,
  Cli_Commands_ConfigIo_NormalizeConfig_SortedDestinations,
  Cli_Commands_ConfigIo_NoticedConfigPaths,
  Cli_Commands_ConfigIo_PairedConfigEntries,
  Cli_Commands_ConfigIo_ParseEnvValue_Escaped,
  Cli_Commands_ConfigIo_ParseEnvValue_Position,
  Cli_Commands_ConfigIo_ParseEnvValue_RawValue,
  Cli_Commands_ConfigIo_ParseEnvValue_Result,
  Cli_Commands_ConfigIo_ParseEnvValue_Returns,
  Cli_Commands_ConfigIo_ParseEnvValue_SingleQuoteEnd,
  Cli_Commands_ConfigIo_ParseEnvValue_TrimmedValue,
  Cli_Commands_ConfigIo_PathEntryExists_EntryPath,
  Cli_Commands_ConfigIo_PathEntryExists_Returns,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_Entries,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_EnvFilePath,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_Key,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_Match,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_Returns,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_TrimmedLine,
  Cli_Commands_ConfigIo_ReadEnvFileEntries_Value,
  Cli_Commands_ConfigIo_ReadEnvFileValue_EnvFilePath,
  Cli_Commands_ConfigIo_ReadEnvFileValue_Key,
  Cli_Commands_ConfigIo_ReadEnvFileValue_Returns,
  Cli_Commands_ConfigIo_ReadEnvFileValue_Value,
  Cli_Commands_ConfigIo_ReadEnvValue_ConfigDir,
  Cli_Commands_ConfigIo_ReadEnvValue_EnvFilePath,
  Cli_Commands_ConfigIo_ReadEnvValue_FileValue,
  Cli_Commands_ConfigIo_ReadEnvValue_Key,
  Cli_Commands_ConfigIo_ReadEnvValue_Returns,
  Cli_Commands_ConfigIo_ReadEnvValue_ShellValue,
  Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  Cli_Commands_ConfigIo_RenameWorkerFolder_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath,
  Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
  Cli_Commands_ConfigIo_SaveConfig_Config,
  Cli_Commands_ConfigIo_SaveConfig_ConfigPath,
  Cli_Commands_ConfigIo_SaveConfig_Returns,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_Cutoff,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_DirPath,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_Names,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_Returns,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_TempPath,
  Cli_Commands_ConfigIo_SweepStaleTempFiles_TempStats,
  Cli_Commands_ConfigIo_WarnAboutSharedRootKey_EnvFilePath,
  Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Key,
  Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Returns,
  Cli_Commands_ConfigIo_WarnAboutSharedRootKey_SharedEnvPath,
  Cli_Commands_ConfigIo_WarnAboutSharedRootKey_WarningKey,
  Cli_Commands_ConfigIo_WarnedSharedRootKeys,
  Cli_Commands_ConfigIo_WriteFileAtomically_Content,
  Cli_Commands_ConfigIo_WriteFileAtomically_FilePath,
  Cli_Commands_ConfigIo_WriteFileAtomically_ResolvedPath,
  Cli_Commands_ConfigIo_WriteFileAtomically_Returns,
  Cli_Commands_ConfigIo_WriteFileAtomically_TemporaryPath,
} from '../../types/cli/commands/config-io.d.ts';

/**
 * CLI - Commands - Config IO - Discover Config Dirs.
 *
 * Searches the working directory, project root, XDG root config directory,
 * and named XDG worker subdirectories for existing config.json files.
 *
 * @returns {Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns}
 *
 * @since 1.3.0
 */
function discoverConfigDirs(): Cli_Commands_ConfigIo_DiscoverConfigDirs_Returns {
  makePrivateConfigRoot();

  return Bootstrap.resolveFileDirs(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);
}

/**
 * CLI - Commands - Config IO - List Worker Folders.
 *
 * Returns sorted absolute paths to named worker folders under the user's XDG
 * config directory that contain a config.json file.
 *
 * @returns {Cli_Commands_ConfigIo_ListWorkerFolders_Returns}
 *
 * @since 1.3.0
 */
function listWorkerFolders(): Cli_Commands_ConfigIo_ListWorkerFolders_Returns {
  return Bootstrap.listConfigSubdirs(APP_NAME, CONFIG_FILE_NAME);
}

/**
 * CLI - Commands - Config IO - Assert Valid Worker Folder Name.
 *
 * Throws the shared plain-words name rule before any worker folder command touches
 * the disk, so a bad name never surfaces as a lower-level path error.
 *
 * @param {Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns}
 *
 * @since 1.3.0
 */
function assertValidWorkerFolderName(folderName: Cli_Commands_ConfigIo_AssertValidWorkerFolderName_FolderName): Cli_Commands_ConfigIo_AssertValidWorkerFolderName_Returns {
  if (Bootstrap.isValidConfigSubdirName(folderName) === false) {
    throw new Error(`Invalid worker folder name "${folderName}". ${workerFolderNameRule}`);
  }

  return;
}

/**
 * CLI - Commands - Config IO - Create Worker Folder.
 *
 * Validates a worker folder slug via Nova Bootstrap, creates the named XDG
 * subdirectory, and seeds config.json from config.sample.json with a valid worker_name.
 *
 * @param {Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_CreateWorkerFolder_Returns}
 *
 * @since 1.3.0
 */
function createWorkerFolder(folderName: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderName): Cli_Commands_ConfigIo_CreateWorkerFolder_Returns {
  assertValidWorkerFolderName(folderName);

  const folderDir: Cli_Commands_ConfigIo_CreateWorkerFolder_FolderDir = Bootstrap.getConfigSubdirPath(APP_NAME, folderName);
  const configPath: Cli_Commands_ConfigIo_CreateWorkerFolder_ConfigPath = join(folderDir, CONFIG_FILE_NAME);

  if (existsSync(configPath) === true) {
    throw new Error(`Worker folder "${folderName}" already has a "config.json" at "${configPath}".`);
  }

  const samplePath: Cli_Commands_ConfigIo_CreateWorkerFolder_SamplePath = getConfigSamplePath();
  const sampleConfig: Cli_Commands_ConfigIo_CreateWorkerFolder_SampleConfig = configSchema.parse(loadConfig(samplePath));
  let candidateWorkerName: Cli_Commands_ConfigIo_CreateWorkerFolder_CandidateWorkerName = folderName.replaceAll('_', '-');

  while (candidateWorkerName.endsWith('-') === true) {
    candidateWorkerName = candidateWorkerName.slice(0, -1);
  }

  const workerName: Cli_Commands_ConfigIo_CreateWorkerFolder_WorkerName = (LIB_REGEX_WORKER_NAME.test(candidateWorkerName) === true) ? candidateWorkerName : sampleConfig['settings']['worker_name'];
  const starterConfig: Cli_Commands_ConfigIo_CreateWorkerFolder_StarterConfig = {
    ...sampleConfig,
    settings: {
      ...sampleConfig['settings'],
      worker_name: workerName,
    },
  };

  makePrivateDir(folderDir);

  saveConfig(configPath, starterConfig);

  return configPath;
}

/**
 * CLI - Commands - Config IO - Has Legacy Root Config.
 *
 * Checks whether any legacy un-namespaced root configuration entry exists
 * directly inside the app's XDG config root without creating directories.
 *
 * @returns {Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns}
 *
 * @since 1.3.0
 */
function hasLegacyRootConfig(): Cli_Commands_ConfigIo_HasLegacyRootConfig_Returns {
  let configDir: Cli_Commands_ConfigIo_HasLegacyRootConfig_ConfigDir = '';

  try {
    configDir = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));
  } catch {
    return false;
  }

  if (existsSync(configDir) === false) {
    return false;
  }

  return legacyRootConfigEntries.some((entry) => existsSync(join(configDir, entry)) === true);
}

/**
 * CLI - Commands - Config IO - Paired Config Entries.
 *
 * config.json and the .env holding its secrets, which always move together, so a
 * migration never leaves a config without its .env or the other way round.
 *
 * @since 1.3.0
 */
const pairedConfigEntries: Cli_Commands_ConfigIo_PairedConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
];

/**
 * CLI - Commands - Config IO - Path Entry Exists.
 *
 * Whether anything sits at the path, a dangling symlink included. existsSync follows
 * links, so it calls a link to a missing file free.
 *
 * @param {Cli_Commands_ConfigIo_PathEntryExists_EntryPath} entryPath - Entry path.
 *
 * @returns {Cli_Commands_ConfigIo_PathEntryExists_Returns}
 *
 * @since 1.3.0
 */
function pathEntryExists(entryPath: Cli_Commands_ConfigIo_PathEntryExists_EntryPath): Cli_Commands_ConfigIo_PathEntryExists_Returns {
  try {
    lstatSync(entryPath);

    return true;
  } catch {
    return false;
  }
}

/**
 * CLI - Commands - Config IO - Migrate Legacy Root Config.
 *
 * Moves legacy root config files into a named worker folder. When the folder
 * already has a config.json or .env, every old file stays at the root, so a
 * config.json never ends up apart from its .env or the files built from it.
 *
 * @param {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder} [targetFolder] - Target folder.
 *
 * @returns {Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns}
 *
 * @since 1.3.0
 */
function migrateLegacyRootConfig(targetFolder: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetFolder = DEFAULT_WORKER_FOLDER): Cli_Commands_ConfigIo_MigrateLegacyRootConfig_Returns {
  assertValidWorkerFolderName(targetFolder);

  const targetPath: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TargetPath = Bootstrap.getConfigSubdirPath(APP_NAME, targetFolder);
  const rootDir: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_RootDir = dirname(targetPath);
  const takenEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_TakenEntries = pairedConfigEntries.filter((entry) => pathEntryExists(join(targetPath, entry)) === true);

  if (takenEntries.length === 0) {
    const hasRootEntries: Cli_Commands_ConfigIo_MigrateLegacyRootConfig_HasRootEntries = legacyRootConfigEntries.some((entry) => existsSync(join(rootDir, entry)) === true);

    // Created before the move, so the .env never sits in a folder others can read.
    if (hasRootEntries === true) {
      makePrivateDir(targetPath);
    }

    return {
      ...Bootstrap.migrateRootConfigToSubdir(APP_NAME, targetFolder, [...legacyRootConfigEntries]),
      takenEntries,
    };
  }

  return {
    targetPath,
    moved: [],
    skipped: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === true),
    missing: legacyRootConfigEntries.filter((entry) => existsSync(join(rootDir, entry)) === false),
    takenEntries,
  };
}

/**
 * CLI - Commands - Config IO - Get Migrate Skipped Message.
 *
 * The warning after a migration that skipped files. When the target already had a
 * config.json or .env, it names the files left at the root and why.
 *
 * @param {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result} result - Result.
 *
 * @returns {Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns}
 *
 * @since 1.3.0
 */
function getMigrateSkippedMessage(result: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Result): Cli_Commands_ConfigIo_GetMigrateSkippedMessage_Returns {
  if (result['takenEntries'].length === 0) {
    return `Skipped existing entries in "${result['targetPath']}": ${result['skipped'].join(', ')}.`;
  }

  const leftNames: Cli_Commands_ConfigIo_GetMigrateSkippedMessage_LeftNames = (result['skipped'].length > 1) ? `${result['skipped'].slice(0, -1).join(', ')} and ${result['skipped'][result['skipped'].length - 1] ?? ''}` : (result['skipped'][0] ?? '');

  return `Left ${leftNames} in "${dirname(result['targetPath'])}" because "${result['targetPath']}" already has a ${result['takenEntries'].join(' and a ')}.`;
}

/**
 * CLI - Commands - Config IO - Rename Worker Folder.
 *
 * Validates both slugs and atomically renames an existing named XDG worker
 * folder without overwriting existing destinations or following symlinks.
 *
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_OldName} oldName - Old name.
 * @param {Cli_Commands_ConfigIo_RenameWorkerFolder_NewName} newName - New name.
 *
 * @returns {Cli_Commands_ConfigIo_RenameWorkerFolder_Returns}
 *
 * @since 1.3.0
 */
function renameWorkerFolder(
  oldName: Cli_Commands_ConfigIo_RenameWorkerFolder_OldName,
  newName: Cli_Commands_ConfigIo_RenameWorkerFolder_NewName,
): Cli_Commands_ConfigIo_RenameWorkerFolder_Returns {
  assertValidWorkerFolderName(oldName);
  assertValidWorkerFolderName(newName);

  return Bootstrap.renameConfigSubdir(APP_NAME, oldName, newName);
}

/**
 * CLI - Commands - Config IO - Delete Worker Folder.
 *
 * Validates the folder slug and deletes an existing named XDG worker folder
 * and its nested files cleanly without following external symlinks.
 *
 * @param {Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName} folderName - Folder name.
 *
 * @returns {Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns}
 *
 * @since 1.3.0
 */
function deleteWorkerFolder(folderName: Cli_Commands_ConfigIo_DeleteWorkerFolder_FolderName): Cli_Commands_ConfigIo_DeleteWorkerFolder_Returns {
  assertValidWorkerFolderName(folderName);

  Bootstrap.deleteConfigSubdir(APP_NAME, folderName);

  return;
}

/**
 * CLI - Commands - Config IO - Get Delete Worker Folder Prompt.
 *
 * Builds the delete confirmation, which says the folder's .env secrets go too
 * and that the deployed Worker stays.
 *
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName} folderName - Folder name.
 * @param {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse}      inUse      - In use.
 *
 * @returns {Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns}
 *
 * @since 1.3.0
 */
function getDeleteWorkerFolderPrompt(
  folderName: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_FolderName,
  inUse: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUse,
): Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_Returns {
  const inUseNote: Cli_Commands_ConfigIo_GetDeleteWorkerFolderPrompt_InUseNote = (inUse === true) ? ' (currently in use)' : '';

  return [
    `Delete worker folder "${folderName}"${inUseNote}?`,
    'Its .env file goes too, with the Cloudflare API token and any other secrets in it.',
    'The deployed Worker stays on Cloudflare.',
  ].join(' ');
}

/**
 * CLI - Commands - Config IO - Loaded Env Entries.
 *
 * Tracks environment keys populated from worker .env files alongside their
 * prior values so switching worker folders restores the shell environment.
 *
 * @since 1.3.0
 */
const loadedEnvEntries: Cli_Commands_ConfigIo_LoadedEnvEntries = new Map();

/**
 * CLI - Commands - Config IO - Is Env Value Tail.
 *
 * Whether the text after a closing quote is empty or a comment, matching Nova's
 * Bootstrap.loadEnv, so a quoted value followed by stray text is rejected.
 *
 * @param {Cli_Commands_ConfigIo_IsEnvValueTail_Tail} tail - Tail.
 *
 * @returns {Cli_Commands_ConfigIo_IsEnvValueTail_Returns}
 *
 * @since 1.3.0
 */
function isEnvValueTail(tail: Cli_Commands_ConfigIo_IsEnvValueTail_Tail): Cli_Commands_ConfigIo_IsEnvValueTail_Returns {
  const trimmedTail: Cli_Commands_ConfigIo_IsEnvValueTail_TrimmedTail = tail.trim();

  return trimmedTail === '' || trimmedTail.startsWith('#') === true;
}

/**
 * CLI - Commands - Config IO - Parse Env Value.
 *
 * Unquotes a raw .env value like Nova's Bootstrap.loadEnv: "..." unescapes \\ and \",
 * '...' is literal, and an unquoted value keeps its "#" text. An unterminated or
 * trailing-text quoted value gives undefined.
 *
 * @param {Cli_Commands_ConfigIo_ParseEnvValue_RawValue} rawValue - Raw value.
 *
 * @returns {Cli_Commands_ConfigIo_ParseEnvValue_Returns}
 *
 * @since 1.3.0
 */
function parseEnvValue(rawValue: Cli_Commands_ConfigIo_ParseEnvValue_RawValue): Cli_Commands_ConfigIo_ParseEnvValue_Returns {
  const trimmedValue: Cli_Commands_ConfigIo_ParseEnvValue_TrimmedValue = rawValue.trim();

  if (trimmedValue.startsWith('\'') === true) {
    const singleQuoteEnd: Cli_Commands_ConfigIo_ParseEnvValue_SingleQuoteEnd = trimmedValue.indexOf('\'', 1);

    if (singleQuoteEnd < 0 || isEnvValueTail(trimmedValue.slice(singleQuoteEnd + 1)) === false) {
      return undefined;
    }

    return trimmedValue.slice(1, singleQuoteEnd);
  }

  if (trimmedValue.startsWith('"') === false) {
    return trimmedValue;
  }

  let result: Cli_Commands_ConfigIo_ParseEnvValue_Result = '';
  let escaped: Cli_Commands_ConfigIo_ParseEnvValue_Escaped = false;
  let position: Cli_Commands_ConfigIo_ParseEnvValue_Position = 1;

  for (const character of trimmedValue.slice(1)) {
    // Advance by UTF-16 code units so a surrogate pair keeps "slice" aligned.
    position += character.length;

    if (escaped === true) {
      // Only an escaped backslash or double quote is unescaped; any other pair stays literal.
      result += (character === '\\' || character === '"') ? character : `\\${character}`;

      escaped = false;

      continue;
    }

    if (character === '\\') {
      escaped = true;

      continue;
    }

    if (character === '"') {
      return (isEnvValueTail(trimmedValue.slice(position)) === true) ? result : undefined;
    }

    result += character;
  }

  return undefined;
}

/**
 * CLI - Commands - Config IO - Read Env File Entries.
 *
 * Every key and value in one .env file, following Nova's Bootstrap.loadEnv: blank,
 * "#" and "export KEY=value" lines are skipped, a malformed value is skipped, and the
 * first valid line for a key wins. A missing file gives an empty map.
 *
 * @param {Cli_Commands_ConfigIo_ReadEnvFileEntries_EnvFilePath} envFilePath - Env file path.
 *
 * @returns {Cli_Commands_ConfigIo_ReadEnvFileEntries_Returns}
 *
 * @since 1.3.0
 */
function readEnvFileEntries(envFilePath: Cli_Commands_ConfigIo_ReadEnvFileEntries_EnvFilePath): Cli_Commands_ConfigIo_ReadEnvFileEntries_Returns {
  const entries: Cli_Commands_ConfigIo_ReadEnvFileEntries_Entries = new Map();

  if (existsSync(envFilePath) === false) {
    return entries;
  }

  for (const line of readFileSync(envFilePath, 'utf-8').split(LIB_REGEX_LINE_BREAK)) {
    const trimmedLine: Cli_Commands_ConfigIo_ReadEnvFileEntries_TrimmedLine = line.trim();

    if (trimmedLine === '' || trimmedLine.startsWith('#') === true) {
      continue;
    }

    const match: Cli_Commands_ConfigIo_ReadEnvFileEntries_Match = trimmedLine.match(LIB_REGEX_ENV_KEY_LINE);

    if (match === null) {
      continue;
    }

    const key: Cli_Commands_ConfigIo_ReadEnvFileEntries_Key = match[1] ?? '';
    const value: Cli_Commands_ConfigIo_ReadEnvFileEntries_Value = parseEnvValue(match[2] ?? '');

    if (value === undefined || entries.has(key) === true) {
      continue;
    }

    entries.set(key, value);
  }

  return entries;
}

/**
 * CLI - Commands - Config IO - Read Env File Value.
 *
 * Reads one non-empty value from a single .env file, parsed the way Nova's
 * Bootstrap.loadEnv reads it, or undefined when the file or the key is missing.
 *
 * @param {Cli_Commands_ConfigIo_ReadEnvFileValue_EnvFilePath} envFilePath - Env file path.
 * @param {Cli_Commands_ConfigIo_ReadEnvFileValue_Key}         key         - Key.
 *
 * @returns {Cli_Commands_ConfigIo_ReadEnvFileValue_Returns}
 *
 * @since 1.3.0
 */
function readEnvFileValue(
  envFilePath: Cli_Commands_ConfigIo_ReadEnvFileValue_EnvFilePath,
  key: Cli_Commands_ConfigIo_ReadEnvFileValue_Key,
): Cli_Commands_ConfigIo_ReadEnvFileValue_Returns {
  const value: Cli_Commands_ConfigIo_ReadEnvFileValue_Value = readEnvFileEntries(envFilePath).get(key);

  return (value !== undefined && value !== '') ? value : undefined;
}

/**
 * CLI - Commands - Config IO - Warned Shared Root Keys.
 *
 * Keys already reported by warnAboutSharedRootKey in this process, so a command
 * that reads the same key several times warns once.
 *
 * @since 1.3.0
 */
const warnedSharedRootKeys: Cli_Commands_ConfigIo_WarnedSharedRootKeys = new Set();

/**
 * CLI - Commands - Config IO - Warn About Shared Root Key.
 *
 * Writes one line to stderr when a key missing from the active .env is still in the
 * shared root .env, which is no longer read for a worker, so the user can move it.
 * Only the key and paths are printed, never the value.
 *
 * @param {Cli_Commands_ConfigIo_WarnAboutSharedRootKey_EnvFilePath} envFilePath - Env file path.
 * @param {Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Key}         key         - Key.
 *
 * @returns {Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Returns}
 *
 * @since 1.3.0
 */
function warnAboutSharedRootKey(
  envFilePath: Cli_Commands_ConfigIo_WarnAboutSharedRootKey_EnvFilePath,
  key: Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Key,
): Cli_Commands_ConfigIo_WarnAboutSharedRootKey_Returns {
  let sharedEnvPath: Cli_Commands_ConfigIo_WarnAboutSharedRootKey_SharedEnvPath = '';

  try {
    sharedEnvPath = join(dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER)), '.env');
  } catch {
    return;
  }

  const warningKey: Cli_Commands_ConfigIo_WarnAboutSharedRootKey_WarningKey = `${envFilePath}\0${key}`;

  if (
    resolve(sharedEnvPath) === resolve(envFilePath)
    || warnedSharedRootKeys.has(warningKey) === true
    || readEnvFileValue(sharedEnvPath, key) === undefined
  ) {
    return;
  }

  warnedSharedRootKeys.add(warningKey);

  // stderr keeps command output clean for scripts.
  process.stderr.write(`${key} is in "${sharedEnvPath}", which isn't read for this Worker anymore. Move it into "${envFilePath}".\n`);

  return;
}

/**
 * CLI - Commands - Config IO - Read Env Value.
 *
 * Reads one value from the .env beside the active config.json, and only then from
 * the shell environment, or undefined when absent. No other .env file is read.
 *
 * @param {Cli_Commands_ConfigIo_ReadEnvValue_Key}       key       - Key.
 * @param {Cli_Commands_ConfigIo_ReadEnvValue_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_ReadEnvValue_Returns}
 *
 * @since 1.3.0
 */
function readEnvValue(
  key: Cli_Commands_ConfigIo_ReadEnvValue_Key,
  configDir: Cli_Commands_ConfigIo_ReadEnvValue_ConfigDir,
): Cli_Commands_ConfigIo_ReadEnvValue_Returns {
  const envFilePath: Cli_Commands_ConfigIo_ReadEnvValue_EnvFilePath = join(resolve(configDir), '.env');
  const fileValue: Cli_Commands_ConfigIo_ReadEnvValue_FileValue = readEnvFileValue(envFilePath, key);

  if (fileValue !== undefined) {
    return fileValue;
  }

  warnAboutSharedRootKey(envFilePath, key);

  const shellValue: Cli_Commands_ConfigIo_ReadEnvValue_ShellValue = process.env[key];

  return (shellValue !== undefined && shellValue.trim() !== '') ? shellValue.trim() : undefined;
}

/**
 * CLI - Commands - Config IO - Get Loaded Env File Path.
 *
 * The dotenv file Bootstrap.loadEnv reads for a folder: ".env", or ".env.<profile>"
 * when the nearest nova.config.json turns on environment profiles.
 *
 * @param {Cli_Commands_ConfigIo_GetLoadedEnvFilePath_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_GetLoadedEnvFilePath_Returns}
 *
 * @since 1.3.0
 */
function getLoadedEnvFilePath(configDir: Cli_Commands_ConfigIo_GetLoadedEnvFilePath_ConfigDir): Cli_Commands_ConfigIo_GetLoadedEnvFilePath_Returns {
  const fileName: Cli_Commands_ConfigIo_GetLoadedEnvFilePath_FileName = (Bootstrap.isEnvProfilesEnabled(configDir) === true) ? `.env.${Bootstrap.getEnvProfile()}` : '.env';

  return join(resolve(configDir), fileName);
}

/**
 * CLI - Commands - Config IO - Load Env For Config.
 *
 * Resets keys loaded for a previous worker, then loads only the .env next to the
 * active config.json; missing keys fall back to the shell. Any NODE_* key the load
 * changed is put back, and every NODE_* key in the file is named on stderr, never its value.
 *
 * @param {Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir} configDir - Config dir.
 *
 * @returns {Cli_Commands_ConfigIo_LoadEnvForConfig_Returns}
 *
 * @since 1.3.0
 */
function loadEnvForConfig(configDir: Cli_Commands_ConfigIo_LoadEnvForConfig_ConfigDir): Cli_Commands_ConfigIo_LoadEnvForConfig_Returns {
  for (const loadedEnvPair of loadedEnvEntries) {
    const loadedKey: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedKey = loadedEnvPair[0];
    const loadedEntry: Cli_Commands_ConfigIo_LoadEnvForConfig_LoadedEntry = loadedEnvPair[1];

    if (process.env[loadedKey] === loadedEntry['loadedValue']) {
      if (loadedEntry['originalValue'] === undefined) {
        Reflect.deleteProperty(process.env, loadedKey);
      } else {
        Reflect.set(process.env, loadedKey, loadedEntry['originalValue']);
      }
    }
  }

  loadedEnvEntries.clear();

  const beforeEnv: Cli_Commands_ConfigIo_LoadEnvForConfig_BeforeEnv = { ...process.env };
  const envFilePath: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvFilePath = getLoadedEnvFilePath(configDir);
  let fileNodeKeys: Cli_Commands_ConfigIo_LoadEnvForConfig_FileNodeKeys = [];
  let nodeKeys: Cli_Commands_ConfigIo_LoadEnvForConfig_NodeKeys = [];

  try {
    // A NODE_* line whose value matches the shell changes nothing, so only reading the file names it.
    fileNodeKeys = [...readEnvFileEntries(envFilePath).keys()].filter((key) => LIB_REGEX_NODE_ENV_KEY.test(key) === true);
  } catch {
    // Bootstrap.loadEnv below reports an unreadable file.
  }

  try {
    Bootstrap.loadEnv(configDir);
  } finally {
    // Comparing before and after catches a NODE_* key from any file Nova loads, a profile file included.
    nodeKeys = [...new Set([
      ...Object.keys(beforeEnv),
      ...Object.keys(process.env),
    ])].filter((key) => LIB_REGEX_NODE_ENV_KEY.test(key) === true && process.env[key] !== beforeEnv[key]).sort();

    for (const nodeKey of nodeKeys) {
      if (beforeEnv[nodeKey] === undefined) {
        Reflect.deleteProperty(process.env, nodeKey);
      } else {
        Reflect.set(process.env, nodeKey, beforeEnv[nodeKey]);
      }
    }

    for (const envPair of Object.entries(process.env)) {
      const envKey: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvKey = envPair[0];
      const envValue: Cli_Commands_ConfigIo_LoadEnvForConfig_EnvValue = envPair[1];

      if (beforeEnv[envKey] !== envValue) {
        loadedEnvEntries.set(envKey, {
          originalValue: beforeEnv[envKey],
          loadedValue: envValue,
        });
      }
    }
  }

  const skippedKeys: Cli_Commands_ConfigIo_LoadEnvForConfig_SkippedKeys = [...new Set([
    ...fileNodeKeys,
    ...nodeKeys,
  ])].sort();

  if (skippedKeys.length > 0) {
    for (const nodeKey of skippedKeys) {
      // Loaded into process.env, a NODE_OPTIONS line would reach every Node.js process the CLI starts.
      process.stderr.write(`Skipped ${nodeKey} in "${envFilePath}". The CLI doesn't load NODE_* keys from a worker .env.\n`);
    }
  }

  return;
}

/**
 * CLI - Commands - Config IO - Find Active Config Dir.
 *
 * Returns the folder whose config.json commands use when no --worker or --config
 * is given, searching the working directory, project root, and worker folders
 * without creating anything.
 *
 * @returns {Cli_Commands_ConfigIo_FindActiveConfigDir_Returns}
 *
 * @since 1.3.0
 */
function findActiveConfigDir(): Cli_Commands_ConfigIo_FindActiveConfigDir_Returns {
  makePrivateConfigRoot();

  return Bootstrap.resolveFileDir(APP_NAME, CONFIG_FILE_NAME, [
    'cwd',
    'project-root',
    'config-dir',
    'config-subdirs',
  ]);
}

/**
 * CLI - Commands - Config IO - Get Worker Folder Name.
 *
 * Returns the worker folder name when config.json sits directly inside a worker
 * folder, or undefined for a config.json anywhere else.
 *
 * @param {Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetWorkerFolderName_Returns}
 *
 * @since 1.3.0
 */
function getWorkerFolderName(configPath: Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigPath): Cli_Commands_ConfigIo_GetWorkerFolderName_Returns {
  let configRoot: Cli_Commands_ConfigIo_GetWorkerFolderName_ConfigRoot = '';

  try {
    configRoot = dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER));
  } catch {
    return undefined;
  }

  const folderDir: Cli_Commands_ConfigIo_GetWorkerFolderName_FolderDir = dirname(resolve(configPath));
  const folderName: Cli_Commands_ConfigIo_GetWorkerFolderName_FolderName = basename(folderDir);

  if (dirname(folderDir) !== resolve(configRoot) || Bootstrap.isValidConfigSubdirName(folderName) === false) {
    return undefined;
  }

  return folderName;
}

/**
 * CLI - Commands - Config IO - Get Deploy Hint.
 *
 * Builds the "Run deploy to apply" hint, adding --worker when the change was
 * made in a worker folder so the hint deploys the same Worker.
 *
 * @param {Cli_Commands_ConfigIo_GetDeployHint_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetDeployHint_Returns}
 *
 * @since 1.3.0
 */
function getDeployHint(configPath: Cli_Commands_ConfigIo_GetDeployHint_ConfigPath): Cli_Commands_ConfigIo_GetDeployHint_Returns {
  const folderName: Cli_Commands_ConfigIo_GetDeployHint_FolderName = getWorkerFolderName(configPath);

  if (folderName === undefined) {
    return `Run "npx ${APP_NAME} deploy" to apply.`;
  }

  return `Run "npx ${APP_NAME} deploy --worker ${folderName}" to apply.`;
}

/**
 * CLI - Commands - Config IO - Get Created Worker Folder Message.
 *
 * The one line shown wherever a worker folder is created, whether by the worker
 * create command, the menu, or the first run.
 *
 * @param {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName} folderName - Folder name.
 * @param {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns}
 *
 * @since 1.3.0
 */
function getCreatedWorkerFolderMessage(
  folderName: Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_FolderName,
  configPath: Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_ConfigPath,
): Cli_Commands_ConfigIo_GetCreatedWorkerFolderMessage_Returns {
  return `Created worker folder "${folderName}" at "${configPath}".`;
}

/**
 * CLI - Commands - Config IO - Resolve Active Config Path.
 *
 * Resolves the active config.json path from an explicit path, a named XDG
 * worker folder, or Bootstrap discovery, seeding from config.sample.json into
 * the default worker folder on first run when no config exists yet.
 *
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath} [explicitPath] - Explicit path.
 * @param {Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder} [workerFolder] - Worker folder.
 *
 * @returns {Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns}
 *
 * @since 1.3.0
 */
function resolveActiveConfigPath(
  explicitPath?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ExplicitPath,
  workerFolder?: Cli_Commands_ConfigIo_ResolveActiveConfigPath_WorkerFolder,
): Cli_Commands_ConfigIo_ResolveActiveConfigPath_Returns {
  if (explicitPath !== undefined && explicitPath.trim() !== '') {
    return resolve(explicitPath);
  }

  if (workerFolder !== undefined && workerFolder.trim() !== '') {
    assertValidWorkerFolderName(workerFolder);

    const folderDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderDir = Bootstrap.getConfigSubdirPath(APP_NAME, workerFolder);
    const folderConfigPath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_FolderConfigPath = join(folderDir, CONFIG_FILE_NAME);

    if (existsSync(folderConfigPath) === false) {
      throw new Error(`Worker folder "${workerFolder}" does not exist. Run "npx ${APP_NAME} worker list".`);
    }

    return folderConfigPath;
  }

  const discoveredDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DiscoveredDir = findActiveConfigDir();

  if (discoveredDir !== undefined) {
    return join(discoveredDir, CONFIG_FILE_NAME);
  }

  const defaultDir: Cli_Commands_ConfigIo_ResolveActiveConfigPath_DefaultDir = Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER);
  const configPath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_ConfigPath = join(defaultDir, CONFIG_FILE_NAME);
  const samplePath: Cli_Commands_ConfigIo_ResolveActiveConfigPath_SamplePath = getConfigSamplePath();

  if (existsSync(configPath) === false) {
    // The atomic writer replaces a dangling link instead of writing through it, and sets 0600.
    writeFileAtomically(configPath, readFileSync(samplePath, 'utf-8'));

    // stderr keeps command output clean for scripts.
    process.stderr.write(`${getCreatedWorkerFolderMessage(DEFAULT_WORKER_FOLDER, configPath)}\n`);
  }

  return configPath;
}

/**
 * CLI - Commands - Config IO - Load Config.
 *
 * Reads and parses the JSON configuration file from disk. Returns unknown
 * because the parsed JSON has not been schema-validated; callers must run
 * configSchema.parse() or configSchema.safeParse() before operating on the result.
 *
 * @returns {Cli_Commands_ConfigIo_LoadConfig_Returns}
 *
 * @since 1.1.0
 */
function loadConfig(configPath: Cli_Commands_ConfigIo_LoadConfig_ConfigPath): Cli_Commands_ConfigIo_LoadConfig_Returns {
  const parsed: Cli_Commands_ConfigIo_LoadConfig_Parsed = JSON.parse(readFileSync(configPath, 'utf-8'));

  dropRetiredSettings(configPath, parsed);

  return parsed;
}

/**
 * CLI - Commands - Config IO - Noticed Config Paths.
 *
 * Config files that already printed the retired settings notice, so a command
 * that loads the same config many times only prints it once.
 *
 * @since 1.1.0
 */
const noticedConfigPaths: Cli_Commands_ConfigIo_NoticedConfigPaths = new Set();

/**
 * CLI - Commands - Config IO - Drop Retired Settings.
 *
 * Removes settings that older releases wrote, such as unknown_alias_action, so a
 * config from before 1.1.0 still loads. The next save leaves them out for good.
 *
 * @param {Cli_Commands_ConfigIo_DropRetiredSettings_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_ConfigIo_DropRetiredSettings_Parsed}     parsed     - Parsed.
 *
 * @returns {Cli_Commands_ConfigIo_DropRetiredSettings_Returns}
 *
 * @since 1.1.0
 */
function dropRetiredSettings(configPath: Cli_Commands_ConfigIo_DropRetiredSettings_ConfigPath, parsed: Cli_Commands_ConfigIo_DropRetiredSettings_Parsed): Cli_Commands_ConfigIo_DropRetiredSettings_Returns {
  if (typeof parsed !== 'object' || parsed === null) {
    return;
  }

  const settings: Cli_Commands_ConfigIo_DropRetiredSettings_Settings = Reflect.get(parsed, 'settings');

  if (typeof settings !== 'object' || settings === null) {
    return;
  }

  const retiredKeys: Cli_Commands_ConfigIo_DropRetiredSettings_RetiredKeys = [
    'unknown_alias_action',
    'default_destination',
  ].filter((key) => Reflect.has(settings, key) === true);

  if (retiredKeys.length === 0) {
    return;
  }

  for (const retiredKey of retiredKeys) {
    Reflect.deleteProperty(settings, retiredKey);
  }

  if (noticedConfigPaths.has(configPath) === false) {
    noticedConfigPaths.add(configPath);

    Logger.warn(`Ignoring ${retiredKeys.join(' and ')} in "${configPath}": Cloudflare now rejects mail to addresses that are not aliases, and the next save removes the old value.`);
  }

  return;
}

/**
 * CLI - Commands - Config IO - Normalize Config.
 *
 * Reorders top-level keys to match the interactive menu order and sorts
 * destinations by name, aliases by address, and phone aliases by number.
 *
 * @returns {Cli_Commands_ConfigIo_NormalizeConfig_Returns}
 *
 * @since 1.2.0
 */
function normalizeConfig(config: Cli_Commands_ConfigIo_NormalizeConfig_Config): Cli_Commands_ConfigIo_NormalizeConfig_Returns {
  const sortedDestinations: Cli_Commands_ConfigIo_NormalizeConfig_SortedDestinations = [...config['destinations']].sort(
    (a, b) => a['name'].localeCompare(b['name']),
  );

  const sortedAliases: Cli_Commands_ConfigIo_NormalizeConfig_SortedAliases = [...config['aliases']].sort(
    (a, b) => a['address'].localeCompare(b['address']),
  );

  const phoneProviders: Cli_Commands_ConfigIo_NormalizeConfig_PhoneProviders = config['phone_providers'];
  const phoneAliases: Cli_Commands_ConfigIo_NormalizeConfig_PhoneAliases = config['phone_aliases'];

  return {
    destinations: sortedDestinations,
    aliases: sortedAliases,
    ...((phoneProviders !== undefined) ? { phone_providers: [...phoneProviders].sort((a, b) => a['name'].localeCompare(b['name'])) } : {}),
    ...((phoneAliases !== undefined) ? { phone_aliases: [...phoneAliases].sort((a, b) => a['number'].localeCompare(b['number'])) } : {}),
    notifiers: config['notifiers'],
    settings: config['settings'],
  };
}

/**
 * CLI - Commands - Config IO - Stale Temp File Age Ms.
 *
 * How old a leftover temporary file must be before a later write removes it. A younger
 * one may belong to a write still running in another process, so it is left alone.
 *
 * @since 1.3.0
 */
const STALE_TEMP_FILE_AGE_MS = 60000; // 1 minute.

/**
 * CLI - Commands - Config IO - Make Private Dir.
 *
 * Creates a folder, and any missing parents, readable only by its owner. Folders
 * that already exist keep their mode, so a folder the user chose is never changed.
 *
 * @param {Cli_Commands_ConfigIo_MakePrivateDir_DirPath} dirPath - Dir path.
 *
 * @returns {Cli_Commands_ConfigIo_MakePrivateDir_Returns}
 *
 * @since 1.3.0
 */
function makePrivateDir(dirPath: Cli_Commands_ConfigIo_MakePrivateDir_DirPath): Cli_Commands_ConfigIo_MakePrivateDir_Returns {
  const privateMode: Cli_Commands_ConfigIo_MakePrivateDir_PrivateMode = parseInt('700', 8);
  const firstCreated: Cli_Commands_ConfigIo_MakePrivateDir_FirstCreated = mkdirSync(dirPath, {
    recursive: true,
    mode: privateMode,
  });

  if (firstCreated === undefined) {
    return;
  }

  const stop: Cli_Commands_ConfigIo_MakePrivateDir_Stop = resolve(firstCreated);
  let current: Cli_Commands_ConfigIo_MakePrivateDir_Current = resolve(dirPath);

  // The mode above is narrowed by the umask only, never widened, but chmod makes each new folder exact.
  while (current !== stop && dirname(current) !== current) {
    chmodSync(current, privateMode);

    current = dirname(current);
  }

  chmodSync(stop, privateMode);

  return;
}

/**
 * CLI - Commands - Config IO - Make Private Config Root.
 *
 * Creates the app's config root readable only by its owner before discovery runs,
 * because Bootstrap's discovery creates a missing root with the default mode.
 *
 * @returns {Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns}
 *
 * @since 1.3.0
 */
function makePrivateConfigRoot(): Cli_Commands_ConfigIo_MakePrivateConfigRoot_Returns {
  makePrivateDir(dirname(Bootstrap.getConfigSubdirPath(APP_NAME, DEFAULT_WORKER_FOLDER)));

  return;
}

/**
 * CLI - Commands - Config IO - Sweep Stale Temp Files.
 *
 * Removes temporary files left in a folder by an earlier interrupted write. Only regular
 * files whose names match our own temporary name and that are older than a minute go.
 *
 * @param {Cli_Commands_ConfigIo_SweepStaleTempFiles_DirPath} dirPath - Dir path.
 *
 * @returns {Cli_Commands_ConfigIo_SweepStaleTempFiles_Returns}
 *
 * @since 1.3.0
 */
function sweepStaleTempFiles(dirPath: Cli_Commands_ConfigIo_SweepStaleTempFiles_DirPath): Cli_Commands_ConfigIo_SweepStaleTempFiles_Returns {
  let names: Cli_Commands_ConfigIo_SweepStaleTempFiles_Names = [];

  try {
    names = readdirSync(dirPath);
  } catch {
    return;
  }

  const cutoff: Cli_Commands_ConfigIo_SweepStaleTempFiles_Cutoff = Date.now() - STALE_TEMP_FILE_AGE_MS;

  for (const name of names) {
    if (LIB_REGEX_ENV_TEMP_FILE.test(name) === false) {
      continue;
    }

    const tempPath: Cli_Commands_ConfigIo_SweepStaleTempFiles_TempPath = join(dirPath, name);

    try {
      const tempStats: Cli_Commands_ConfigIo_SweepStaleTempFiles_TempStats = lstatSync(tempPath);

      if (tempStats.isFile() === true && tempStats['mtimeMs'] < cutoff) {
        rmSync(tempPath, { force: true });
      }
    } catch {
      // The sweep is a cleanup; a file another process removed first is not an error.
    }
  }

  return;
}

/**
 * CLI - Commands - Config IO - Build Temp File Path.
 *
 * A fresh temporary path beside the file: ".config.json.<12 hex>.tmp" for config.json
 * and ".env.<12 hex>.tmp" for .env, the names the stale temp file sweep looks for.
 *
 * @param {Cli_Commands_ConfigIo_BuildTempFilePath_FilePath} filePath - File path.
 *
 * @returns {Cli_Commands_ConfigIo_BuildTempFilePath_Returns}
 *
 * @since 1.3.0
 */
function buildTempFilePath(filePath: Cli_Commands_ConfigIo_BuildTempFilePath_FilePath): Cli_Commands_ConfigIo_BuildTempFilePath_Returns {
  const fileName: Cli_Commands_ConfigIo_BuildTempFilePath_FileName = basename(filePath);
  const hiddenName: Cli_Commands_ConfigIo_BuildTempFilePath_HiddenName = (fileName.startsWith('.') === true) ? fileName : `.${fileName}`;

  return join(dirname(filePath), `${hiddenName}.${randomBytes(6).toString('hex')}.tmp`);
}

/**
 * CLI - Commands - Config IO - Write File Atomically.
 *
 * Writes an owner-only temporary file next to the target and renames it over the
 * target, so readers never see a half-written or wider-mode file. A missing folder
 * is created owner-only, and stale temp files from interrupted writes are swept first.
 *
 * @param {Cli_Commands_ConfigIo_WriteFileAtomically_FilePath} filePath - File path.
 * @param {Cli_Commands_ConfigIo_WriteFileAtomically_Content}  content  - Content.
 *
 * @returns {Cli_Commands_ConfigIo_WriteFileAtomically_Returns}
 *
 * @since 1.3.0
 */
function writeFileAtomically(filePath: Cli_Commands_ConfigIo_WriteFileAtomically_FilePath, content: Cli_Commands_ConfigIo_WriteFileAtomically_Content): Cli_Commands_ConfigIo_WriteFileAtomically_Returns {
  const resolvedPath: Cli_Commands_ConfigIo_WriteFileAtomically_ResolvedPath = resolve(filePath);
  const temporaryPath: Cli_Commands_ConfigIo_WriteFileAtomically_TemporaryPath = buildTempFilePath(resolvedPath);

  makePrivateDir(dirname(resolvedPath));

  sweepStaleTempFiles(dirname(resolvedPath));

  try {
    writeFileSync(temporaryPath, content, {
      flag: 'wx',
      mode: parseInt('600', 8),
    });

    // The umask can narrow the mode above, so chmod sets it exactly.
    chmodSync(temporaryPath, parseInt('600', 8));

    renameSync(temporaryPath, resolvedPath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}

/**
 * CLI - Commands - Config IO - Save Config.
 *
 * Normalizes key ordering and serializes the configuration object to JSON,
 * then writes it atomically and readable only by its owner because it holds access keys.
 *
 * @returns {Cli_Commands_ConfigIo_SaveConfig_Returns}
 *
 * @since 0.0.1
 */
function saveConfig(configPath: Cli_Commands_ConfigIo_SaveConfig_ConfigPath, config: Cli_Commands_ConfigIo_SaveConfig_Config): Cli_Commands_ConfigIo_SaveConfig_Returns {
  writeFileAtomically(configPath, `${JSON.stringify(normalizeConfig(config), null, 2)}\n`);

  return;
}

export {
  assertValidWorkerFolderName,
  buildTempFilePath,
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  findActiveConfigDir,
  getCreatedWorkerFolderMessage,
  getDeleteWorkerFolderPrompt,
  getDeployHint,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  hasLegacyRootConfig,
  listWorkerFolders,
  loadConfig,
  loadEnvForConfig,
  makePrivateDir,
  migrateLegacyRootConfig,
  readEnvValue,
  renameWorkerFolder,
  resolveActiveConfigPath,
  saveConfig,
  writeFileAtomically,
};
