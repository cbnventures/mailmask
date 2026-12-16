import { existsSync } from 'node:fs';
import {
  basename,
  dirname,
  join,
  resolve,
} from 'node:path';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  workerFolderNameRule,
} from '../../lib/item.js';
import {
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  getCreatedWorkerFolderMessage,
  getDeleteWorkerFolderPrompt,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  hasLegacyRootConfig,
  listWorkerFolders,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
} from '../commands/config-io.js';
import { formatErrorMessage } from './formatters.js';

import type {
  Cli_Menu_WorkerFolders_AskPrompts_CancelState,
  Cli_Menu_WorkerFolders_AskPrompts_Questions,
  Cli_Menu_WorkerFolders_AskPrompts_Result,
  Cli_Menu_WorkerFolders_AskPrompts_Returns,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigDirs,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigPath,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Current,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_CurrentConfigPath,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_FolderName,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Label,
  Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Returns,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_Action,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_ActionChoice,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_ActiveConfigPath,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_CandidateDir,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_ConfirmAnswer,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_DeletePickFolder,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_Folders,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_LegacyPresent,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_MigratedConfig,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_NewDir,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_NewName,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_NewNameAnswer,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_NextConfigPath,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_OldFolderDir,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_OldName,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_PickFolder,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_RemainingConfigs,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_RenamedConfig,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_Result,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_Returns,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetAnswer,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetFolderDir,
  Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetName,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CandidateConfig,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_ConfigDirs,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CreatedPath,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CurrentConfigPath,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_FolderAnswer,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Pick,
  Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Returns,
  Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ConfigDirs,
  Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Discovered,
  Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ExplicitConfig,
  Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Returns,
} from '../../types/cli/menu/worker-folders.d.ts';

/**
 * CLI - Menu - Worker Folders - Ask Prompts.
 *
 * Wraps prompts() with an onCancel handler so Ctrl+C exits the current prompt
 * cleanly without mutating files.
 *
 * @param {Cli_Menu_WorkerFolders_AskPrompts_Questions} questions - Questions.
 *
 * @returns {Cli_Menu_WorkerFolders_AskPrompts_Returns}
 *
 * @since 1.3.0
 */
async function askPrompts(questions: Cli_Menu_WorkerFolders_AskPrompts_Questions): Cli_Menu_WorkerFolders_AskPrompts_Returns {
  const cancelState: Cli_Menu_WorkerFolders_AskPrompts_CancelState = { cancelled: false };
  const result: Cli_Menu_WorkerFolders_AskPrompts_Result = await prompts(questions, {
    onCancel: () => {
      Reflect.set(cancelState, 'cancelled', true);

      return false;
    },
  });

  if (cancelState['cancelled'] === true) {
    return undefined;
  }

  return result;
}

/**
 * CLI - Menu - Worker Folders - Resolve Interactive Config Path.
 *
 * Resolves the startup config.json path for the interactive menu, prompting
 * with a picker when multiple configs are discovered.
 *
 * @param {Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ExplicitConfig} [explicitConfig] - Explicit config.
 * @param {Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ConfigDirs}     [configDirs]     - Config dirs.
 *
 * @returns {Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Returns}
 *
 * @since 1.3.0
 */
async function resolveInteractiveConfigPath(
  explicitConfig?: Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ExplicitConfig,
  configDirs?: Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ConfigDirs,
): Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Returns {
  if (explicitConfig !== undefined) {
    return explicitConfig;
  }

  const discovered: Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Discovered = configDirs ?? discoverConfigDirs();

  if (discovered.length > 1) {
    return pickOrCreateWorkerConfig(discovered);
  }

  if (discovered.length === 1 && discovered[0] !== undefined) {
    return join(discovered[0], CONFIG_FILE_NAME);
  }

  return resolveActiveConfigPath();
}

