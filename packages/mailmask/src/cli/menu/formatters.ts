import { ZodError } from 'zod';

import { describeAliasStatus } from '../commands/alias.js';
import { describePhoneAliasStatus } from '../commands/phone-alias.js';

import type {
  Cli_Menu_Formatters_FormatAliasAddress_Address,
  Cli_Menu_Formatters_FormatAliasAddress_BaseDomain,
  Cli_Menu_Formatters_FormatAliasAddress_Returns,
  Cli_Menu_Formatters_FormatAliasChoice_Alias,
  Cli_Menu_Formatters_FormatAliasChoice_BaseDomain,
  Cli_Menu_Formatters_FormatAliasChoice_LabelSuffix,
  Cli_Menu_Formatters_FormatAliasChoice_Now,
  Cli_Menu_Formatters_FormatAliasChoice_Returns,
  Cli_Menu_Formatters_FormatAliasChoice_Status,
  Cli_Menu_Formatters_FormatAliasIdentifier_Identifier,
  Cli_Menu_Formatters_FormatAliasIdentifier_Label,
  Cli_Menu_Formatters_FormatAliasIdentifier_Returns,
  Cli_Menu_Formatters_FormatErrorMessage_Error,
  Cli_Menu_Formatters_FormatErrorMessage_Returns,
  Cli_Menu_Formatters_FormatPhoneAliasChoice_LabelSuffix,
  Cli_Menu_Formatters_FormatPhoneAliasChoice_Now,
  Cli_Menu_Formatters_FormatPhoneAliasChoice_PhoneAlias,
  Cli_Menu_Formatters_FormatPhoneAliasChoice_Returns,
  Cli_Menu_Formatters_FormatPhoneAliasChoice_Status,
  Cli_Menu_Formatters_SuggestChoices_Choices,
  Cli_Menu_Formatters_SuggestChoices_Input,
  Cli_Menu_Formatters_SuggestChoices_Query,
  Cli_Menu_Formatters_SuggestChoices_Returns,
} from '../../types/cli/menu/formatters.d.ts';

/**
 * CLI - Menu - Formatters - No Custom Domain Alias Notice.
 *
 * Shown wherever email aliases are created or listed without a custom domain, so
 * the user learns why they can't receive mail and how to fix it.
 *
 * @since 1.3.0
 */
const NO_CUSTOM_DOMAIN_ALIAS_NOTICE = 'Email aliases need a base domain on Cloudflare with Email Routing, so they can\'t receive mail yet. Set one with "npx mailmask settings edit --base-domain <domain>" or under Settings in the menu, then deploy.';

/**
 * CLI - Menu - Formatters - Format Alias Address.
 *
 * Joins an alias with the custom domain, or shows the alias alone when no custom
 * domain is set, so no output ever reads "alias@undefined".
 *
 * @param {Cli_Menu_Formatters_FormatAliasAddress_Address}    address    - Address.
 * @param {Cli_Menu_Formatters_FormatAliasAddress_BaseDomain} baseDomain - Base domain.
 *
 * @returns {Cli_Menu_Formatters_FormatAliasAddress_Returns}
 *
 * @since 1.3.0
 */
function formatAliasAddress(address: Cli_Menu_Formatters_FormatAliasAddress_Address, baseDomain: Cli_Menu_Formatters_FormatAliasAddress_BaseDomain): Cli_Menu_Formatters_FormatAliasAddress_Returns {
  return (baseDomain === undefined || baseDomain === '') ? address : `${address}@${baseDomain}`;
}

/**
 * CLI - Menu - Formatters - Format Alias Choice.
 *
 * Formats an email alias for the interactive modify picker so the user sees
 * the full email, destination, status, and label (and can filter by label).
 *
 * @param {Cli_Menu_Formatters_FormatAliasChoice_Alias}      alias      - Alias.
 * @param {Cli_Menu_Formatters_FormatAliasChoice_BaseDomain} baseDomain - Base domain.
 * @param {Cli_Menu_Formatters_FormatAliasChoice_Now}        now        - Now.
 *
 * @returns {Cli_Menu_Formatters_FormatAliasChoice_Returns}
 *
 * @since 1.3.0
 */
function formatAliasChoice(alias: Cli_Menu_Formatters_FormatAliasChoice_Alias, baseDomain: Cli_Menu_Formatters_FormatAliasChoice_BaseDomain, now: Cli_Menu_Formatters_FormatAliasChoice_Now): Cli_Menu_Formatters_FormatAliasChoice_Returns {
  const status: Cli_Menu_Formatters_FormatAliasChoice_Status = describeAliasStatus(alias, now);
  const labelSuffix: Cli_Menu_Formatters_FormatAliasChoice_LabelSuffix = (alias['label'] !== undefined) ? `  ${alias['label']}` : '';

  return `${formatAliasAddress(alias['address'], baseDomain)} -> ${alias['destination']} [${status}]${labelSuffix}`;
}

