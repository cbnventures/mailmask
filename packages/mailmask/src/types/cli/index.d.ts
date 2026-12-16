import type { Command, Option } from 'commander';

import type {
  Lib_Schema_AliasConfig,
  Lib_Schema_DestinationConfig,
  Lib_Schema_NotifierConfig,
  Lib_Schema_PhoneAliasConfig,
  Lib_Schema_PhoneProviderConfig,
  Lib_Schema_SettingsConfig,
} from '../lib/schema.d.ts';
import type { Shared_PhoneAvailableNumber } from '../shared.d.ts';
import type { Cli_Commands_Alias_UpdateAlias_Updates } from './commands/alias.d.ts';
import type { Cli_Commands_Destination_UpdateDestination_Updates } from './commands/destination.d.ts';
import type { Cli_Commands_Notifier_UpdateNotifier_Updates } from './commands/notifier.d.ts';
import type { Cli_Commands_PhoneAlias_UpdatePhoneAlias_Updates } from './commands/phone-alias.d.ts';
import type { Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates } from './commands/phone-provider.d.ts';
import type { Cli_Commands_Settings_UpdateSettings_Updates } from './commands/settings.d.ts';
import type { Cli_Commands_Validate_ValidateConfig_Returns } from './commands/validate.d.ts';

/**
 * CLI - Create Program.
 *
 * @since 1.3.0
 */
export type Cli_Index_CreateProgram_Returns = Command;

export type Cli_Index_CreateProgram_Program = Command;

export type Cli_Index_CreateProgram_ConfigPath = string;

export type Cli_Index_CreateProgram_AliasCommand = Command;

export type Cli_Index_CreateProgram_AliasStyleOption = Option;

export type Cli_Index_CreateProgram_Alias = { [Key in keyof Lib_Schema_AliasConfig]: Lib_Schema_AliasConfig[Key] };

export type Cli_Index_CreateProgram_Settings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };

export type Cli_Index_CreateProgram_AliasLabelSuffix = string;

export type Cli_Index_CreateProgram_ListSettings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };

export type Cli_Index_CreateProgram_Now = number;

export type Cli_Index_CreateProgram_AliasUpdates = { [Key in keyof Cli_Commands_Alias_UpdateAlias_Updates]: Cli_Commands_Alias_UpdateAlias_Updates[Key] };

export type Cli_Index_CreateProgram_UpdatedAlias = { [Key in keyof Lib_Schema_AliasConfig]: Lib_Schema_AliasConfig[Key] };

export type Cli_Index_CreateProgram_ExpiresAt = string | undefined;

export type Cli_Index_CreateProgram_RemovedAliasLabel = string | undefined;

export type Cli_Index_CreateProgram_DestinationCommand = Command;

export type Cli_Index_CreateProgram_AddedDestinationName = string;

export type Cli_Index_CreateProgram_AddedDestinationEmail = string;

export type Cli_Index_CreateProgram_DestinationUpdates = { [Key in keyof Cli_Commands_Destination_UpdateDestination_Updates]: Cli_Commands_Destination_UpdateDestination_Updates[Key] };

export type Cli_Index_CreateProgram_UpdatedDestination = { [Key in keyof Lib_Schema_DestinationConfig]: Lib_Schema_DestinationConfig[Key] };

export type Cli_Index_CreateProgram_DestinationPhoneEmail = string | undefined;

export type Cli_Index_CreateProgram_DestinationPhoneEmailSuffix = string;

export type Cli_Index_CreateProgram_RemovedDestinationEmail = string | undefined;

export type Cli_Index_CreateProgram_RemovedDestinationEmailSuffix = string;

export type Cli_Index_CreateProgram_NotifierCommand = Command;

export type Cli_Index_CreateProgram_NotifierUpdates = { [Key in keyof Cli_Commands_Notifier_UpdateNotifier_Updates]: Cli_Commands_Notifier_UpdateNotifier_Updates[Key] };

export type Cli_Index_CreateProgram_UpdatedNotifier = Lib_Schema_NotifierConfig & {};

export type Cli_Index_CreateProgram_PhoneCommand = Command;

export type Cli_Index_CreateProgram_PhoneProviderCommand = Command;

export type Cli_Index_CreateProgram_DestinationCountry = string;

export type Cli_Index_CreateProgram_DestinationCountries = Cli_Index_CreateProgram_DestinationCountry[] | undefined;

export type Cli_Index_CreateProgram_PhoneProviderUpdates = { [Key in keyof Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates]: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates[Key] };

export type Cli_Index_CreateProgram_UpdatedPhoneProvider = Lib_Schema_PhoneProviderConfig & {};

export type Cli_Index_CreateProgram_ConnectedProvider = string;

