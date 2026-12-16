import type { z } from 'zod';

import type { Lib_Schema_NotifierConfig, Lib_Schema_SettingsConfig } from '../../lib/schema.d.ts';

/**
 * Tests - Lib - Schema - Alias Schema - Validates Addresses Expiry And Sender Rules.
 *
 * @since 0.0.1
 */
export type Tests_Lib_Schema_AliasSchema_ValidatesAddressesExpiryAndSenderRules_Result = z.ZodSafeParseResult<unknown>;

/**
 * Tests - Lib - Schema - Notifier Schema - Requires Https And Ntfy Tokens.
 *
 * @since 0.0.1
 */
export type Tests_Lib_Schema_NotifierSchema_RequiresHttpsAndNtfyTokens_Result = z.ZodSafeParseResult<unknown>;

/**
 * Tests - Lib - Schema - Notifier Schema - Validates Every Supported Type.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Schema_NotifierSchema_ValidatesEverySupportedType_Notifier = Lib_Schema_NotifierConfig & {};

export type Tests_Lib_Schema_NotifierSchema_ValidatesEverySupportedType_Notifiers = Tests_Lib_Schema_NotifierSchema_ValidatesEverySupportedType_Notifier[];

/**
 * Tests - Lib - Schema - Settings Schema - Treats A Missing Or Empty Base Domain As No Custom Domain.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Schema_SettingsSchema_TreatsAMissingOrEmptyBaseDomainAsNoCustomDomain_Settings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };
