import type { Command } from 'commander';
import type prompts from 'prompts';

/**
 * CLI - Commands - Worker - Attach Config Options.
 *
 * @since 1.3.0
 */
export type Cli_Commands_Worker_AttachConfigOptions_Command = Command;

export type Cli_Commands_Worker_AttachConfigOptions_IncludeShortC = boolean;

export type Cli_Commands_Worker_AttachConfigOptions_Returns = Command;

/**
 * CLI - Commands - Worker - Register Worker Command.
 *
 * @since 1.3.0
 */
export type Cli_Commands_Worker_RegisterWorkerCommand_Program = Command;

export type Cli_Commands_Worker_RegisterWorkerCommand_Returns = Command;

export type Cli_Commands_Worker_RegisterWorkerCommand_WorkerCommand = Command;

export type Cli_Commands_Worker_RegisterWorkerCommand_Folders = string[];

export type Cli_Commands_Worker_RegisterWorkerCommand_ListActiveDir = string | undefined;

export type Cli_Commands_Worker_RegisterWorkerCommand_Current = boolean;

export type Cli_Commands_Worker_RegisterWorkerCommand_CurrentNote = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_CreatedConfigPath = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_TargetFolder = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_Moved = string[];

export type Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_Skipped = string[];

export type Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_TargetPath = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_TakenEntries = string[];

export type Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult = {
  moved: Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_Moved;
  skipped: Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_Skipped;
  targetPath: Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_TargetPath;
  takenEntries: Cli_Commands_Worker_RegisterWorkerCommand_MigrateResult_TakenEntries;
};

export type Cli_Commands_Worker_RegisterWorkerCommand_NewDir = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_TargetDir = string;

export type Cli_Commands_Worker_RegisterWorkerCommand_Confirmed = boolean;

export type Cli_Commands_Worker_RegisterWorkerCommand_DeleteActiveDir = string | undefined;

export type Cli_Commands_Worker_RegisterWorkerCommand_InUse = boolean;

export type Cli_Commands_Worker_RegisterWorkerCommand_CancelState_Cancelled = boolean;

export type Cli_Commands_Worker_RegisterWorkerCommand_CancelState = {
  cancelled: Cli_Commands_Worker_RegisterWorkerCommand_CancelState_Cancelled;
};

export type Cli_Commands_Worker_RegisterWorkerCommand_Answer = prompts.Answers<string>;

/**
 * CLI - Commands - Worker - Resolve Command Config.
 *
 * @since 1.3.0
 */
export type Cli_Commands_Worker_ResolveCommandConfig_Options = Record<string, unknown>;

export type Cli_Commands_Worker_ResolveCommandConfig_GlobalOpts = Record<string, unknown>;

export type Cli_Commands_Worker_ResolveCommandConfig_Returns = string;

export type Cli_Commands_Worker_ResolveCommandConfig_ExplicitConfig = string | undefined;

export type Cli_Commands_Worker_ResolveCommandConfig_WorkerFolder = string | undefined;

export type Cli_Commands_Worker_ResolveCommandConfig_ConfigPath = string;

export type Cli_Commands_Worker_ResolveCommandConfig_ConfigDirCount = number;

export type Cli_Commands_Worker_ResolveCommandConfig_FolderName = string | undefined;