export type Cli_Index_CreateProgram_ConnectedProviders = Cli_Index_CreateProgram_ConnectedProvider[];

export type Cli_Index_CreateProgram_AvailableNumbers = Shared_PhoneAvailableNumber[];

export type Cli_Index_CreateProgram_PhoneResult_PhoneAlias = Lib_Schema_PhoneAliasConfig;

export type Cli_Index_CreateProgram_PhoneResult_Status = string;

export type Cli_Index_CreateProgram_PhoneResult = {
  phoneAlias: Cli_Index_CreateProgram_PhoneResult_PhoneAlias;
  status: Cli_Index_CreateProgram_PhoneResult_Status;
};

export type Cli_Index_CreateProgram_PhoneLabelSuffix = string;

export type Cli_Index_CreateProgram_PhoneNow = number;

export type Cli_Index_CreateProgram_PhoneAliasUpdates = { [Key in keyof Cli_Commands_PhoneAlias_UpdatePhoneAlias_Updates]: Cli_Commands_PhoneAlias_UpdatePhoneAlias_Updates[Key] };

export type Cli_Index_CreateProgram_UpdatedPhoneAlias = { [Key in keyof Lib_Schema_PhoneAliasConfig]: Lib_Schema_PhoneAliasConfig[Key] };

export type Cli_Index_CreateProgram_PhoneExpiresAt = string | undefined;

export type Cli_Index_CreateProgram_RemovedPhoneAliasLabel = string | undefined;

export type Cli_Index_CreateProgram_ReleasedPhoneAliasLabel = string | undefined;

export type Cli_Index_CreateProgram_SettingsCommand = Command;

export type Cli_Index_CreateProgram_ShownSettings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };

export type Cli_Index_CreateProgram_SettingsUpdates = { [Key in keyof Cli_Commands_Settings_UpdateSettings_Updates]: Cli_Commands_Settings_UpdateSettings_Updates[Key] };

export type Cli_Index_CreateProgram_Result = { [Key in keyof Cli_Commands_Validate_ValidateConfig_Returns]: Cli_Commands_Validate_ValidateConfig_Returns[Key] };

export type Cli_Index_CreateProgram_Message = string;

/**
 * CLI - Find Alias Label.
 *
 * @since 1.3.0
 */
export type Cli_Index_FindAliasLabel_ConfigPath = string;

export type Cli_Index_FindAliasLabel_Address = string;

export type Cli_Index_FindAliasLabel_Returns = string | undefined;

export type Cli_Index_FindAliasLabel_Alias = Lib_Schema_AliasConfig | undefined;

/**
 * CLI - Find Destination Email.
 *
 * @since 1.3.0
 */
export type Cli_Index_FindDestinationEmail_ConfigPath = string;

export type Cli_Index_FindDestinationEmail_Name = string;

export type Cli_Index_FindDestinationEmail_Returns = string | undefined;

export type Cli_Index_FindDestinationEmail_Destination = Lib_Schema_DestinationConfig | undefined;

/**
 * CLI - Find Phone Alias Label.
 *
 * @since 1.3.0
 */
export type Cli_Index_FindPhoneAliasLabel_ConfigPath = string;

export type Cli_Index_FindPhoneAliasLabel_Number = string;

export type Cli_Index_FindPhoneAliasLabel_Returns = string | undefined;

export type Cli_Index_FindPhoneAliasLabel_PhoneAlias = Lib_Schema_PhoneAliasConfig | undefined;

/**
 * CLI - Is Direct Execution.
 *
 * @since 1.3.0
 */
export type Cli_Index_IsDirectExecution_Returns = boolean;

export type Cli_Index_IsDirectExecution_ModuleRealPath = string;

export type Cli_Index_IsDirectExecution_EntryRealPath = string;

/**
 * CLI - Main.
 *
 * @since 0.0.1
 */
export type Cli_Index_Main_Argv = string[];

export type Cli_Index_Main_Returns = Promise<void>;

export type Cli_Index_Main_ConfigDirs = string[];

export type Cli_Index_Main_Program = Command;

/**
 * CLI - Parse Boolean Option.
 *
 * @since 1.3.0
 */
export type Cli_Index_ParseBooleanOption_Value = string;

export type Cli_Index_ParseBooleanOption_FlagName = string;

export type Cli_Index_ParseBooleanOption_Returns = boolean;

export type Cli_Index_ParseBooleanOption_Normalized = string;

/**
 * CLI - Split Senders.
 *
 * @since 0.0.1
 */
export type Cli_Index_SplitSenders_Value = string | undefined;

export type Cli_Index_SplitSenders_Sender = string;

export type Cli_Index_SplitSenders_Returns = Cli_Index_SplitSenders_Sender[] | undefined;