/**
 * CLI - Menu - Worker Folders - Get Worker Config Choices.
 *
 * Builds the worker folder picker choices: each folder as "name (path)" with the
 * current one marked, then Create and Go back (or Exit before any folder is open).
 *
 * @param {Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigDirs}        configDirs          - Config dirs.
 * @param {Cli_Menu_WorkerFolders_GetWorkerConfigChoices_CurrentConfigPath} [currentConfigPath] - Current config path.
 *
 * @returns {Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Returns}
 *
 * @since 1.3.0
 */
function getWorkerConfigChoices(configDirs: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigDirs, currentConfigPath?: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_CurrentConfigPath): Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Returns {
  return [
    ...configDirs.map((configDir) => {
      const configPath: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigPath = join(configDir, CONFIG_FILE_NAME);
      const folderName: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_FolderName = getWorkerFolderName(configPath);
      const label: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Label = (folderName === undefined) ? configPath : `${folderName} (${configDir})`;
      const current: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Current = currentConfigPath !== undefined && resolve(currentConfigPath) === resolve(configPath);

      return {
        title: (current === true) ? `${label} (current)` : label,
        value: configPath,
      };
    }),
    {
      title: '+ Create new worker folder',
      value: '__create__',
    },
    {
      title: chalk.dim((currentConfigPath === undefined) ? 'Exit' : 'Go back'),
      value: '__back__',
    },
  ];
}

/**
 * CLI - Menu - Worker Folders - Pick Or Create Worker Config.
 *
 * Lets the user pick a discovered config.json folder or create a new worker
 * folder seeded from config.sample.json. Returns undefined on Go back.
 *
 * @param {Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_ConfigDirs}        configDirs          - Config dirs.
 * @param {Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CurrentConfigPath} [currentConfigPath] - Current config path.
 *
 * @returns {Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Returns}
 *
 * @since 1.3.0
 */
async function pickOrCreateWorkerConfig(configDirs: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_ConfigDirs, currentConfigPath?: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CurrentConfigPath): Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Returns {
  const pick: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Pick = await askPrompts({
    type: 'select',
    name: 'target',
    message: 'Select a worker folder',
    choices: getWorkerConfigChoices(configDirs, currentConfigPath),
  });

  if (
    pick === undefined
    || typeof pick['target'] !== 'string'
    || pick['target'] === '__back__'
  ) {
    return undefined;
  }

  if (pick['target'] !== '__create__') {
    return pick['target'];
  }

  const folderAnswer: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_FolderAnswer = await askPrompts({
    type: 'text',
    name: 'folderName',
    message: 'New worker folder name (for example, client-a):',
    validate: (value) => {
      if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
        return workerFolderNameRule;
      }

      try {
        const candidateConfig: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CandidateConfig = join(Bootstrap.getConfigSubdirPath(APP_NAME, value.trim()), CONFIG_FILE_NAME);

        if (existsSync(candidateConfig) === true) {
          return `Worker folder "${value.trim()}" already exists.`;
        }
      } catch (error) {
        return formatErrorMessage(error);
      }

      return true;
    },
  });

  if (folderAnswer === undefined || typeof folderAnswer['folderName'] !== 'string') {
    return undefined;
  }

  try {
    const createdPath: Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CreatedPath = createWorkerFolder(folderAnswer['folderName'].trim());

    Logger.info(getCreatedWorkerFolderMessage(folderAnswer['folderName'].trim(), createdPath));

    return createdPath;
  } catch (error) {
    Logger.error(`Unable to create worker folder: ${formatErrorMessage(error)}`);

    return undefined;
  }
}

/**
 * CLI - Menu - Worker Folders - Manage Worker Folders.
 *
 * Opens the worker folder management submenu for migrating legacy root config
 * files, renaming a worker folder, or deleting a folder with confirmation.
 *
 * @param {Cli_Menu_WorkerFolders_ManageWorkerFolders_ActiveConfigPath} activeConfigPath - Active config path.
 *
 * @returns {Cli_Menu_WorkerFolders_ManageWorkerFolders_Returns}
 *
 * @since 1.3.0
 */
