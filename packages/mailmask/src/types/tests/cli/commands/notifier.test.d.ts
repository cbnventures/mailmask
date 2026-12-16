import type { MockInstance } from 'vitest';

import type { Cli_Commands_Notifier_UpdateNotifier_Updates } from '../../../cli/commands/notifier.d.ts';
import type {
  Lib_Schema_ConfigSchema,
  Lib_Schema_NotifierConfig,
} from '../../../lib/schema.d.ts';

/**
 * Tests - CLI - Commands - Notifier.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Notifier_TestConfigPath = string;

export type Tests_Cli_Commands_Notifier_BaseConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_Notifier_Notifier = Lib_Schema_NotifierConfig & {};

export type Tests_Cli_Commands_Notifier_Notifiers = Tests_Cli_Commands_Notifier_Notifier[];

/**
 * Tests - CLI - Commands - Notifier - Notifier Commands.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Notifier_NotifierCommands_ConfigJson = string;

/**
 * Tests - CLI - Commands - Notifier - Notifier Commands - Adds Lists Tests And Removes Every Notifier Type.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Notifier_NotifierCommands_AddsListsTestsAndRemovesEveryNotifierType_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Notifier_NotifierCommands_AddsListsTestsAndRemovesEveryNotifierType_HttpNotifier = Lib_Schema_NotifierConfig & {};

export type Tests_Cli_Commands_Notifier_NotifierCommands_AddsListsTestsAndRemovesEveryNotifierType_HttpNotifiers = Tests_Cli_Commands_Notifier_NotifierCommands_AddsListsTestsAndRemovesEveryNotifierType_HttpNotifier[];

/**
 * Tests - CLI - Commands - Notifier - Notifier Commands - Rejects Duplicate Names Missing Names And Failed Test Requests.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Notifier_NotifierCommands_RejectsDuplicateNamesMissingNamesAndFailedTestRequests_Returns = void;

/**
 * Tests - CLI - Commands - Notifier - Notifier Commands - Rejects Type Mutation Prototype Keys And Inapplicable Clears And Clears Empty Apprise Urls.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Notifier_NotifierCommands_RejectsTypeMutationPrototypeKeysAndInapplicableClearsAndClearsEmptyAppriseUrls_TypeMutation = { [Key in keyof Cli_Commands_Notifier_UpdateNotifier_Updates]: Cli_Commands_Notifier_UpdateNotifier_Updates[Key] };

export type Tests_Cli_Commands_Notifier_NotifierCommands_RejectsTypeMutationPrototypeKeysAndInapplicableClearsAndClearsEmptyAppriseUrls_PrototypeMutation = { [Key in keyof Cli_Commands_Notifier_UpdateNotifier_Updates]: Cli_Commands_Notifier_UpdateNotifier_Updates[Key] };

/**
 * Tests - CLI - Commands - Notifier - Notifier Commands - Updates Notifiers And Validates Adapter Fields.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Notifier_NotifierCommands_UpdatesNotifiersAndValidatesAdapterFields_UpdatedApprise = Lib_Schema_NotifierConfig & {};

export type Tests_Cli_Commands_Notifier_NotifierCommands_UpdatesNotifiersAndValidatesAdapterFields_UpdatedWebhook = Lib_Schema_NotifierConfig & {};
