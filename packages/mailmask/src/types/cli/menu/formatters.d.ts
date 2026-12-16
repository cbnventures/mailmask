import type prompts from 'prompts';

import type {
  Lib_Schema_AliasConfig,
  Lib_Schema_PhoneAliasConfig,
} from '../../lib/schema.d.ts';

/**
 * CLI - Menu - Formatters - Format Alias Address.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_FormatAliasAddress_Address = string;

export type Cli_Menu_Formatters_FormatAliasAddress_BaseDomain = string | undefined;

export type Cli_Menu_Formatters_FormatAliasAddress_Returns = string;

/**
 * CLI - Menu - Formatters - Format Alias Choice.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_FormatAliasChoice_Alias = { [Key in keyof Lib_Schema_AliasConfig]: Lib_Schema_AliasConfig[Key] };

export type Cli_Menu_Formatters_FormatAliasChoice_BaseDomain = string | undefined;

export type Cli_Menu_Formatters_FormatAliasChoice_Now = number;

export type Cli_Menu_Formatters_FormatAliasChoice_Returns = string;

export type Cli_Menu_Formatters_FormatAliasChoice_Status = string;

export type Cli_Menu_Formatters_FormatAliasChoice_LabelSuffix = string;

/**
 * CLI - Menu - Formatters - Format Alias Identifier.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_FormatAliasIdentifier_Identifier = string;

export type Cli_Menu_Formatters_FormatAliasIdentifier_Label = string | undefined;

export type Cli_Menu_Formatters_FormatAliasIdentifier_Returns = string;

/**
 * CLI - Menu - Formatters - Format Error Message.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_FormatErrorMessage_Error = unknown;

export type Cli_Menu_Formatters_FormatErrorMessage_Returns = string;

/**
 * CLI - Menu - Formatters - Format Phone Alias Choice.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_FormatPhoneAliasChoice_PhoneAlias = { [Key in keyof Lib_Schema_PhoneAliasConfig]: Lib_Schema_PhoneAliasConfig[Key] };

export type Cli_Menu_Formatters_FormatPhoneAliasChoice_Now = number;

export type Cli_Menu_Formatters_FormatPhoneAliasChoice_Returns = string;

export type Cli_Menu_Formatters_FormatPhoneAliasChoice_Status = string;

export type Cli_Menu_Formatters_FormatPhoneAliasChoice_LabelSuffix = string;

/**
 * CLI - Menu - Formatters - Suggest Choices.
 *
 * @since 1.3.0
 */
export type Cli_Menu_Formatters_SuggestChoices_Input = string;

export type Cli_Menu_Formatters_SuggestChoices_Choice = prompts.Choice;

export type Cli_Menu_Formatters_SuggestChoices_Choices = Cli_Menu_Formatters_SuggestChoices_Choice[];

export type Cli_Menu_Formatters_SuggestChoices_Returns = Promise<Cli_Menu_Formatters_SuggestChoices_Choice[]>;

export type Cli_Menu_Formatters_SuggestChoices_Query = string;
