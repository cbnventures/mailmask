import type prompts from 'prompts';
import type { Mock } from 'vitest';

import type {
  Lib_Schema_ConfigSchema,
  Lib_Schema_NotifierConfig,
  Lib_Schema_PhoneAliasConfig,
} from '../../../lib/schema.d.ts';

/**
 * Tests - CLI - Menu - Interactive - Asked Messages.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_AskedMessages_Returns = string[];

/**
 * Tests - CLI - Menu - Interactive - CLI Commands Deploy JS.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_CliCommandsDeployJs_DeployMock = Mock<(configPath: string, interactive?: boolean) => Promise<void>>;

/**
 * Tests - CLI - Menu - Interactive - Edit Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_EditConfig_ConfigPath = string;

export type Tests_Cli_Menu_Interactive_EditConfig_Edit = (config: Tests_Cli_Menu_Interactive_EditConfig_Config) => void;

export type Tests_Cli_Menu_Interactive_EditConfig_Returns = void;

export type Tests_Cli_Menu_Interactive_EditConfig_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_SavedKeys = string[];

export type Tests_Cli_Menu_Interactive_InteractiveMenu_TempRoot = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ConfigHome = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_WorkDir = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_OriginalEnv = Map<string, string | undefined>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_LeftoverAnswers = unknown[];

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ConfigPath = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseLabel = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCasePick = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseAnswers = string[];

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseExpected = Lib_Schema_NotifierConfig;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseRequired = Record<string, string>;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCase = {
  label: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseLabel;
  pick: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCasePick;
  answers: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseAnswers;
  expected: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseExpected;
  required: Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCaseRequired;
};

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCases = Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_NotifierCase[];

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Adds A Phone Alias With A Number The Account Already Has.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_AddsAPhoneAliasWithANumberTheAccountAlreadyHas_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Adds Destinations With And Without A Phone Number.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_AddsDestinationsWithAndWithoutAPhoneNumber_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Adds Ntfy And Reverse Proxy Notifiers.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_AddsNtfyAndReverseProxyNotifiers_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Adds Telnyx And Plivo Providers And Checks Their Credentials.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_AddsTelnyxAndPlivoProvidersAndChecksTheirCredentials_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Asks For A Phone Provider And A Phone Destination Before Adding A Phone Alias.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_AsksForAPhoneProviderAndAPhoneDestinationBeforeAddingAPhoneAlias_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Buys Nothing When The Purchase Is Declined The Search Is Empty Or The Flow Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_BuysNothingWhenThePurchaseIsDeclinedTheSearchIsEmptyOrTheFlowIsCancelled_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Changes Nothing When An Alias Edit Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAnAliasEditIsCancelled_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Changes Nothing When A Phone Alias Edit Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ChangesNothingWhenAPhoneAliasEditIsCancelled_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Clears The Base Domain And Explains Aliases Without A Custom Domain.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ClearsTheBaseDomainAndExplainsAliasesWithoutACustomDomain_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Creates Word Random And Custom Aliases With Their Options.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_CreatesWordRandomAndCustomAliasesWithTheirOptions_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Edits An Alias Label Address And Destination.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsAnAliasLabelAddressAndDestination_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Edits A Phone Alias Label Destination State Expiry And Sender Rules.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsAPhoneAliasLabelDestinationStateExpiryAndSenderRules_PhoneAlias = Lib_Schema_PhoneAliasConfig | undefined;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Edits A Plivo Provider And Keeps The Auth Token When Left Empty.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsAPlivoProviderAndKeepsTheAuthTokenWhenLeftEmpty_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Edits A Telnyx Provider And Keeps The API Key When Left Empty.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsATelnyxProviderAndKeepsTheAPIKeyWhenLeftEmpty_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Edits Label.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EditsLabel_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Enables Disables Re Dates And Sets Sender Rules On An Alias.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_EnablesDisablesReDatesAndSetsSenderRulesOnAnAlias_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Keeps The Current Worker When Switching Or Managing Folders Is Backed Out.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_KeepsTheCurrentWorkerWhenSwitchingOrManagingFoldersIsBackedOut_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Keeps The Phone Alias When The Provider Refuses The Release.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_KeepsThePhoneAliasWhenTheProviderRefusesTheRelease_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Keeps The Saved Telnyx API Key When The Field Is Left Empty.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_KeepsTheSavedTelnyxAPIKeyWhenTheFieldIsLeftEmpty_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Leaves Destinations Alone When An Edit Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesDestinationsAloneWhenAnEditIsCancelled_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Leaves Notifiers Alone When An Edit Is Cancelled Or Clashes.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesNotifiersAloneWhenAnEditIsCancelledOrClashes_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Leaves Providers Alone When An Edit Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesProvidersAloneWhenAnEditIsCancelled_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Leaves Settings Alone When Cancelled Or Invalid.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LeavesSettingsAloneWhenCancelledOrInvalid_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Lists Aliases With Their Destination Status And Label.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ListsAliasesWithTheirDestinationStatusAndLabel_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Lists And Removes Notifiers.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ListsAndRemovesNotifiers_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Lists Phone Aliases With Their Destination Status And Label.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ListsPhoneAliasesWithTheirDestinationStatusAndLabel_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Lists Phone Providers And Skips Empty Lists.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ListsPhoneProvidersAndSkipsEmptyLists_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Logs A Failed Action And Keeps The Main Menu Open.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_LogsAFailedActionAndKeepsTheMainMenuOpen_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Opens Each Sub Menu From The Main Menu And Deploys The Active Worker.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_OpensEachSubMenuFromTheMainMenuAndDeploysTheActiveWorker_Before = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Removes An Alias Only After Confirmation.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_RemovesAnAliasOnlyAfterConfirmation_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Removes An Unused Destination And Refuses One Still In Use.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_RemovesAnUnusedDestinationAndRefusesOneStillInUse_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Removes An Unused Phone Provider And Refuses One Still In Use.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_RemovesAnUnusedPhoneProviderAndRefusesOneStillInUse_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Removes Or Releases A Phone Alias Only After Confirmation.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_RemovesOrReleasesAPhoneAliasOnlyAfterConfirmation_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Renames A Destination For Its Aliases And Clears A Phone Number.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_RenamesADestinationForItsAliasesAndClearsAPhoneNumber_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Reports Empty Destination Lists Without Asking.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReportsEmptyDestinationListsWithoutAsking_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Returns Before The Main Menu When No Worker Folder Is Picked.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_AlphaConfig = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_ReturnsBeforeTheMainMenuWhenNoWorkerFolderIsPicked_BetaConfig = string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Saves Trimmed Settings.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_SavesTrimmedSettings_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Searches For And Buys A Number After Confirmation.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_SearchesForAndBuysANumberAfterConfirmation_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Stops Creating An Alias On Cancel A Missing Destination Or A Duplicate Address.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_StopsCreatingAnAliasOnCancelAMissingDestinationOrADuplicateAddress_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Menu Flows - Stops When The Main Menu Is Cancelled.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_MenuFlows_StopsWhenTheMainMenuIsCancelled_Returns = void;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Reloads The Env When Deleting The Current Worker Folder.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_AlphaConfig = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenDeletingTheCurrentWorkerFolder_BetaConfig = string;

/**
 * Tests - CLI - Menu - Interactive - Interactive Menu - Reloads The Env When Switching From Worker A To Worker B.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_AlphaConfig = string;

export type Tests_Cli_Menu_Interactive_InteractiveMenu_ReloadsTheEnvWhenSwitchingFromWorkerAToWorkerB_BetaConfig = string;

/**
 * Tests - CLI - Menu - Interactive - Logged.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_Logged_Level = 'error' | 'info' | 'warn';

export type Tests_Cli_Menu_Interactive_Logged_Returns = string[];

/**
 * Tests - CLI - Menu - Interactive - Printed.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_Printed_Returns = string;

/**
 * Tests - CLI - Menu - Interactive - Prompts.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_Prompts_Actual = typeof prompts;

export type Tests_Cli_Menu_Interactive_Prompts_ModuleDefault = Tests_Cli_Menu_Interactive_Prompts_Actual;

export type Tests_Cli_Menu_Interactive_Prompts_Module = {
  default: Tests_Cli_Menu_Interactive_Prompts_ModuleDefault;
};

export type Tests_Cli_Menu_Interactive_Prompts_Recorder = Mock<(questions: prompts.PromptObject | prompts.PromptObject[], options?: prompts.Options) => Promise<prompts.Answers<string>>>;

/**
 * Tests - CLI - Menu - Interactive - Read Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_ReadConfig_ConfigPath = string;

export type Tests_Cli_Menu_Interactive_ReadConfig_Returns = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Menu - Interactive - Recorded Questions.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_RecordedQuestions_Returns = prompts.PromptObject[];

/**
 * Tests - CLI - Menu - Interactive - Validate Answer.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Menu_Interactive_ValidateAnswer_Name = string;

export type Tests_Cli_Menu_Interactive_ValidateAnswer_Value = string;

export type Tests_Cli_Menu_Interactive_ValidateAnswer_Returns = unknown;

export type Tests_Cli_Menu_Interactive_ValidateAnswer_Question = prompts.PromptObject | undefined;