/**
 * CLI - Menu - Formatters - Format Phone Alias Choice.
 *
 * Formats a phone alias for the interactive modify picker so the user sees
 * the number, destination, status, and label (and can filter by label).
 *
 * @param {Cli_Menu_Formatters_FormatPhoneAliasChoice_PhoneAlias} phoneAlias - Phone alias.
 * @param {Cli_Menu_Formatters_FormatPhoneAliasChoice_Now}        now        - Now.
 *
 * @returns {Cli_Menu_Formatters_FormatPhoneAliasChoice_Returns}
 *
 * @since 1.3.0
 */
function formatPhoneAliasChoice(phoneAlias: Cli_Menu_Formatters_FormatPhoneAliasChoice_PhoneAlias, now: Cli_Menu_Formatters_FormatPhoneAliasChoice_Now): Cli_Menu_Formatters_FormatPhoneAliasChoice_Returns {
  const status: Cli_Menu_Formatters_FormatPhoneAliasChoice_Status = describePhoneAliasStatus(phoneAlias, now);
  const labelSuffix: Cli_Menu_Formatters_FormatPhoneAliasChoice_LabelSuffix = (phoneAlias['label'] !== undefined) ? `  ${phoneAlias['label']}` : '';

  return `${phoneAlias['number']} -> ${phoneAlias['destination']} [${status}]${labelSuffix}`;
}

/**
 * CLI - Menu - Formatters - Format Alias Identifier.
 *
 * Formats an alias or phone alias identifier for post-action confirmations,
 * appending the label in parentheses when present.
 *
 * @param {Cli_Menu_Formatters_FormatAliasIdentifier_Identifier} identifier - Identifier.
 * @param {Cli_Menu_Formatters_FormatAliasIdentifier_Label}      label      - Label.
 *
 * @returns {Cli_Menu_Formatters_FormatAliasIdentifier_Returns}
 *
 * @since 1.3.0
 */
function formatAliasIdentifier(identifier: Cli_Menu_Formatters_FormatAliasIdentifier_Identifier, label: Cli_Menu_Formatters_FormatAliasIdentifier_Label): Cli_Menu_Formatters_FormatAliasIdentifier_Returns {
  return (label !== undefined) ? `"${identifier}" (${label})` : `"${identifier}"`;
}

/**
 * CLI - Menu - Formatters - Suggest Choices.
 *
 * Filters autocomplete prompt choices by case-insensitive substring match so
 * typing a label, destination, or partial number matches anywhere in the title.
 *
 * @param {Cli_Menu_Formatters_SuggestChoices_Input}   input   - Input.
 * @param {Cli_Menu_Formatters_SuggestChoices_Choices} choices - Choices.
 *
 * @returns {Cli_Menu_Formatters_SuggestChoices_Returns}
 *
 * @since 1.3.0
 */
async function suggestChoices(input: Cli_Menu_Formatters_SuggestChoices_Input, choices: Cli_Menu_Formatters_SuggestChoices_Choices): Cli_Menu_Formatters_SuggestChoices_Returns {
  const query: Cli_Menu_Formatters_SuggestChoices_Query = input.trim().toLowerCase();

  if (query === '') {
    return choices;
  }

  return choices.filter((choice) => choice['title'].toLowerCase().includes(query) === true);
}

/**
 * CLI - Menu - Formatters - Format Error Message.
 *
 * Formats validation and runtime errors for terminal display, turning ZodError
 * issue lists into readable messages instead of raw JSON arrays.
 *
 * @param {Cli_Menu_Formatters_FormatErrorMessage_Error} error - Error.
 *
 * @returns {Cli_Menu_Formatters_FormatErrorMessage_Returns}
 *
 * @since 1.3.0
 */
function formatErrorMessage(error: Cli_Menu_Formatters_FormatErrorMessage_Error): Cli_Menu_Formatters_FormatErrorMessage_Returns {
  if (error instanceof ZodError) {
    return error['issues'].map((issue) => issue['message']).join('; ');
  }

  if (error instanceof Error) {
    return error['message'];
  }

  return String(error);
}

export {
  formatAliasAddress,
  formatAliasChoice,
  formatAliasIdentifier,
  formatErrorMessage,
  formatPhoneAliasChoice,
  NO_CUSTOM_DOMAIN_ALIAS_NOTICE,
  suggestChoices,
};