async function manageWorkerFolders(activeConfigPath: Cli_Menu_WorkerFolders_ManageWorkerFolders_ActiveConfigPath): Cli_Menu_WorkerFolders_ManageWorkerFolders_Returns {
  const legacyPresent: Cli_Menu_WorkerFolders_ManageWorkerFolders_LegacyPresent = hasLegacyRootConfig();
  const actionChoice: Cli_Menu_WorkerFolders_ManageWorkerFolders_ActionChoice = await askPrompts({
    type: 'select',
    name: 'action',
    message: 'Manage Worker Folders',
    choices: [
      {
        title: (legacyPresent === true) ? 'Move Old Config Files into a Worker Folder (old files found)' : 'Move Old Config Files into a Worker Folder',
        value: 'migrate',
      },
      {
        title: 'Rename Worker Folder',
        value: 'rename',
      },
      {
        title: 'Delete Worker Folder',
        value: 'delete',
      },
      {
        title: chalk.dim('Go back'),
        value: 'back',
      },
    ],
  });

  if (
    actionChoice === undefined
    || typeof actionChoice['action'] !== 'string'
    || actionChoice['action'] === 'back'
  ) {
    return undefined;
  }

  const action: Cli_Menu_WorkerFolders_ManageWorkerFolders_Action = actionChoice['action'];

  if (action === 'migrate') {
    if (legacyPresent === false) {
      Logger.info('No old config files found to move.');

      return undefined;
    }

    const targetAnswer: Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetAnswer = await askPrompts({
      type: 'text',
      name: 'targetFolder',
      message: 'Worker folder to move the old files into:',
      initial: DEFAULT_WORKER_FOLDER,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return workerFolderNameRule;
        }

        try {
          Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());
        } catch (error) {
          return formatErrorMessage(error);
        }

        return true;
      },
    });

    if (targetAnswer === undefined || typeof targetAnswer['targetFolder'] !== 'string') {
      return undefined;
    }

    try {
      const result: Cli_Menu_WorkerFolders_ManageWorkerFolders_Result = migrateLegacyRootConfig(targetAnswer['targetFolder'].trim());

      if (result['moved'].length > 0) {
        Logger.info(`Moved ${result['moved'].join(', ')} into "${result['targetPath']}".`);
      }

      if (result['skipped'].length > 0) {
        Logger.warn(getMigrateSkippedMessage(result));
      }

      if (result['moved'].length === 0 && result['skipped'].length === 0) {
        Logger.info('No old config files found to move.');

        return undefined;
      }

      const migratedConfig: Cli_Menu_WorkerFolders_ManageWorkerFolders_MigratedConfig = join(result['targetPath'], CONFIG_FILE_NAME);

      if (existsSync(migratedConfig) === true) {
        if (resolve(migratedConfig) !== resolve(activeConfigPath)) {
          Logger.info(`Switched active worker config to "${migratedConfig}".`);
        }

        return migratedConfig;
      }

      return undefined;
    } catch (error) {
      Logger.error(`Unable to migrate legacy root config: ${formatErrorMessage(error)}`);

      return undefined;
    }
  }

  const folders: Cli_Menu_WorkerFolders_ManageWorkerFolders_Folders = listWorkerFolders();

  if (folders.length === 0) {
    Logger.info('No named worker folders found.');

    return undefined;
  }

  if (action === 'rename') {
    const pickFolder: Cli_Menu_WorkerFolders_ManageWorkerFolders_PickFolder = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: 'Select a worker folder to rename',
      choices: folders.map((folderDir) => ({
        title: `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (pickFolder === undefined || typeof pickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const oldFolderDir: Cli_Menu_WorkerFolders_ManageWorkerFolders_OldFolderDir = pickFolder['folderDir'];
    const oldName: Cli_Menu_WorkerFolders_ManageWorkerFolders_OldName = basename(oldFolderDir);
    const newNameAnswer: Cli_Menu_WorkerFolders_ManageWorkerFolders_NewNameAnswer = await askPrompts({
      type: 'text',
      name: 'newName',
      message: `New name for "${oldName}":`,
      validate: (value) => {
        if (typeof value !== 'string' || Bootstrap.isValidConfigSubdirName(value.trim()) === false) {
          return workerFolderNameRule;
        }

        if (value.trim() === oldName) {
          return `Folder is already named "${oldName}".`;
        }

        try {
          const candidateDir: Cli_Menu_WorkerFolders_ManageWorkerFolders_CandidateDir = Bootstrap.getConfigSubdirPath(APP_NAME, value.trim());

          if (existsSync(candidateDir) === true) {
            return `Worker folder "${value.trim()}" already exists.`;
          }
        } catch (error) {
          return formatErrorMessage(error);
        }

        return true;
      },
    });

    if (newNameAnswer === undefined || typeof newNameAnswer['newName'] !== 'string') {
      return undefined;
    }

    const newName: Cli_Menu_WorkerFolders_ManageWorkerFolders_NewName = newNameAnswer['newName'].trim();

    try {
      const newDir: Cli_Menu_WorkerFolders_ManageWorkerFolders_NewDir = renameWorkerFolder(oldName, newName);

      Logger.info(`Renamed worker folder "${oldName}" to "${newName}" at "${newDir}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(oldFolderDir)) {
        const renamedConfig: Cli_Menu_WorkerFolders_ManageWorkerFolders_RenamedConfig = join(newDir, CONFIG_FILE_NAME);

        if (resolve(renamedConfig) !== resolve(activeConfigPath)) {
          Logger.info(`Switched active worker config to "${renamedConfig}".`);
        }

        return renamedConfig;
      }

      return undefined;
    } catch (error) {
      Logger.error(`Unable to rename worker folder: ${formatErrorMessage(error)}`);

      return undefined;
    }
  }

  if (action === 'delete') {
    const deletePickFolder: Cli_Menu_WorkerFolders_ManageWorkerFolders_DeletePickFolder = await askPrompts({
      type: 'select',
      name: 'folderDir',
      message: 'Select a worker folder to delete',
      choices: folders.map((folderDir) => ({
        title: `${basename(folderDir)} (${folderDir})`,
        value: folderDir,
      })),
    });

    if (deletePickFolder === undefined || typeof deletePickFolder['folderDir'] !== 'string') {
      return undefined;
    }

    const targetFolderDir: Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetFolderDir = deletePickFolder['folderDir'];
    const targetName: Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetName = basename(targetFolderDir);
    const confirmAnswer: Cli_Menu_WorkerFolders_ManageWorkerFolders_ConfirmAnswer = await askPrompts({
      type: 'confirm',
      name: 'confirmed',
      message: getDeleteWorkerFolderPrompt(targetName, dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)),
      initial: false,
    });

    if (confirmAnswer === undefined || confirmAnswer['confirmed'] !== true) {
      Logger.warn('Deletion cancelled.');

      return undefined;
    }

    try {
      deleteWorkerFolder(targetName);

      Logger.info(`Deleted worker folder "${targetName}".`);

      if (dirname(resolve(activeConfigPath)) === resolve(targetFolderDir)) {
        const remainingConfigs: Cli_Menu_WorkerFolders_ManageWorkerFolders_RemainingConfigs = discoverConfigDirs();
        const nextConfigPath: Cli_Menu_WorkerFolders_ManageWorkerFolders_NextConfigPath = resolveActiveConfigPath();

        if (remainingConfigs.length === 0) {
          Logger.info(`No configs remaining. Created a fresh "${DEFAULT_WORKER_FOLDER}" config at "${nextConfigPath}".`);
        } else {
          Logger.info(`Switched active worker config to "${nextConfigPath}".`);
        }

        return nextConfigPath;
      }

      return undefined;
    } catch (error) {
      Logger.error(`Unable to delete worker folder: ${formatErrorMessage(error)}`);

      return undefined;
    }
  }

  return undefined;
}

export {
  manageWorkerFolders,
  getWorkerConfigChoices,
  pickOrCreateWorkerConfig,
  resolveInteractiveConfigPath,
};
