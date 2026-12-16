import type prompts from 'prompts';

/**
 * CLI - Menu - Worker Folders - Ask Prompts.
 *
 * @since 1.3.0
 */
export type Cli_Menu_WorkerFolders_AskPrompts_Questions = prompts.PromptObject<string> | prompts.PromptObject<string>[];

export type Cli_Menu_WorkerFolders_AskPrompts_Returns = Promise<prompts.Answers<string> | undefined>;

export type Cli_Menu_WorkerFolders_AskPrompts_CancelState_Cancelled = boolean;

export type Cli_Menu_WorkerFolders_AskPrompts_CancelState = {
  cancelled: Cli_Menu_WorkerFolders_AskPrompts_CancelState_Cancelled;
};

export type Cli_Menu_WorkerFolders_AskPrompts_Result = prompts.Answers<string>;

/**
 * CLI - Menu - Worker Folders - Get Worker Config Choices.
 *
 * @since 1.3.0
 */
export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigDirs = string[];

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_CurrentConfigPath = string;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoiceTitle = string;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoiceValue = string;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoice = {
  title: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoiceTitle;
  value: Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoiceValue;
};

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Returns = Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ReturnsChoice[];

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_ConfigPath = string;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_FolderName = string | undefined;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Label = string;

export type Cli_Menu_WorkerFolders_GetWorkerConfigChoices_Current = boolean;

/**
 * CLI - Menu - Worker Folders - Manage Worker Folders.
 *
 * @since 1.3.0
 */
export type Cli_Menu_WorkerFolders_ManageWorkerFolders_ActiveConfigPath = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Returns = Promise<string | undefined>;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_LegacyPresent = boolean;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_ActionChoice = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Action = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetAnswer = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_Moved = string[];

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_Skipped = string[];

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_TargetPath = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_TakenEntries = string[];

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Result = {
  moved: Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_Moved;
  skipped: Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_Skipped;
  targetPath: Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_TargetPath;
  takenEntries: Cli_Menu_WorkerFolders_ManageWorkerFolders_Result_TakenEntries;
};

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_MigratedConfig = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_Folders = string[];

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_PickFolder = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_OldFolderDir = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_OldName = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_NewNameAnswer = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_CandidateDir = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_NewName = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_NewDir = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_RenamedConfig = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_DeletePickFolder = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetFolderDir = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_TargetName = string;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_ConfirmAnswer = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_RemainingConfigs = string[];

export type Cli_Menu_WorkerFolders_ManageWorkerFolders_NextConfigPath = string;

/**
 * CLI - Menu - Worker Folders - Pick Or Create Worker Config.
 *
 * @since 1.3.0
 */
export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_ConfigDirs = string[];

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CurrentConfigPath = string;

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Returns = Promise<string | undefined>;

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_Pick = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_FolderAnswer = prompts.Answers<string> | undefined;

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CandidateConfig = string;

export type Cli_Menu_WorkerFolders_PickOrCreateWorkerConfig_CreatedPath = string;

/**
 * CLI - Menu - Worker Folders - Resolve Interactive Config Path.
 *
 * @since 1.3.0
 */
export type Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ExplicitConfig = string | undefined;

export type Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_ConfigDirs = string[] | undefined;

export type Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Returns = Promise<string | undefined>;

export type Cli_Menu_WorkerFolders_ResolveInteractiveConfigPath_Discovered = string[];
