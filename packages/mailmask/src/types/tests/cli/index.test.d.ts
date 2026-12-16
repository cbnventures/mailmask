import type { Mock, MockInstance } from 'vitest';

import type { Cli_Menu_Interactive_InteractiveMenu_Options, Cli_Menu_Interactive_InteractiveMenu_Returns } from '../../cli/menu/interactive.d.ts';
import type {
  Lib_Schema_AliasConfig,
  Lib_Schema_DestinationConfig,
  Lib_Schema_NotifierConfig,
  Lib_Schema_PhoneProviderConfig,
  Lib_Schema_SettingsConfig,
} from '../../lib/schema.d.ts';
import type {
  Lib_Telnyx_Runner_SearchNumbers_Provider,
  Lib_Telnyx_Runner_SearchNumbers_Returns,
  Lib_Telnyx_Runner_SearchNumbers_Search,
} from '../../lib/telnyx.d.ts';

/**
 * Tests - CLI - CLI Menu Interactive JS.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CliMenuInteractiveJs_InteractiveMenuMock = Mock<(options: Cli_Menu_Interactive_InteractiveMenu_Options) => Cli_Menu_Interactive_InteractiveMenu_Returns>;

/**
 * Tests - CLI - Create Program.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_TempRoot = string;

export type Tests_Cli_Index_CreateProgram_ConfigHome = string;

export type Tests_Cli_Index_CreateProgram_WorkDir = string;

export type Tests_Cli_Index_CreateProgram_PreviousXdgConfigHome = string | undefined;

export type Tests_Cli_Index_CreateProgram_PreviousAppData = string | undefined;

export type Tests_Cli_Index_CreateProgram_CwdSpy = MockInstance<() => string> | undefined;

/**
 * Tests - CLI - Index - Create Program - Adds The Worker Folder To Deploy Hints.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_AlphaConfig = string;

export type Tests_Cli_Index_CreateProgram_AddsTheWorkerFolderToDeployHints_CustomConfigPath = string;

/**
 * Tests - CLI - Create Program - Explains Aliases And Settings Without A Custom Domain.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_ConfigPath = string;

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_StdoutSpy = MockInstance<typeof process.stdout.write>;

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_SavedSettingsBaseDomain = string | undefined;

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_SavedSettings = {
  base_domain?: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_SavedSettingsBaseDomain;
};

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Saved = {
  settings: Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_SavedSettings;
};

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Output = string;

export type Tests_Cli_Index_CreateProgram_ExplainsAliasesAndSettingsWithoutACustomDomain_Messages = string[];

/**
 * Tests - CLI - Create Program - Hands The Bare Command To The Interactive Menu.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_HandsTheBareCommandToTheInteractiveMenu_DefaultConfigPath = string;

/**
 * Tests - CLI - Create Program - Keeps Config And Worker Options On Other Subcommands.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CustomConfigPath = string;

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_StdoutSpy = MockInstance<typeof process.stdout.write>;

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CaseArgs = string[];

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CaseWorkerName = string;

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Case = {
  args: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CaseArgs;
  workerName: Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_CaseWorkerName;
};

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Cases = Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Case[];

export type Tests_Cli_Index_CreateProgram_KeepsConfigAndWorkerOptionsOnOtherSubcommands_Output = string;

/**
 * Tests - CLI - Create Program - Manages Resources Through Direct Commands.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_ConfigPath = string;

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_StdoutSpy = MockInstance<typeof process.stdout.write>;

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_PublicKey = string;

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_CommandLine = string[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_CommandLines = Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_CommandLine[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedDestinations = Lib_Schema_DestinationConfig[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedAliases = Lib_Schema_AliasConfig[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedNotifiers = Lib_Schema_NotifierConfig[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedPhoneProviders = Lib_Schema_PhoneProviderConfig[];

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedSettings = Lib_Schema_SettingsConfig;

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Saved = {
  destinations: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedDestinations;
  aliases: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedAliases;
  notifiers: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedNotifiers;
  phone_providers: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedPhoneProviders;
  settings: Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_SavedSettings;
};

export type Tests_Cli_Index_CreateProgram_ManagesResourcesThroughDirectCommands_Output = string;

/**
 * Tests - CLI - Create Program - Reads Short C After Phone Search As The Country.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_CustomConfigPath = string;

export type Tests_Cli_Index_CreateProgram_ReadsShortCAfterPhoneSearchAsTheCountry_SearchSpy = MockInstance<(provider: Lib_Telnyx_Runner_SearchNumbers_Provider, search: Lib_Telnyx_Runner_SearchNumbers_Search) => Lib_Telnyx_Runner_SearchNumbers_Returns>;

/**
 * Tests - CLI - Create Program - Rejects Invalid Direct Commands.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ConfigPath = string;

export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_ErrorSpy = MockInstance;

export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLineArgs = string[];

export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLineMessage = string;

export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLine = {
  args: Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLineArgs;
  message: Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLineMessage;
};

export type Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLines = Tests_Cli_Index_CreateProgram_RejectsInvalidDirectCommands_CommandLine[];

/**
 * Tests - CLI - Create Program - Reports Failures Through The Exit Code.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ConfigPath = string;

export type Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ErrorSpy = MockInstance;

export type Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_PreviousExitCode = typeof process.exitCode;

export type Tests_Cli_Index_CreateProgram_ReportsFailuresThroughTheExitCode_ValidConfigPath = string;

/**
 * Tests - CLI - Run CLI.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_RunCli_Args = string[];

export type Tests_Cli_Index_RunCli_Returns = Promise<void>;

/**
 * Tests - CLI - Write Test Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Index_WriteTestConfig_ConfigPath = string;

export type Tests_Cli_Index_WriteTestConfig_WorkerName = string;

export type Tests_Cli_Index_WriteTestConfig_ProviderName = string;

export type Tests_Cli_Index_WriteTestConfig_Returns = void;
