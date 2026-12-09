import type { MockInstance } from 'vitest';

import type {
  Lib_Schema_PhoneProviderConfig,
  Lib_Schema_PlivoProviderConfig,
  Lib_Schema_TelnyxProviderConfig,
} from '../../lib/schema.d.ts';
import type {
  Shared_PhoneAvailableNumber,
  Shared_PhoneInboundMessage,
  Shared_PhoneOutboundMessage,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Plivo.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_Provider = { [Key in keyof Lib_Schema_PlivoProviderConfig]: Lib_Schema_PlivoProviderConfig[Key] };

export type Tests_Lib_Plivo_WebhookUrl = string;

export type Tests_Lib_Plivo_Nonce = string;

export type Tests_Lib_Plivo_InboundBody = string;

/**
 * Tests - Lib - Plivo - Buy Number - Rents The Number On The Saved Application And Returns Its Status.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_RequestBody = Record<string, unknown>;

/**
 * Tests - Lib - Plivo - Buy Number - Treats A Rental Without A Status As Fulfilled And Reports A Failed Rental.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_RequestBody = Record<string, unknown>;

/**
 * Tests - Lib - Plivo - Check Credentials - Reads The Account And Reports A Rejected Auth Pair.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_CheckCredentials_ReadsTheAccountAndReportsARejectedAuthPair_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Plivo - Connect Numbers - Creates The Application And Links Every Number.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_Connected = Lib_Schema_PhoneProviderConfig & {};

export type Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_ApplicationBody = Record<string, unknown>;

/**
 * Tests - Lib - Plivo - Connect Numbers - Reports Application And Number Link Failures.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ConnectNumbers_ReportsApplicationAndNumberLinkFailures_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Plivo - Connect Numbers - Updates The Saved Application Instead Of Creating Another.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_Connected = Lib_Schema_PhoneProviderConfig & {};

/**
 * Tests - Lib - Plivo - Parse Inbound Message - Defaults To Sms And Skips Missing Text And Empty Media.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ParseInboundMessage_DefaultsToSMSAndSkipsMissingTextAndEmptyMedia_Message = Shared_PhoneInboundMessage | undefined;

/**
 * Tests - Lib - Plivo - Parse Inbound Message - Reads Form Fields And Orders Media By Number.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ParseInboundMessage_ReadsFormFieldsAndOrdersMediaByNumber_Message = Shared_PhoneInboundMessage | undefined;

/**
 * Tests - Lib - Plivo - Release Number - Checks And Releases Numbers Without The Plus.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ReleaseNumber_ChecksAndReleasesNumbersWithoutThePlus_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Plivo - Release Number - Reports Failed Lookups And Failed Releases.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_ReleaseNumber_ReportsFailedLookupsAndFailedReleases_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Plivo - Search Numbers - Searches Sms Numbers In An Area Code And Lists Their Features.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_Numbers = Shared_PhoneAvailableNumber[];

export type Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_RequestUrl = URL;

/**
 * Tests - Lib - Plivo - Search Numbers - Searches Without An Area Code And Reports A Failed Search.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_RequestUrl = URL;

/**
 * Tests - Lib - Plivo - Send Message - Posts An Mms With Basic Auth.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestInit = RequestInit | undefined;

export type Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestBody = Record<string, unknown>;

/**
 * Tests - Lib - Plivo - Send Message - Posts A Plain Sms Without Media Fields.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_RequestBody = Record<string, unknown>;

/**
 * Tests - Lib - Plivo - Send Message - Reports A Text That Plivo Refuses.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SendMessage_ReportsATextThatPlivoRefuses_Message = Shared_PhoneOutboundMessage;

/**
 * Tests - Lib - Plivo - Sign String.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_SignString_Value = string;

export type Tests_Lib_Plivo_SignString_Returns = string;

/**
 * Tests - Lib - Plivo - Verify Webhook - Accepts Any Of Several Comma Separated Signatures.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_AcceptsAnyOfSeveralCommaSeparatedSignatures_Signature = string;

/**
 * Tests - Lib - Plivo - Verify Webhook - Accepts The V3 Signature Over The Url Sorted Fields And Nonce.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_AcceptsTheV3SignatureOverTheURLSortedFieldsAndNonce_SignedString = string;

/**
 * Tests - Lib - Plivo - Verify Webhook - Refuses Providers That Are Not Plivo Accounts.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_RefusesProvidersThatAreNotPlivoAccounts_TelnyxProvider = { [Key in keyof Lib_Schema_TelnyxProviderConfig]: Lib_Schema_TelnyxProviderConfig[Key] };

/**
 * Tests - Lib - Plivo - Verify Webhook - Refuses The Webhook When The Signing Key Cannot Be Imported.
 *
 * @since 1.2.0
 */
// eslint-disable-next-line n/no-unsupported-features/node-builtins -- Web Crypto is a stable global in Node.js 22 and in Workers.
export type Tests_Lib_Plivo_VerifyWebhook_RefusesTheWebhookWhenTheSigningKeyCannotBeImported_ImportKeySpy = MockInstance<typeof crypto.subtle.importKey>;

/**
 * Tests - Lib - Plivo - Verify Webhook - Refuses Wrong Tokens Tampered Fields And Missing Headers.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_RefusesWrongTokensTamperedFieldsAndMissingHeaders_Signature = string;

/**
 * Tests - Lib - Plivo - Verify Webhook - Signs Repeated Query And Form Fields In Sorted Order.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_SignsRepeatedQueryAndFormFieldsInSortedOrder_Signature = string;

/**
 * Tests - Lib - Plivo - Verify Webhook - Signs The Bare Url When The Webhook Has No Fields.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Plivo_VerifyWebhook_SignsTheBareURLWhenTheWebhookHasNoFields_Signature = string;
