import { existsSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';

import { Bootstrap, Logger } from '@cbnventures/nova/toolkit';
import prompts from 'prompts';

import { APP_NAME, DEFAULT_WORKER_FOLDER } from '../../lib/item.js';
import {
  assertValidWorkerFolderName,
  createWorkerFolder,
  deleteWorkerFolder,
  discoverConfigDirs,
  findActiveConfigDir,
  getCreatedWorkerFolderMessage,
  getDeleteWorkerFolderPrompt,
  getMigrateSkippedMessage,
  getWorkerFolderName,
  listWorkerFolders,
  loadEnvForConfig,
  migrateLegacyRootConfig,
  renameWorkerFolder,
  resolveActiveConfigPath,
} from './config-io.js';

import type {
  Cli_Commands_Worker_AttachConfigOptions_Command,
  Cli_Commands_Worker_AttachConfigOptions_IncludeShortC,
  Cli_Commands_Worker_AttachConfigOptions_Returns,
  Cli_Commands_Worker_RegisterWorkerCommand_Answer,
  Cli_Commands_Worker_RegisterWorkerCommand_CancelState,
  Cli_Commands_Worker_RegisterWorkerCommand_Confirmed,
  Cli_Commands_Worker_RegisterWorkerCommand_CreatedConfigPath,
  Cli_Commands_Worker_RegisterWorkerCommand_Current,
  Cli_Commands_Worker_RegisterWorkerCommand_CurrentNote,
  Cli_Commands_Worker_RegisterWorkerCommand_DeleteActiveDir,
  Cli_Commands_Worker_RegisterWorkerCommand_Folders,
  Cli_Commands_Worker_RegisterWorkerCommand_InUse,
  Cli_Commands_Worker_RegisterWorkerCommand_ListActiveDir,
  Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult,
  Cli_Commands_Worker_RegisterWorkerCommand_NewDir,
  Cli_Commands_Worker_RegisterWorkerCommand_Program,
  Cli_Commands_Worker_RegisterWorkerCommand_Returns,
  Cli_Commands_Worker_RegisterWorkerCommand_TargetDir,
  Cli_Commands_Worker_RegisterWorkerCommand_TargetFolder,
  Cli_Commands_Worker_RegisterWorkerCommand_WorkerCommand,
  Cli_Commands_Worker_ResolveCommandConfig_ConfigDirCount,
  Cli_Commands_Worker_ResolveCommandConfig_ConfigPath,
  Cli_Commands_Worker_ResolveCommandConfig_ExplicitConfig,
  Cli_Commands_Worker_ResolveCommandConfig_FolderName,
  Cli_Commands_Worker_ResolveCommandConfig_GlobalOpts,
  Cli_Commands_Worker_ResolveCommandConfig_Options,
  Cli_Commands_Worker_ResolveCommandConfig_Returns,
  Cli_Commands_Worker_ResolveCommandConfig_WorkerFolder,
} from '../../types/cli/commands/worker.d.ts';

/**
 * CLI - Commands - Worker - Resolve Command Config.
 *
 * Resolves the active config.json path from --config, --worker, or discovery and
 * loads the .env beside it. When several configs exist and no flag picks one, it
 * notes on stderr which one is used.
 *
 * @param {Cli_Commands_Worker_ResolveCommandConfig_Options}    options      - Options.
 * @param {Cli_Commands_Worker_ResolveCommandConfig_GlobalOpts} [globalOpts] - Global opts.
 *
 * @returns {Cli_Commands_Worker_ResolveCommandConfig_Returns}
 *
 * @since 1.3.0
 */
function resolveCommandConfig(
  options: Cli_Commands_Worker_ResolveCommandConfig_Options,
  globalOpts: Cli_Commands_Worker_ResolveCommandConfig_GlobalOpts = {},
): Cli_Commands_Worker_ResolveCommandConfig_Returns {
  let explicitConfig: Cli_Commands_Worker_ResolveCommandConfig_ExplicitConfig = undefined;

  if (typeof options['config'] === 'string') {
    explicitConfig = options['config'];
  } else if (typeof globalOpts['config'] === 'string') {
    explicitConfig = globalOpts['config'];
  }

  let workerFolder: Cli_Commands_Worker_ResolveCommandConfig_WorkerFolder = undefined;

  if (typeof options['worker'] === 'string') {
    workerFolder = options['worker'];
  } else if (typeof globalOpts['worker'] === 'string') {
    workerFolder = globalOpts['worker'];
  }

  const configPath: Cli_Commands_Worker_ResolveCommandConfig_ConfigPath = resolveActiveConfigPath(explicitConfig, workerFolder);

  if (
    (
      explicitConfig === undefined
      || explicitConfig.trim() === ''
    )
    && (
      workerFolder === undefined
      || workerFolder.trim() === ''
    )
  ) {
    const configDirCount: Cli_Commands_Worker_ResolveCommandConfig_ConfigDirCount = discoverConfigDirs()['length'];
    const folderName: Cli_Commands_Worker_ResolveCommandConfig_FolderName = getWorkerFolderName(configPath);

    // stderr keeps command output clean for scripts.
    if (configDirCount > 1 && folderName !== undefined) {
      process.stderr.write(`Using worker folder "${folderName}" at "${dirname(configPath)}". ${String(configDirCount)} worker folders exist; add "--worker <name>" to pick one.\n`);
    } else if (configDirCount > 1) {
      process.stderr.write(`Using "${configPath}". ${String(configDirCount)} config files exist; add "--worker <name>" or "--config <path>" to pick one.\n`);
    }
  }

  loadEnvForConfig(dirname(resolve(configPath)));

  return configPath;
}

/**
 * CLI - Commands - Worker - Attach Config Options.
 *
 * Registers --config and --worker flags on a subcommand so every command can
 * target an explicit config.json path or a worker folder.
 *
 * @param {Cli_Commands_Worker_AttachConfigOptions_Command}       command         - Command.
 * @param {Cli_Commands_Worker_AttachConfigOptions_IncludeShortC} [includeShortC] - Include short c.
 *
 * @returns {Cli_Commands_Worker_AttachConfigOptions_Returns}
 *
 * @since 1.3.0
 */
function attachConfigOptions(
  command: Cli_Commands_Worker_AttachConfigOptions_Command,
  includeShortC: Cli_Commands_Worker_AttachConfigOptions_IncludeShortC = true,
): Cli_Commands_Worker_AttachConfigOptions_Returns {
  if (includeShortC === true) {
    return command
      .option('-c, --config <path>', 'Path to config.json')
      .option('-w, --worker <name>', 'Worker folder name');
  }

  return command
    .option('--config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder name');
}

/**
 * CLI - Commands - Worker - Register Worker Command.
 *
 * Attaches the "worker" subcommand group (list, create, migrate, rename, delete)
 * to a Commander program instance.
 *
 * @param {Cli_Commands_Worker_RegisterWorkerCommand_Program} program - Program.
 *
 * @returns {Cli_Commands_Worker_RegisterWorkerCommand_Returns}
 *
 * @since 1.3.0
 */
function registerWorkerCommand(program: Cli_Commands_Worker_RegisterWorkerCommand_Program): Cli_Commands_Worker_RegisterWorkerCommand_Returns {
  const workerCommand: Cli_Commands_Worker_RegisterWorkerCommand_WorkerCommand = program
    .command('worker')
    .description('Manage worker folders (one folder of settings per Worker)');

  workerCommand
    .command('list')
    .description('List worker folders and mark the one commands use by default')
    .action(() => {
      const folders: Cli_Commands_Worker_RegisterWorkerCommand_Folders = listWorkerFolders();

      if (folders.length === 0) {
        Logger.info(`No worker folders found. Run "npx ${APP_NAME} worker create <name>" to create one.`);

        return;
      }

      const listActiveDir: Cli_Commands_Worker_RegisterWorkerCommand_ListActiveDir = findActiveConfigDir();

      for (const folder of folders) {
        const current: Cli_Commands_Worker_RegisterWorkerCommand_Current = listActiveDir !== undefined && resolve(listActiveDir) === resolve(folder);
        const currentNote: Cli_Commands_Worker_RegisterWorkerCommand_CurrentNote = (current === true) ? '  (current)' : '';

        process.stdout.write(`${basename(folder)}  ${folder}${currentNote}\n`);
      }

      return;
    });

  workerCommand
    .command('create <name>')
    .description('Create a worker folder with a starter config.json')
    .action((name) => {
      try {
        const createdConfigPath: Cli_Commands_Worker_RegisterWorkerCommand_CreatedConfigPath = createWorkerFolder(name);

        Logger.info(getCreatedWorkerFolderMessage(name, createdConfigPath));
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('migrate [target]')
    .description(`Move old config files into a worker folder (default: "${DEFAULT_WORKER_FOLDER}")`)
    .action((target) => {
      try {
        const targetFolder: Cli_Commands_Worker_RegisterWorkerCommand_TargetFolder = (typeof target === 'string' && target.trim() !== '') ? target.trim() : DEFAULT_WORKER_FOLDER;
        const migrateResult: Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult = migrateLegacyRootConfig(targetFolder);

        if (migrateResult['moved'].length > 0) {
          Logger.info(`Moved ${migrateResult['moved'].join(', ')} into "${migrateResult['targetPath']}".`);
        }

        if (migrateResult['skipped'].length > 0) {
          Logger.warn(getMigrateSkippedMessage(migrateResult));
        }

        if (migrateResult['moved'].length === 0 && migrateResult['skipped'].length === 0) {
          Logger.info('No old config files found to move.');
        }
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('rename <old> <new>')
    .description('Rename a worker folder')
    .action((oldName, newName) => {
      try {
        const newDir: Cli_Commands_Worker_RegisterWorkerCommand_NewDir = renameWorkerFolder(oldName, newName);

        Logger.info(`Renamed worker folder "${oldName}" to "${newName}" at "${newDir}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  workerCommand
    .command('delete <name>')
    .description('Delete a worker folder and its files, including its .env')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (name, options) => {
      try {
        assertValidWorkerFolderName(name);

        const targetDir: Cli_Commands_Worker_RegisterWorkerCommand_TargetDir = Bootstrap.getConfigSubdirPath(APP_NAME, name);

        if (existsSync(targetDir) === false) {
          throw new Error(`Worker folder "${name}" does not exist.`);
        }

        const confirmed: Cli_Commands_Worker_RegisterWorkerCommand_Confirmed = options['yes'] === true;

        if (confirmed === false) {
          if (process.stdin.isTTY !== true) {
            throw new Error(`Refusing to delete worker folder "${name}" without "--yes" in non-interactive mode.`);
          }

          const deleteActiveDir: Cli_Commands_Worker_RegisterWorkerCommand_DeleteActiveDir = findActiveConfigDir();
          const inUse: Cli_Commands_Worker_RegisterWorkerCommand_InUse = deleteActiveDir !== undefined && resolve(deleteActiveDir) === resolve(targetDir);
          const cancelState: Cli_Commands_Worker_RegisterWorkerCommand_CancelState = { cancelled: false };
          const answer: Cli_Commands_Worker_RegisterWorkerCommand_Answer = await prompts({
            type: 'confirm',
            name: 'confirmed',
            message: getDeleteWorkerFolderPrompt(name, inUse),
            initial: false,
          }, {
            onCancel: () => {
              Reflect.set(cancelState, 'cancelled', true);

              return false;
            },
          });

          if (cancelState['cancelled'] === true || answer['confirmed'] !== true) {
            Logger.warn('Deletion cancelled.');

            return;
          }
        }

        deleteWorkerFolder(name);

        Logger.info(`Deleted worker folder "${name}".`);
      } catch (error) {
        Logger.error((error instanceof Error) ? error['message'] : String(error));
        process.exitCode = 1;
      }

      return;
    });

  return workerCommand;
}

export {
  attachConfigOptions,
  registerWorkerCommand,
  resolveCommandConfig,
};
