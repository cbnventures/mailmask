import type { spawnSync } from 'node:child_process';

import type { Mock, MockInstance } from 'vitest';

import type {
  Shared_CloudflareAccount,
  Shared_CloudflareCatchAll,
  Shared_CloudflareEmailSendingSetup,
  Shared_CloudflareRoutingRule,
  Shared_CloudflareWorkersPlan,
  Shared_CloudflareZone,
} from '../../shared.d.ts';

/**
 * Tests - Lib - Cloudflare - Adapter - Deploys The Worker With The Token Only In Wranglers Environment.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_DeploysTheWorkerWithTheTokenOnlyInWranglersEnvironment_PreviousToken = string | undefined;

/**
 * Tests - Lib - Cloudflare - Adapter - Lists Every Account Page By Page.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_ListsEveryAccountPageByPage_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Adapter_ListsEveryAccountPageByPage_Page = number;

export type Tests_Lib_Cloudflare_Adapter_ListsEveryAccountPageByPage_Accounts = Shared_CloudflareAccount[];

/**
 * Tests - Lib - Cloudflare - Adapter - Lists The Worker Domains Of The Whole Account Without A Zone.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_ListsTheWorkerDomainsOfTheWholeAccountWithoutAZone_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Adapter - Onboards The Domain To Email Sending And Adds Only Missing Records.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_ZoneRecord = Record<string, unknown>;

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_ZoneRecords = Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_ZoneRecord[];

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_Onboarded = boolean;

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_Url = URL;

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_Method = string;

export type Tests_Lib_Cloudflare_Adapter_OnboardsTheDomainToEmailSendingAndAddsOnlyMissingRecords_Setup = { [Key in keyof Shared_CloudflareEmailSendingSetup]: Shared_CloudflareEmailSendingSetup[Key] };

/**
 * Tests - Lib - Cloudflare - Adapter - Probes Billing Read Only When Asked.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ProbesBillingReadOnlyWhenAsked_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Adapter - Probes Email Sending And Dns Permissions Only When Asked.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ProbesEmailSendingAndDnsPermissionsOnlyWhenAsked_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Adapter - Probes Only Account Permissions Without A Zone.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_ProbesOnlyAccountPermissionsWithoutAZone_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Adapter - Reads Account Resources.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReadsAccountResources_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Adapter_ReadsAccountResources_Zone = Shared_CloudflareZone | undefined;

/**
 * Tests - Lib - Cloudflare - Adapter - Reads Routing Rules As Mailmask Rules.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReadsRoutingRulesAsMailmaskRules_Rules = Shared_CloudflareRoutingRule[];

/**
 * Tests - Lib - Cloudflare - Adapter - Reads The Catch All Workers.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReadsTheCatchAllWorkers_CatchAll = { [Key in keyof Shared_CloudflareCatchAll]: Shared_CloudflareCatchAll[Key] };

/**
 * Tests - Lib - Cloudflare - Adapter - Reads The Workers Dev Subdomain And Reports A Missing One As Undefined.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReadsTheWorkersDevSubdomainAndReportsAMissingOneAsUndefined_Url = string;

/**
 * Tests - Lib - Cloudflare - Adapter - Reads The Workers Plan From The Account Subscriptions.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReadsTheWorkersPlanFromTheAccountSubscriptions_Plan = Shared_CloudflareWorkersPlan;

/**
 * Tests - Lib - Cloudflare - Adapter - Rejects A Token That Neither The User Endpoint Nor Any Account Endpoint Accepts As Active.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_RejectsATokenThatNeitherTheUserEndpointNorAnyAccountEndpointAcceptsAsActive_Url = string;

/**
 * Tests - Lib - Cloudflare - Adapter - Reports An Unreadable Workers Plan As Unknown.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_ReportsAnUnreadableWorkersPlanAsUnknown_Plan = Shared_CloudflareWorkersPlan;

/**
 * Tests - Lib - Cloudflare - Adapter - Stops Listing Accounts At The Total Page Count Or The Page Cap.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_StopsListingAccountsAtTheTotalPageCountOrThePageCap_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - Lib - Cloudflare - Adapter - Treats A Token Check That Cannot Reach Cloudflare As Invalid.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_Adapter_TreatsATokenCheckThatCannotReachCloudflareAsInvalid_Valid = boolean;

/**
 * Tests - Lib - Cloudflare - Adapter - Verifies An Account Token At The Account Endpoint When The User Endpoint Rejects It.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_VerifiesAnAccountTokenAtTheAccountEndpointWhenTheUserEndpointRejectsIt_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Adapter_VerifiesAnAccountTokenAtTheAccountEndpointWhenTheUserEndpointRejectsIt_Url = string;

export type Tests_Lib_Cloudflare_Adapter_VerifiesAnAccountTokenAtTheAccountEndpointWhenTheUserEndpointRejectsIt_Valid = boolean;

/**
 * Tests - Lib - Cloudflare - Adapter - Verifies A User Token At The User Endpoint Without Listing Accounts.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_Adapter_VerifiesAUserTokenAtTheUserEndpointWithoutListingAccounts_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Lib_Cloudflare_Adapter_VerifiesAUserTokenAtTheUserEndpointWithoutListingAccounts_Valid = boolean;

/**
 * Tests - Lib - Cloudflare - Cloudflare Response.
 *
 * @since 1.2.0
 */
export type Tests_Lib_Cloudflare_CloudflareResponse_Result = unknown;

export type Tests_Lib_Cloudflare_CloudflareResponse_Returns = Response;

/**
 * Tests - Lib - Cloudflare - Node Child Process.
 *
 * @since 1.3.0
 */
export type Tests_Lib_Cloudflare_NodeChildProcess_SpawnSyncMock = Mock<typeof spawnSync>;
