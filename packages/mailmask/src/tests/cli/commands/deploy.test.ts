import { randomUUID } from 'node:crypto';
import { resolveMx } from 'node:dns/promises';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';

import {
  applyRoutingRules,
  attachCustomDomains,
  buildDeployWarnings,
  deploy,
  enableSubaddressing,
  ensureDestinationAddresses,
  ensureEmailRoutingEnabled,
  getWorkersDevUrl,
  loadEnvToken,
  planCustomDomains,
  planRoutingRules,
  printAliasSummary,
  releaseCatchAll,
  removeControlCharacters,
  resolveAccountId,
  resolveWorkerUrl,
  saveEnvToken,
} from '../../../cli/commands/deploy.js';
import { Runner as CloudflareAdapter } from '../../../lib/cloudflare.js';
import { Runner as TelnyxAdapter } from '../../../lib/telnyx.js';

import type {
  Tests_Cli_Commands_Deploy_Aliases,
  Tests_Cli_Commands_Deploy_ApplyRoutingRules_CreatesUpdatesAndDeletesFromThePlan_FetchSpy,
  Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_InfoSpy,
  Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_WarnSpy,
  Tests_Cli_Commands_Deploy_AttachCustomDomains_AttachesEachMissingHostToTheWorker_FetchSpy,
  Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_CallCount,
  Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_FetchSpy,
  Tests_Cli_Commands_Deploy_BuildDeployWarnings_ListsOnlyTheCaveatsThatApply_Warnings,
  Tests_Cli_Commands_Deploy_BuildDeployWarnings_NamesEmailSendingRecordsThatDoNotResolveYet_Warnings,
  Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_PaidWarnings,
  Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_UnknownWarnings,
  Tests_Cli_Commands_Deploy_CloudflareResponse_Result,
  Tests_Cli_Commands_Deploy_CloudflareResponse_Returns,
  Tests_Cli_Commands_Deploy_CloudflareResponse_Success,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_ConfigHome,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_CwdSpy,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_DeployWorkerSpy,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousAppData,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousToken,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousXdg,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_RootDir,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TempRoot,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TokenSeenDuringDeploy,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkDir,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerAConfigPath,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerADir,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerBDir,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigHome,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigPath,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_CwdSpy,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousAppData,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousToken,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousXdg,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_TempRoot,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_VerifyTokenSpy,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkDir,
  Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkerDir,
  Tests_Cli_Commands_Deploy_DescribeRequests_Calls,
  Tests_Cli_Commands_Deploy_DescribeRequests_Init,
  Tests_Cli_Commands_Deploy_DescribeRequests_Method,
  Tests_Cli_Commands_Deploy_DescribeRequests_Returns,
  Tests_Cli_Commands_Deploy_EnableSubaddressing_TurnsSubaddressingOnOnlyWhenCloudflareHasItOff_FetchSpy,
  Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_ConfigPath,
  Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_InfoSpy,
  Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_WarnSpy,
  Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_AcceptsASubdomainWhoseMxRecordsPointToCloudflare_Routing,
  Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForAnApexWithoutEmailRouting_RoutingCheck,
  Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForASubdomainWithoutCloudflareMxRecords_RoutingCheck,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_AcceptsANullErrorListOnSuccess_Missing,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Cases,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Missing,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachPermissionOnceWhenEveryProbeFails_Missing,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_FetchSpy,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Missing,
  Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Paths,
  Tests_Cli_Commands_Deploy_GetRequestPath_Input,
  Tests_Cli_Commands_Deploy_GetRequestPath_Returns,
  Tests_Cli_Commands_Deploy_GetRequestPath_Url,
  Tests_Cli_Commands_Deploy_NodeDnsPromises_ResolveMxMock,
  Tests_Cli_Commands_Deploy_OwnedRule_Address,
  Tests_Cli_Commands_Deploy_OwnedRule_Id,
  Tests_Cli_Commands_Deploy_OwnedRule_Returns,
  Tests_Cli_Commands_Deploy_OwnedRule_WorkerName,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_FetchSpy,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_MissingHostnames,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_FetchSpy,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_MissingHostnames,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_RequestUrl,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsOnlyTheMissingHostWhenOneIsAttached_MissingHostnames,
  Tests_Cli_Commands_Deploy_PlanCustomDomains_StopsBeforeAnyChangeWhenAnotherWorkerOwnsAHost_FetchSpy,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_CreatesARuleForEachEnabledAlias_Plan,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_KeepsTwoWorkersOnOneZoneApart_Plan,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_NeverTouchesRulesItDidNotCreate_Plan,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_FetchSpy,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_Plan,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_StopsBeforeTheRuleLimitCountingRulesOthersOwn_OtherRules,
  Tests_Cli_Commands_Deploy_PlanRoutingRules_UpdatesChangedRulesAndRemovesRulesForGoneOrDisabledAliases_Plan,
  Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_ConfigPath,
  Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_Output,
  Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_PreviousLevel,
  Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_StdoutSpy,
  Tests_Cli_Commands_Deploy_ReleaseCatchAll_LeavesACatchAllThatPointsElsewhereAlone_FetchSpy,
  Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_FetchSpy,
  Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Method,
  Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Path,
  Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Plan,
  Tests_Cli_Commands_Deploy_RulesResponse_Input,
  Tests_Cli_Commands_Deploy_RulesResponse_Page,
  Tests_Cli_Commands_Deploy_RulesResponse_Returns,
  Tests_Cli_Commands_Deploy_RulesResponse_Rules,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_ConfigHome,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_CwdSpy,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FileMode,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FirstInode,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousAppData,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousToken,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousXdg,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_RootDir,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_TempRoot,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkDir,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerDir,
  Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerEnvPath,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ConnectNumbersSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_DeployWorkerSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindMissingPermissionsSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindZoneSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoMessages,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ListDestinationAddressesSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_Toml,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnMessages,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_ConnectNumbersSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_DeployWorkerSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousAccountId,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousToken,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_ResolvesTheWorkerUrlFromTheBaseDomainOrTheWorkersDevAddress_VerifyTokenSpy,
  Tests_Cli_Commands_Deploy_WorkersDevDeploys_WorkerDir,
  Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_ConfigPath,
  Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Returns,
  Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Settings,
} from '../../../types/tests/cli/commands/deploy.test.d.ts';

vi.mock('node:dns/promises', () => {
  const resolveMxMock: Tests_Cli_Commands_Deploy_NodeDnsPromises_ResolveMxMock = vi.fn();

  return { resolveMx: resolveMxMock };
});

const aliases: Tests_Cli_Commands_Deploy_Aliases = [
  {
    address: 'shop',
    destination: 'personal',
    enabled: true,
  },
  {
    address: 'old',
    destination: 'personal',
    enabled: false,
  },
];

/**
 * Tests - CLI - Commands - Deploy - Cloudflare Response.
 *
 * Builds a Cloudflare v4 envelope so each test can describe the API answer
 * it needs without repeating the JSON shape or the authentication error.
 *
 * @param {Tests_Cli_Commands_Deploy_CloudflareResponse_Success} success - Success.
 * @param {Tests_Cli_Commands_Deploy_CloudflareResponse_Result}  result  - Result.
 *
 * @returns {Tests_Cli_Commands_Deploy_CloudflareResponse_Returns}
 *
 * @since 1.1.0
 */
function cloudflareResponse(success: Tests_Cli_Commands_Deploy_CloudflareResponse_Success, result: Tests_Cli_Commands_Deploy_CloudflareResponse_Result): Tests_Cli_Commands_Deploy_CloudflareResponse_Returns {
  return new Response(JSON.stringify({
    success,
    errors: (success === true) ? [] : [{
      code: 10000,
      message: 'Authentication error',
    }],
    result,
  }), {
    status: (success === true) ? 200 : 403,
    headers: { 'Content-Type': 'application/json' },
  });
}

/**
 * Tests - CLI - Commands - Deploy - Get Request Path.
 *
 * Reduces a fetch input to its Cloudflare API path without the query, so a
 * mock can answer each endpoint the deploy command calls on its own.
 *
 * @param {Tests_Cli_Commands_Deploy_GetRequestPath_Input} input - Input.
 *
 * @returns {Tests_Cli_Commands_Deploy_GetRequestPath_Returns}
 *
 * @since 1.1.0
 */
function getRequestPath(input: Tests_Cli_Commands_Deploy_GetRequestPath_Input): Tests_Cli_Commands_Deploy_GetRequestPath_Returns {
  const url: Tests_Cli_Commands_Deploy_GetRequestPath_Url = new URL((input instanceof Request) ? input['url'] : String(input));

  return url['pathname'].replace('/client/v4', '');
}

/**
 * Tests - CLI - Commands - Deploy - Describe Requests.
 *
 * Turns recorded fetch calls into "METHOD path" lines with their JSON bodies,
 * so a test can assert the exact order of Cloudflare changes deploy makes.
 *
 * @param {Tests_Cli_Commands_Deploy_DescribeRequests_Calls} calls - Calls.
 *
 * @returns {Tests_Cli_Commands_Deploy_DescribeRequests_Returns}
 *
 * @since 1.1.0
 */
function describeRequests(calls: Tests_Cli_Commands_Deploy_DescribeRequests_Calls): Tests_Cli_Commands_Deploy_DescribeRequests_Returns {
  return calls.map((call) => {
    const init: Tests_Cli_Commands_Deploy_DescribeRequests_Init = call[1];
    const method: Tests_Cli_Commands_Deploy_DescribeRequests_Method = (init !== undefined && init['method'] !== undefined) ? init['method'] : 'GET';

    return {
      request: `${method} ${getRequestPath(call[0])}`,
      body: (init !== undefined && typeof init['body'] === 'string') ? JSON.parse(init['body']) : undefined,
    };
  });
}

/**
 * Tests - CLI - Commands - Deploy - Owned Rule.
 *
 * Builds a routing rule exactly as deploy creates it, so tests can seed a zone
 * with rules that a Mailmask Worker already owns.
 *
 * @param {Tests_Cli_Commands_Deploy_OwnedRule_Id}         id         - Id.
 * @param {Tests_Cli_Commands_Deploy_OwnedRule_WorkerName} workerName - Worker name.
 * @param {Tests_Cli_Commands_Deploy_OwnedRule_Address}    address    - Address.
 *
 * @returns {Tests_Cli_Commands_Deploy_OwnedRule_Returns}
 *
 * @since 1.1.0
 */
function ownedRule(id: Tests_Cli_Commands_Deploy_OwnedRule_Id, workerName: Tests_Cli_Commands_Deploy_OwnedRule_WorkerName, address: Tests_Cli_Commands_Deploy_OwnedRule_Address): Tests_Cli_Commands_Deploy_OwnedRule_Returns {
  return {
    id,
    name: `mailmask:${workerName}:${address}`,
    enabled: true,
    matchers: [{
      type: 'literal',
      field: 'to',
      value: address,
    }],
    actions: [{
      type: 'worker',
      value: [workerName],
    }],
  };
}

/**
 * Tests - CLI - Commands - Deploy - Rules Response.
 *
 * Answers a paged routing rules request with the matching slice of rules,
 * so tests exercise the same 50-per-page walk that deploy performs.
 *
 * @param {Tests_Cli_Commands_Deploy_RulesResponse_Input} input - Input.
 * @param {Tests_Cli_Commands_Deploy_RulesResponse_Rules} rules - Rules.
 *
 * @returns {Tests_Cli_Commands_Deploy_RulesResponse_Returns}
 *
 * @since 1.1.0
 */
function rulesResponse(input: Tests_Cli_Commands_Deploy_RulesResponse_Input, rules: Tests_Cli_Commands_Deploy_RulesResponse_Rules): Tests_Cli_Commands_Deploy_RulesResponse_Returns {
  const page: Tests_Cli_Commands_Deploy_RulesResponse_Page = Number(new URL(String(input)).searchParams.get('page') ?? '1');

  return cloudflareResponse(true, rules.slice((page - 1) * 50, page * 50));
}

afterEach(() => {
  vi.restoreAllMocks();

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Find Missing Permissions.
 *
 * @since 1.1.0
 */
describe('findMissingPermissions', () => {
  it('returns nothing when every probe succeeds', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, []));
    const missing: Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Missing = await CloudflareAdapter.findMissingPermissions('token', 'zone-id', 'account-id');
    const paths: Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Paths = fetchSpy.mock.calls.map((call) => getRequestPath(call[0]));

    expect(missing).toEqual([]);

    expect(paths).toEqual([
      '/accounts/account-id/workers/scripts',
      '/accounts/account-id/workers/domains',
      '/accounts/account-id/email/routing/addresses',
      '/zones/zone-id/email/routing',
      '/zones/zone-id/email/routing/rules',
      '/zones/zone-id/email/routing/rules/catch_all',
      '/zones/zone-id/workers/routes',
    ]);

    return;
  });

  it('names each missing permission', async () => {
    const cases: Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Cases = [
      {
        permission: 'Account > Workers Scripts > Edit',
        failingPaths: ['/accounts/account-id/workers/scripts'],
      },
      {
        permission: 'Account > Workers Scripts > Edit',
        failingPaths: ['/accounts/account-id/workers/domains'],
      },
      {
        permission: 'Account > Email Routing Addresses > Edit',
        failingPaths: ['/accounts/account-id/email/routing/addresses'],
      },
      {
        permission: 'Zone > Zone Settings > Edit',
        failingPaths: ['/zones/zone-id/email/routing'],
      },
      {
        permission: 'Zone > Email Routing Rules > Edit',
        failingPaths: ['/zones/zone-id/email/routing/rules'],
      },
      {
        permission: 'Zone > Email Routing Rules > Edit',
        failingPaths: ['/zones/zone-id/email/routing/rules/catch_all'],
      },
      {
        permission: 'Zone > Workers Routes > Edit',
        failingPaths: ['/zones/zone-id/workers/routes'],
      },
    ];

    for (const testCase of cases) {
      vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => cloudflareResponse(testCase['failingPaths'].includes(getRequestPath(input)) === false, []));

      const missing: Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Missing = await CloudflareAdapter.findMissingPermissions('token', 'zone-id', 'account-id');

      expect(missing).toEqual([testCase['permission']]);

      vi.restoreAllMocks();
    }

    return;
  });

  it('accepts a null error list on success', async () => {
    // Cloudflare's Workers custom domains endpoint answers success with "errors": null.
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response(JSON.stringify({
      success: true,
      errors: null,
      result: [],
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }));

    const missing: Tests_Cli_Commands_Deploy_FindMissingPermissions_AcceptsANullErrorListOnSuccess_Missing = await CloudflareAdapter.findMissingPermissions('token', 'zone-id', 'account-id');

    expect(missing).toEqual([]);

    return;
  });

  it('names each permission once when every probe fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(false, null));

    const missing: Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachPermissionOnceWhenEveryProbeFails_Missing = await CloudflareAdapter.findMissingPermissions('token', 'zone-id', 'account-id');

    expect(missing).toEqual([
      'Account > Workers Scripts > Edit',
      'Account > Email Routing Addresses > Edit',
      'Zone > Zone Settings > Edit',
      'Zone > Email Routing Rules > Edit',
      'Zone > Workers Routes > Edit',
    ]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Ensure Email Routing Enabled.
 *
 * @since 1.1.0
 */
describe('ensureEmailRoutingEnabled', () => {
  it('stops for an apex without email routing', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, { enabled: false }));

    const routingCheck: Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForAnApexWithoutEmailRouting_RoutingCheck = ensureEmailRoutingEnabled('token', 'zone-id', 'example.com', 'example.com');

    await expect(routingCheck).rejects.toThrow('Settings > DNS records, and select "Add missing records"');

    return;
  });

  it('stops for a subdomain without cloudflare mx records', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, { enabled: true }));

    vi.mocked(resolveMx).mockResolvedValue([{
      exchange: 'mx.other-provider.test',
      priority: 10,
    }]);

    const routingCheck: Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForASubdomainWithoutCloudflareMxRecords_RoutingCheck = ensureEmailRoutingEnabled('token', 'zone-id', 'example.com', 'dev.example.com');

    await expect(routingCheck).rejects.toThrow('go to Settings > Subdomains, add "dev.example.com"');

    vi.mocked(resolveMx).mockRejectedValue(new Error('queryMx ENODATA dev.example.com'));

    await expect(ensureEmailRoutingEnabled('token', 'zone-id', 'example.com', 'dev.example.com')).rejects.toThrow('Email Routing is not set up for the subdomain "dev.example.com"');

    return;
  });

  it('accepts a subdomain whose mx records point to cloudflare', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {
      enabled: true,
      support_subaddress: false,
    }));

    vi.mocked(resolveMx).mockResolvedValue([{
      exchange: 'route1.mx.cloudflare.net',
      priority: 12,
    }]);

    const routing: Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_AcceptsASubdomainWhoseMxRecordsPointToCloudflare_Routing = await ensureEmailRoutingEnabled('token', 'zone-id', 'example.com', 'dev.example.com');

    expect(routing).toEqual({
      enabled: true,
      subaddressing: false,
    });

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Enable Subaddressing.
 *
 * @since 1.1.0
 */
describe('enableSubaddressing', () => {
  it('turns subaddressing on only when cloudflare has it off', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_EnableSubaddressing_TurnsSubaddressingOnOnlyWhenCloudflareHasItOff_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {}));

    await enableSubaddressing('token', 'zone-id', {
      enabled: true,
      subaddressing: true,
    });

    expect(fetchSpy).not.toHaveBeenCalled();

    await enableSubaddressing('token', 'zone-id', {
      enabled: true,
      subaddressing: false,
    });

    expect(describeRequests(fetchSpy.mock.calls)).toEqual([{
      request: 'PATCH /zones/zone-id/email/routing',
      body: { support_subaddress: true },
    }]);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules.
 *
 * @since 1.1.0
 */
describe('planRoutingRules', () => {
  it('creates a rule for each enabled alias', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, []));

    const plan: Tests_Cli_Commands_Deploy_PlanRoutingRules_CreatesARuleForEachEnabledAlias_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    expect(plan).toEqual({
      create: ['shop@example.com'],
      update: [],
      remove: [],
      skipped: [],
    });

    return;
  });

  it('updates changed rules and removes rules for gone or disabled aliases', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, [
      {
        ...ownedRule('rule-shop', 'mailmask', 'shop@example.com'),
        enabled: false,
      },
      ownedRule('rule-old', 'mailmask', 'old@example.com'),
      ownedRule('rule-gone', 'mailmask', 'gone@example.com'),
    ]));

    const plan: Tests_Cli_Commands_Deploy_PlanRoutingRules_UpdatesChangedRulesAndRemovesRulesForGoneOrDisabledAliases_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    expect(plan).toEqual({
      create: [],
      update: [{
        id: 'rule-shop',
        address: 'shop@example.com',
      }],
      remove: [
        {
          id: 'rule-old',
          address: 'old@example.com',
        },
        {
          id: 'rule-gone',
          address: 'gone@example.com',
        },
      ],
      skipped: [],
    });

    return;
  });

  it('reruns without changes once the rules match', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, [ownedRule('rule-shop', 'mailmask', 'shop@example.com')]));
    const plan: Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    await applyRoutingRules('token', 'zone-id', 'mailmask', 'example.com', plan);

    expect(plan).toEqual({
      create: [],
      update: [],
      remove: [],
      skipped: [],
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    return;
  });

  it('never touches rules it did not create', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, [
      {
        id: 'rule-manual',
        name: 'Rule created in the dashboard',
        enabled: true,
        matchers: [{
          type: 'literal',
          field: 'to',
          value: 'manual@example.com',
        }],
        actions: [{
          type: 'forward',
          value: ['me@inbox.test'],
        }],
      },
      {
        id: 'rule-shop-manual',
        name: 'Shop by hand',
        enabled: true,
        matchers: [{
          type: 'literal',
          field: 'to',
          value: 'shop@example.com',
        }],
        actions: [{
          type: 'forward',
          value: ['me@inbox.test'],
        }],
      },
    ]));

    const plan: Tests_Cli_Commands_Deploy_PlanRoutingRules_NeverTouchesRulesItDidNotCreate_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    expect(plan).toEqual({
      create: [],
      update: [],
      remove: [],
      skipped: ['shop@example.com'],
    });

    return;
  });

  it('keeps two workers on one zone apart', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, [
      ownedRule('rule-dev-shop', 'mailmask-dev', 'shop@dev.example.com'),
      ownedRule('rule-dev-test', 'mailmask-dev', 'test@dev.example.com'),
    ]));

    const plan: Tests_Cli_Commands_Deploy_PlanRoutingRules_KeepsTwoWorkersOnOneZoneApart_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    expect(plan).toEqual({
      create: ['shop@example.com'],
      update: [],
      remove: [],
      skipped: [],
    });

    return;
  });

  it('stops before the rule limit counting rules others own', async () => {
    const otherRules: Tests_Cli_Commands_Deploy_PlanRoutingRules_StopsBeforeTheRuleLimitCountingRulesOthersOwn_OtherRules = [
      ...Array.from({ length: 199 }, (_unused, index) => ownedRule(`rule-dev-${String(index)}`, 'mailmask-dev', `dev-${String(index)}@example.com`)),
      ...Array.from({ length: 30 }, (_unused, index) => ownedRule(`rule-sub-${String(index)}`, 'mailmask-sub', `sub-${String(index)}@dev.example.com`)),
    ];

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => rulesResponse(input, otherRules));

    await expect(planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases)).resolves.toEqual({
      create: ['shop@example.com'],
      update: [],
      remove: [],
      skipped: [],
    });

    await expect(planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', [
      ...aliases,
      {
        address: 'extra',
        destination: 'personal',
        enabled: true,
      },
    ])).rejects.toThrow('Deploy would leave 201 Email Routing rules on "example.com"');

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Apply Routing Rules.
 *
 * @since 1.1.0
 */
describe('applyRoutingRules', () => {
  it('creates updates and deletes from the plan', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_ApplyRoutingRules_CreatesUpdatesAndDeletesFromThePlan_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {}));

    await applyRoutingRules('token', 'zone-id', 'mailmask', 'example.com', {
      create: ['new@example.com'],
      update: [{
        id: 'rule-shop',
        address: 'shop@example.com',
      }],
      remove: [{
        id: 'rule-gone',
        address: 'gone@example.com',
      }],
      skipped: ['manual@example.com'],
    });

    expect(describeRequests(fetchSpy.mock.calls)).toEqual([
      {
        request: 'POST /zones/zone-id/email/routing/rules',
        body: {
          name: 'mailmask:mailmask:new@example.com',
          enabled: true,
          matchers: [{
            type: 'literal',
            field: 'to',
            value: 'new@example.com',
          }],
          actions: [{
            type: 'worker',
            value: ['mailmask'],
          }],
        },
      },
      {
        request: 'PUT /zones/zone-id/email/routing/rules/rule-shop',
        body: {
          name: 'mailmask:mailmask:shop@example.com',
          enabled: true,
          matchers: [{
            type: 'literal',
            field: 'to',
            value: 'shop@example.com',
          }],
          actions: [{
            type: 'worker',
            value: ['mailmask'],
          }],
        },
      },
      {
        request: 'DELETE /zones/zone-id/email/routing/rules/rule-gone',
        body: undefined,
      },
    ]);

    return;
  });

  it('includes alias labels in routing rule logs', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {}));

    const infoSpy: Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const warnSpy: Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    await applyRoutingRules('token', 'zone-id', 'mailmask', 'example.com', {
      create: ['shop@example.com'],
      update: [{
        id: 'rule-bank',
        address: 'bank@example.com',
      }],
      remove: [{
        id: 'rule-old',
        address: 'old@example.com',
      }],
      skipped: ['taken@example.com'],
    }, [
      {
        address: 'shop',
        destination: 'personal',
        label: 'Rakuten',
        enabled: true,
      },
      {
        address: 'bank',
        destination: 'personal',
        label: 'Checking',
        enabled: true,
      },
      {
        address: 'old',
        destination: 'personal',
        label: 'Legacy',
        enabled: false,
      },
      {
        address: 'taken',
        destination: 'personal',
        label: 'Existing Rule',
        enabled: true,
      },
    ]);

    expect(infoSpy).toHaveBeenCalledWith('Added a routing rule that sends "shop@example.com" (Rakuten) to the Worker.');

    expect(infoSpy).toHaveBeenCalledWith('Updated the routing rule for "bank@example.com" (Checking) so it sends mail to the Worker.');

    expect(infoSpy).toHaveBeenCalledWith('Removed the routing rule for "old@example.com" (Legacy) because the alias is gone or disabled.');

    expect(warnSpy).toHaveBeenCalledWith('Left "taken@example.com" (Existing Rule) alone because another Email Routing rule already handles it. Remove that rule in the dashboard to let the Worker receive this alias\'s mail.');

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Release Catch All.
 *
 * @since 1.1.0
 */
describe('releaseCatchAll', () => {
  it('migrates a 1.0.0 zone whose catch-all points at this worker', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const method: Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Method = (init !== undefined && init['method'] !== undefined) ? init['method'] : 'GET';
      const path: Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Path = getRequestPath(input);

      if (method === 'GET' && path === '/zones/zone-id/email/routing/rules/catch_all') {
        return cloudflareResponse(true, {
          name: 'mailmask: catch-all',
          enabled: true,
          matchers: [{ type: 'all' }],
          actions: [{
            type: 'worker',
            value: ['mailmask'],
          }],
        });
      }

      if (method === 'GET' && path === '/zones/zone-id/email/routing/rules') {
        return rulesResponse(input, []);
      }

      return cloudflareResponse(true, {});
    });
    const plan: Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Plan = await planRoutingRules('token', 'zone-id', 'mailmask', 'example.com', aliases);

    await applyRoutingRules('token', 'zone-id', 'mailmask', 'example.com', plan);

    await releaseCatchAll('token', 'zone-id', 'mailmask');

    expect(describeRequests(fetchSpy.mock.calls)).toEqual([
      {
        request: 'GET /zones/zone-id/email/routing/rules',
        body: undefined,
      },
      {
        request: 'POST /zones/zone-id/email/routing/rules',
        body: expect.objectContaining({ name: 'mailmask:mailmask:shop@example.com' }),
      },
      {
        request: 'GET /zones/zone-id/email/routing/rules/catch_all',
        body: undefined,
      },
      {
        request: 'PUT /zones/zone-id/email/routing/rules/catch_all',
        body: {
          name: 'mailmask: catch-all',
          enabled: false,
          matchers: [{ type: 'all' }],
          actions: [{ type: 'drop' }],
        },
      },
    ]);

    return;
  });

  it('leaves a catch-all that points elsewhere alone', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_ReleaseCatchAll_LeavesACatchAllThatPointsElsewhereAlone_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {
      enabled: true,
      matchers: [{ type: 'all' }],
      actions: [{
        type: 'worker',
        value: ['mailmask-dev'],
      }],
    }));

    await releaseCatchAll('token', 'zone-id', 'mailmask');

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Plan Custom Domains.
 *
 * @since 1.1.0
 */
describe('planCustomDomains', () => {
  it('returns both hosts when none are attached', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, [{
      hostname: 'blog.example.com',
      service: 'website',
    }]));
    const missingHostnames: Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_MissingHostnames = await planCustomDomains('token', 'account-id', 'zone-id', 'mailmask', 'example.com');
    const requestUrl: Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_RequestUrl = fetchSpy.mock.calls.map((call) => String(call[0]));

    expect(missingHostnames).toEqual([
      'example.com',
      'www.example.com',
    ]);

    expect(requestUrl).toEqual(['https://api.cloudflare.com/client/v4/accounts/account-id/workers/domains?zone_id=zone-id']);

    return;
  });

  it('returns only the missing host when one is attached', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, [{
      hostname: 'example.com',
      service: 'mailmask',
    }]));

    const missingHostnames: Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsOnlyTheMissingHostWhenOneIsAttached_MissingHostnames = await planCustomDomains('token', 'account-id', 'zone-id', 'mailmask', 'example.com');

    expect(missingHostnames).toEqual(['www.example.com']);

    return;
  });

  it('reruns without changes once both hosts are attached', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, [
      {
        hostname: 'example.com',
        service: 'mailmask',
      },
      {
        hostname: 'www.example.com',
        service: 'mailmask',
      },
    ]));
    const missingHostnames: Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_MissingHostnames = await planCustomDomains('token', 'account-id', 'zone-id', 'mailmask', 'example.com');

    await attachCustomDomains('token', 'account-id', 'zone-id', 'mailmask', missingHostnames);

    expect(missingHostnames).toEqual([]);

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    return;
  });

  it('stops before any change when another worker owns a host', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_PlanCustomDomains_StopsBeforeAnyChangeWhenAnotherWorkerOwnsAHost_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, [
      {
        hostname: 'example.com',
        service: 'mailmask',
      },
      {
        hostname: 'www.example.com',
        service: 'website',
      },
    ]));

    await expect(planCustomDomains('token', 'account-id', 'zone-id', 'mailmask', 'example.com')).rejects.toThrow('"www.example.com" is attached to the Worker "website"');

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Attach Custom Domains.
 *
 * @since 1.1.0
 */
describe('attachCustomDomains', () => {
  it('attaches each missing host to the worker', async () => {
    const fetchSpy: Tests_Cli_Commands_Deploy_AttachCustomDomains_AttachesEachMissingHostToTheWorker_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => cloudflareResponse(true, {}));

    await attachCustomDomains('token', 'account-id', 'zone-id', 'mailmask', [
      'example.com',
      'www.example.com',
    ]);

    expect(describeRequests(fetchSpy.mock.calls)).toEqual([
      {
        request: 'PUT /accounts/account-id/workers/domains',
        body: {
          hostname: 'example.com',
          service: 'mailmask',
          zone_id: 'zone-id',
        },
      },
      {
        request: 'PUT /accounts/account-id/workers/domains',
        body: {
          hostname: 'www.example.com',
          service: 'mailmask',
          zone_id: 'zone-id',
        },
      },
    ]);

    return;
  });

  it('warns and continues when cloudflare refuses a host', async () => {
    let callCount: Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_CallCount = 0;

    const fetchSpy: Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      callCount += 1;

      return cloudflareResponse(callCount !== 1, null);
    });

    await expect(attachCustomDomains('token', 'account-id', 'zone-id', 'mailmask', [
      'example.com',
      'www.example.com',
    ])).resolves.toBeUndefined();

    expect(fetchSpy).toHaveBeenCalledTimes(2);

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Build Deploy Warnings.
 *
 * @since 1.2.0
 */
describe('buildDeployWarnings', () => {
  it('lists only the caveats that apply', () => {
    const warnings: Tests_Cli_Commands_Deploy_BuildDeployWarnings_ListsOnlyTheCaveatsThatApply_Warnings = buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    }, true, true, true, 'free', []);

    expect(warnings).toHaveLength(4);

    expect(warnings[0]).toContain('Reply All');

    expect(warnings[1]).toBe('This account is on Workers Free, so replies to outside addresses bounce. Upgrade to Workers Paid to send them.');

    expect(warnings[2]).toContain('caller ID can be spoofed');

    expect(warnings[3]).toContain('Geo Permissions');

    expect(buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    }, false, false, false, 'paid', [])[1]).toContain('Email Sending is not set up for "example.com"');

    expect(buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
    }, false, false, false, 'unknown', [])).toEqual([]);

    return;
  });

  it('warns about workers paid only when the plan is free or unreadable', () => {
    const paidWarnings: Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_PaidWarnings = buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    }, true, false, false, 'paid', []);
    const unknownWarnings: Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_UnknownWarnings = buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    }, true, false, false, 'unknown', []);

    expect(paidWarnings).toEqual(['Sending from aliases is on. Use Reply, not Reply All: Reply All mails the other recipients straight from your real address.']);

    expect(unknownWarnings[1]).toBe('Could not read this account\'s Workers plan from Cloudflare. If replies bounce, upgrade to Workers Paid.');

    return;
  });

  it('names email sending records that do not resolve yet', () => {
    const warnings: Tests_Cli_Commands_Deploy_BuildDeployWarnings_NamesEmailSendingRecordsThatDoNotResolveYet_Warnings = buildDeployWarnings({
      worker_name: 'mailmask',
      base_domain: 'example.com',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    }, true, false, false, 'paid', [
      'MX cf-bounce.example.com',
      'TXT cf-bounce.example.com',
    ]);

    expect(warnings).toHaveLength(2);

    expect(warnings[1]).toBe('Email Sending is set up for "example.com", but these DNS records don\'t resolve publicly yet: MX cf-bounce.example.com, TXT cf-bounce.example.com. Replies can bounce until they do; deploy again later to check.');

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Print Alias Summary.
 *
 * @since 1.3.0
 */
describe('printAliasSummary', () => {
  it('displays labels and renders active status in green', () => {
    const configPath: Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_ConfigPath = join(tmpdir(), `mailmask-test-deploy-summary-${randomUUID()}.json`);
    const previousLevel: Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_PreviousLevel = chalk.level;

    chalk.level = 1;

    writeFileSync(configPath, JSON.stringify({
      destinations: [{
        name: 'personal',
        email: 'me@inbox.test',
        phone: '+15550100300',
      }],
      aliases: [
        {
          address: 'shop',
          destination: 'personal',
          label: 'Online Shopping',
          enabled: true,
        },
        {
          address: 'paused',
          destination: 'personal',
          enabled: false,
        },
      ],
      phone_providers: [{
        type: 'telnyx',
        name: 'telnyx',
        api_key: 'KEY_TEST_ONLY',
        public_key: 'cHVibGljLWtleQ==',
      }],
      phone_aliases: [{
        number: '+15550100100',
        provider: 'telnyx',
        destination: 'personal',
        label: 'Food delivery',
        enabled: true,
      }],
      notifiers: [],
      settings: {
        worker_name: 'mailmask',
        base_domain: 'example.com',
        subaddressing: true,
        add_alias_headers: true,
      },
    }));

    const stdoutSpy: Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_StdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    try {
      printAliasSummary(configPath);
    } finally {
      chalk.level = previousLevel;

      if (existsSync(configPath) === true) {
        unlinkSync(configPath);
      }
    }

    const output: Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_Output = stdoutSpy.mock.calls.map((call) => String(call[0])).join('');

    expect(output).toContain('Online Shopping');

    expect(output).toContain('Food delivery');

    expect(output).toContain('[\u001b[32mactive\u001b[39m]');

    expect(output).toContain('[\u001b[33mdisabled\u001b[39m]');

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Ensure Destination Addresses.
 *
 * @since 1.3.0
 */
describe('ensureDestinationAddresses', () => {
  it('logs destination names alongside emails', async () => {
    const configPath: Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_ConfigPath = join(tmpdir(), `mailmask-test-deploy-dest-${randomUUID()}.json`);

    writeFileSync(configPath, JSON.stringify({
      destinations: [
        {
          name: 'personal',
          email: 'me@inbox.test',
        },
        {
          name: 'work',
          email: 'work@inbox.test',
        },
      ],
      aliases: [],
      notifiers: [],
      settings: {
        worker_name: 'mailmask',
        base_domain: 'example.com',
        subaddressing: true,
        add_alias_headers: true,
      },
    }));

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      if (init !== undefined && init['method'] === 'POST') {
        return cloudflareResponse(true, {
          email: 'me@inbox.test',
          verified: null,
        });
      }

      return cloudflareResponse(true, [{
        email: 'work@inbox.test',
        verified: null,
      }]);
    });

    const infoSpy: Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const warnSpy: Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    try {
      await ensureDestinationAddresses(configPath, 'token', 'account-id');
    } finally {
      if (existsSync(configPath) === true) {
        unlinkSync(configPath);
      }
    }

    expect(infoSpy).toHaveBeenCalledWith('Registered destination "personal (me@inbox.test)". Cloudflare sent a verification email to it.');

    expect(warnSpy).toHaveBeenCalledWith('  - personal (me@inbox.test)');

    expect(warnSpy).toHaveBeenCalledWith('  - work (work@inbox.test)');

    return;
  });

  return;
});

describe('saveEnvToken and loadEnvToken', () => {
  it('reads only the worker env then the shell and writes it atomically', () => {
    const tempRoot: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_TempRoot = mkdtempSync(join(tmpdir(), 'mailmask-deploy-env-test-'));
    const configHome: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_ConfigHome = join(tempRoot, 'config-home');
    const workDir: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkDir = join(tempRoot, 'work');
    const rootDir: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_RootDir = join(configHome, 'mailmask');
    const workerDir: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerDir = join(rootDir, 'client-a');
    const previousXdg: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousXdg = process.env['XDG_CONFIG_HOME'];
    const previousAppData: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousAppData = process.env['APPDATA'];
    const previousToken: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const cwdSpy: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    mkdirSync(workDir, { recursive: true });
    mkdirSync(rootDir, { recursive: true });

    writeFileSync(join(rootDir, '.env'), 'CLOUDFLARE_API_TOKEN=shared-root-token\n', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_API_TOKEN=cwd-token\n', 'utf-8');
    writeFileSync(join(tempRoot, 'package.json'), '{"workspaces":[]}\n', 'utf-8');
    writeFileSync(join(tempRoot, '.env'), 'CLOUDFLARE_API_TOKEN=project-root-token\n', 'utf-8');

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    try {
      expect(loadEnvToken(workerDir)).toBeUndefined();

      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

      expect(loadEnvToken(workerDir)).toBe('shell-token');

      mkdirSync(workerDir, { recursive: true });
      writeFileSync(join(workerDir, '.env'), [
        '# CLOUDFLARE_API_TOKEN=commented-token',
        'OLD_CLOUDFLARE_API_TOKEN=stale-token',
        '',
      ].join('\n'), 'utf-8');

      expect(loadEnvToken(workerDir)).toBe('shell-token');

      saveEnvToken('worker-specific-token', workerDir);

      const workerEnvPath: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerEnvPath = join(workerDir, '.env');

      expect(readFileSync(workerEnvPath, 'utf-8')).toBe([
        '# CLOUDFLARE_API_TOKEN=commented-token',
        'OLD_CLOUDFLARE_API_TOKEN=stale-token',
        'CLOUDFLARE_API_TOKEN=worker-specific-token',
        '',
      ].join('\n'));

      expect(readFileSync(join(rootDir, '.env'), 'utf-8')).toBe('CLOUDFLARE_API_TOKEN=shared-root-token\n');

      expect(loadEnvToken(workerDir)).toBe('worker-specific-token');

      writeFileSync(workerEnvPath, [
        'MAILMASK_TEST_KEEP=kept',
        'CLOUDFLARE_API_TOKEN=worker-specific-token',
        '',
      ].join('\n'), 'utf-8');

      chmodSync(workerEnvPath, parseInt('644', 8));

      const firstInode: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FirstInode = statSync(workerEnvPath)['ino'];

      saveEnvToken('rotated-token', workerDir);

      // A new inode shows the file was replaced by renaming a temporary file, not rewritten in place.
      expect(statSync(workerEnvPath)['ino']).not.toBe(firstInode);

      expect(readFileSync(workerEnvPath, 'utf-8')).toBe([
        'MAILMASK_TEST_KEEP=kept',
        'CLOUDFLARE_API_TOKEN=rotated-token',
        '',
      ].join('\n'));

      expect(readdirSync(workerDir).filter((entry) => entry.endsWith('.tmp') === true)).toEqual([]);

      if (process.platform !== 'win32') {
        const fileMode: Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FileMode = statSync(workerEnvPath)['mode'] % parseInt('1000', 8);

        expect(fileMode).toBe(parseInt('600', 8));
      }
    } finally {
      cwdSpy.mockRestore();

      if (previousXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', previousXdg);
      }

      if (previousAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', previousAppData);
      }

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Deploy.
 *
 * @since 1.3.0
 */
describe('deploy', () => {
  it('does not use a cwd or project root token for a worker without env', async () => {
    const tempRoot: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_TempRoot = mkdtempSync(join(tmpdir(), 'mailmask-deploy-cwd-env-test-'));
    const configHome: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigHome = join(tempRoot, 'config-home');
    const workDir: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkDir = join(tempRoot, 'work');
    const workerDir: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkerDir = join(configHome, 'mailmask', 'worker-a');
    const configPath: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigPath = join(workerDir, 'config.json');
    const previousXdg: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousXdg = process.env['XDG_CONFIG_HOME'];
    const previousAppData: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousAppData = process.env['APPDATA'];
    const previousToken: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const cwdSpy: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerDir, { recursive: true });

    writeFileSync(configPath, '{}', 'utf-8');
    writeFileSync(join(workDir, '.env'), 'CLOUDFLARE_API_TOKEN=cwd-token\n', 'utf-8');
    writeFileSync(join(tempRoot, 'package.json'), '{"workspaces":[]}\n', 'utf-8');
    writeFileSync(join(tempRoot, '.env'), 'CLOUDFLARE_API_TOKEN=project-root-token\n', 'utf-8');

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    const verifyTokenSpy: Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_VerifyTokenSpy = vi.spyOn(CloudflareAdapter, 'verifyToken').mockResolvedValue(true);

    try {
      await expect(deploy(configPath, false)).rejects.toThrow(`No API token found. Add CLOUDFLARE_API_TOKEN to "${join(workerDir, '.env')}"`);

      expect(verifyTokenSpy).not.toHaveBeenCalled();

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBeUndefined();
    } finally {
      cwdSpy.mockRestore();

      if (previousXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', previousXdg);
      }

      if (previousAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', previousAppData);
      }

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('does not leak prompted API token into process env after deploy', async () => {
    const tempRoot: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TempRoot = mkdtempSync(join(tmpdir(), 'mailmask-deploy-token-leak-test-'));
    const configHome: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_ConfigHome = join(tempRoot, 'config-home');
    const workDir: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkDir = join(tempRoot, 'work');
    const rootDir: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_RootDir = join(configHome, 'mailmask');
    const workerADir: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerADir = join(rootDir, 'worker-a');
    const workerBDir: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerBDir = join(rootDir, 'worker-b');
    const workerAConfigPath: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerAConfigPath = join(workerADir, 'config.json');
    const previousXdg: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousXdg = process.env['XDG_CONFIG_HOME'];
    const previousAppData: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousAppData = process.env['APPDATA'];
    const previousToken: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousToken = process.env['CLOUDFLARE_API_TOKEN'];
    const cwdSpy: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_CwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(workDir);

    mkdirSync(workDir, { recursive: true });
    mkdirSync(workerADir, { recursive: true });
    mkdirSync(workerBDir, { recursive: true });

    writeFileSync(workerAConfigPath, JSON.stringify({
      destinations: [{
        name: 'personal',
        email: 'me@inbox.test',
      }],
      aliases: [],
      notifiers: [],
      settings: {
        worker_name: 'mailmask-a',
        base_domain: 'example.com',
        subaddressing: false,
        add_alias_headers: true,
      },
    }), 'utf-8');

    Reflect.set(process.env, 'XDG_CONFIG_HOME', configHome);
    Reflect.set(process.env, 'APPDATA', configHome);

    Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', 'shell-token');

    let tokenSeenDuringDeploy: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TokenSeenDuringDeploy = undefined;

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    vi.spyOn(CloudflareAdapter, 'verifyToken').mockImplementation(async (candidateToken) => candidateToken !== 'shell-token');

    vi.spyOn(CloudflareAdapter, 'findZone').mockResolvedValue({
      zoneId: 'zone-1',
      zoneName: 'example.com',
      accountId: 'account-1',
    });

    vi.spyOn(CloudflareAdapter, 'findMissingPermissions').mockResolvedValue([]);

    vi.spyOn(CloudflareAdapter, 'getEmailRouting').mockResolvedValue({
      enabled: true,
      subaddressing: false,
    });

    vi.spyOn(CloudflareAdapter, 'listWorkerDomains').mockResolvedValue([
      {
        hostname: 'example.com',
        workerName: 'mailmask-a',
      },
      {
        hostname: 'www.example.com',
        workerName: 'mailmask-a',
      },
    ]);

    vi.spyOn(CloudflareAdapter, 'listRoutingRules').mockResolvedValue([]);

    vi.spyOn(CloudflareAdapter, 'listDestinationAddresses').mockResolvedValue([{
      email: 'me@inbox.test',
      verified: true,
    }]);

    const deployWorkerSpy: Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_DeployWorkerSpy = vi.spyOn(CloudflareAdapter, 'deployWorker').mockImplementation(() => {
      tokenSeenDuringDeploy = process.env['CLOUDFLARE_API_TOKEN'];

      return;
    });

    vi.spyOn(CloudflareAdapter, 'getCatchAll').mockResolvedValue({
      name: undefined,
      workerNames: [],
    });

    prompts.inject(['interactive-worker-a-token']);

    try {
      await deploy(workerAConfigPath, true);

      expect(deployWorkerSpy).toHaveBeenLastCalledWith(join(workerADir, 'wrangler.toml'), 'interactive-worker-a-token');

      expect(tokenSeenDuringDeploy).toBe('shell-token');

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');

      expect(loadEnvToken(workerBDir)).toBe('shell-token');

      vi.spyOn(CloudflareAdapter, 'getCatchAll').mockRejectedValueOnce(new Error('Catch-all lookup failed.'));

      tokenSeenDuringDeploy = undefined;

      await expect(deploy(workerAConfigPath, true)).rejects.toThrow('Catch-all lookup failed.');

      expect(deployWorkerSpy).toHaveBeenLastCalledWith(join(workerADir, 'wrangler.toml'), 'interactive-worker-a-token');

      expect(tokenSeenDuringDeploy).toBe('shell-token');

      expect(process.env['CLOUDFLARE_API_TOKEN']).toBe('shell-token');
    } finally {
      cwdSpy.mockRestore();

      if (previousXdg === undefined) {
        Reflect.deleteProperty(process.env, 'XDG_CONFIG_HOME');
      } else {
        Reflect.set(process.env, 'XDG_CONFIG_HOME', previousXdg);
      }

      if (previousAppData === undefined) {
        Reflect.deleteProperty(process.env, 'APPDATA');
      } else {
        Reflect.set(process.env, 'APPDATA', previousAppData);
      }

      if (previousToken === undefined) {
        Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
      } else {
        Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
      }

      rmSync(tempRoot, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});

/**
 * Tests - CLI - Commands - Deploy - Write Workers Dev Config.
 *
 * Writes a valid config with one alias, one Telnyx phone alias, and the given
 * settings, so each workers.dev case can leave the base domain out.
 *
 * @param {Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_ConfigPath} configPath - Config path.
 * @param {Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Settings}   settings   - Settings.
 *
 * @returns {Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Returns}
 *
 * @since 1.3.0
 */
function writeWorkersDevConfig(configPath: Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_ConfigPath, settings: Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Settings): Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Returns {
  writeFileSync(configPath, JSON.stringify({
    destinations: [{
      name: 'personal',
      email: 'me@inbox.test',
      phone: '+15550100199',
    }],
    aliases: [{
      address: 'shop',
      destination: 'personal',
      enabled: true,
    }],
    phone_providers: [{
      type: 'telnyx',
      name: 'telnyx',
      api_key: 'KEY_TEST_ONLY',
      public_key: 'cHVibGljLWtleS1wbGFjZWhvbGRlci0zMi1ieXRlcyE=',
    }],
    phone_aliases: [{
      number: '+15550100100',
      provider: 'telnyx',
      destination: 'personal',
      enabled: true,
    }],
    notifiers: [],
    settings,
  }), 'utf-8');

  return;
}

/**
 * Tests - CLI - Commands - Deploy - Workers.dev Deploys.
 *
 * @since 1.3.0
 */
describe('workers.dev deploys', () => {
  let workerDir: Tests_Cli_Commands_Deploy_WorkersDevDeploys_WorkerDir = '';
  let previousToken: Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousToken = undefined;
  let previousAccountId: Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousAccountId = undefined;

  beforeEach(() => {
    workerDir = mkdtempSync(join(tmpdir(), 'mailmask-deploy-workers-dev-test-'));
    previousToken = process.env['CLOUDFLARE_API_TOKEN'];
    previousAccountId = process.env['CLOUDFLARE_ACCOUNT_ID'];

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');

    return;
  });

  afterEach(() => {
    if (previousToken === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_API_TOKEN');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_API_TOKEN', previousToken);
    }

    if (previousAccountId === undefined) {
      Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');
    } else {
      Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', previousAccountId);
    }

    rmSync(workerDir, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('uses the only account the token can reach', async () => {
    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValue([{
      id: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      name: 'Only',
    }]);

    await expect(resolveAccountId('token', workerDir, false)).resolves.toBe('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    return;
  });

  it('picks one of several accounts from the worker env then the shell then a prompt', async () => {
    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValue([
      {
        id: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        name: 'First',
      },
      {
        id: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
        name: 'Second',
      },
    ]);

    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    Reflect.set(process.env, 'CLOUDFLARE_ACCOUNT_ID', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB\n', 'utf-8');

    await expect(resolveAccountId('token', workerDir, false)).resolves.toBe('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');

    unlinkSync(join(workerDir, '.env'));

    await expect(resolveAccountId('token', workerDir, false)).resolves.toBe('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');

    Reflect.deleteProperty(process.env, 'CLOUDFLARE_ACCOUNT_ID');

    prompts.inject(['bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb']);

    await expect(resolveAccountId('token', workerDir, true)).resolves.toBe('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');

    prompts.inject([undefined]);

    await expect(resolveAccountId('token', workerDir, true)).resolves.toBeUndefined();

    await expect(resolveAccountId('token', workerDir, false)).rejects.toThrow(`This API token can reach more than one Cloudflare account. Add CLOUDFLARE_ACCOUNT_ID=<id> to "${join(workerDir, '.env')}"`);

    return;
  });

  it('stops when the account cannot be used', async () => {
    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValueOnce([]).mockResolvedValue([{
      id: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      name: 'Only',
    }]);

    await expect(resolveAccountId('token', workerDir, false)).rejects.toThrow('This API token can\'t reach any Cloudflare account. Give it access to the account that should run the Worker at https://dash.cloudflare.com/profile/api-tokens, or for an account API token under Manage account > Account API tokens in the Cloudflare dashboard.');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=cccccccccccccccccccccccccccc9f9f\n', 'utf-8');

    await expect(resolveAccountId('token', workerDir, false)).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID ending in "9f9f" is not an account this API token can reach.');

    await expect(resolveAccountId('token', workerDir, false)).rejects.not.toThrow('cccccccccccccccccccccccccccc9f9f');

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_ACCOUNT_ID=secret-looking-value\n', 'utf-8');

    await expect(resolveAccountId('token', workerDir, false)).rejects.toThrow('CLOUDFLARE_ACCOUNT_ID is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

    await expect(resolveAccountId('token', workerDir, false)).rejects.not.toThrow('secret-looking-value');

    return;
  });

  it('removes control characters from account names', () => {
    expect(removeControlCharacters('Acme\u001b[31m Corp\u0007\u009b')).toBe('Acme[31m Corp');

    return;
  });

  it('builds the workers dev url from the account subdomain', async () => {
    vi.spyOn(CloudflareAdapter, 'getWorkersSubdomain').mockResolvedValueOnce('acme').mockResolvedValueOnce(undefined);

    await expect(getWorkersDevUrl('token', 'account-1', 'mailmask')).resolves.toBe('https://mailmask.acme.workers.dev');

    await expect(getWorkersDevUrl('token', 'account-1', 'mailmask')).resolves.toBeUndefined();

    return;
  });

  it('resolves the worker url from the base domain or the workers dev address', async () => {
    const verifyTokenSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_ResolvesTheWorkerUrlFromTheBaseDomainOrTheWorkersDevAddress_VerifyTokenSpy = vi.spyOn(CloudflareAdapter, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValue([{
      id: 'account-1',
      name: 'Only',
    }]);

    vi.spyOn(CloudflareAdapter, 'getWorkersSubdomain').mockResolvedValueOnce('acme').mockResolvedValueOnce(undefined);

    writeWorkersDevConfig(join(workerDir, 'config.json'), {
      worker_name: 'mailmask',
      base_domain: 'mail.example.com',
      subaddressing: false,
      add_alias_headers: true,
    });

    await expect(resolveWorkerUrl(join(workerDir, 'config.json'), false)).resolves.toBe('https://mail.example.com');

    expect(verifyTokenSpy).not.toHaveBeenCalled();

    writeWorkersDevConfig(join(workerDir, 'config.json'), {
      worker_name: 'mailmask',
      subaddressing: false,
      add_alias_headers: true,
    });

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    await expect(resolveWorkerUrl(join(workerDir, 'config.json'), false)).resolves.toBe('https://mailmask.acme.workers.dev');

    expect(verifyTokenSpy).toHaveBeenCalledWith('worker-token');

    await expect(resolveWorkerUrl(join(workerDir, 'config.json'), false)).rejects.toThrow('This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/account-1/workers/onboarding, then run deploy again.');

    return;
  });

  it('deploys to the workers dev address without touching a zone', async () => {
    const infoSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoSpy = vi.spyOn(Logger, 'info').mockImplementation(() => undefined);
    const warnSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnSpy = vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    vi.spyOn(CloudflareAdapter, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValue([{
      id: 'account-1',
      name: 'Only',
    }]);

    const findMissingPermissionsSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindMissingPermissionsSpy = vi.spyOn(CloudflareAdapter, 'findMissingPermissions').mockResolvedValue([]);
    const findZoneSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindZoneSpy = vi.spyOn(CloudflareAdapter, 'findZone');
    const listDestinationAddressesSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ListDestinationAddressesSpy = vi.spyOn(CloudflareAdapter, 'listDestinationAddresses');
    const deployWorkerSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_DeployWorkerSpy = vi.spyOn(CloudflareAdapter, 'deployWorker').mockImplementation(() => undefined);

    vi.spyOn(CloudflareAdapter, 'getWorkersSubdomain').mockResolvedValue('acme');

    vi.spyOn(CloudflareAdapter, 'listWorkerDomains').mockResolvedValue([
      {
        hostname: 'mail.example.com',
        workerName: 'mailmask',
      },
      {
        hostname: 'other.example.com',
        workerName: 'other-worker',
      },
    ]);

    const connectNumbersSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ConnectNumbersSpy = vi.spyOn(TelnyxAdapter, 'connectNumbers').mockImplementation(async (phoneProvider) => phoneProvider);

    writeWorkersDevConfig(join(workerDir, 'config.json'), {
      worker_name: 'mailmask',
      subaddressing: true,
      add_alias_headers: true,
      send_from_aliases: true,
    });

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    await deploy(join(workerDir, 'config.json'), false);

    const toml: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_Toml = readFileSync(join(workerDir, 'wrangler.toml'), 'utf-8');
    const infoMessages: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoMessages = infoSpy.mock.calls.map((call) => String(call[0]));
    const warnMessages: Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnMessages = warnSpy.mock.calls.map((call) => String(call[0]));

    expect(findZoneSpy).not.toHaveBeenCalled();

    expect(listDestinationAddressesSpy).not.toHaveBeenCalled();

    expect(findMissingPermissionsSpy).toHaveBeenCalledWith('worker-token', undefined, 'account-1', false);

    expect(deployWorkerSpy).toHaveBeenCalledWith(join(workerDir, 'wrangler.toml'), 'worker-token');

    expect(toml).toContain('workers_dev = true');

    expect(toml).toContain('account_id = "account-1"');

    expect(connectNumbersSpy).toHaveBeenCalledWith(expect.objectContaining({ name: 'telnyx' }), ['+15550100100'], 'https://mailmask.acme.workers.dev');

    expect(infoMessages).toContain('Worker URL: https://mailmask.acme.workers.dev');

    expect(warnMessages.some((message) => message.includes('Email aliases need a base domain'))).toBe(true);

    expect(warnMessages.some((message) => message.includes('Sending from aliases is on, but it needs a base domain'))).toBe(true);

    expect(warnMessages.some((message) => message.includes('still point at this Worker: mail.example.com.') && message.includes('other.example.com') === false)).toBe(true);

    return;
  });

  it('explains a missing workers dev subdomain and skips the phone webhooks', async () => {
    vi.spyOn(Logger, 'info').mockImplementation(() => undefined);

    vi.spyOn(Logger, 'warn').mockImplementation(() => undefined);

    vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

    vi.spyOn(CloudflareAdapter, 'verifyToken').mockResolvedValue(true);

    vi.spyOn(CloudflareAdapter, 'listAccounts').mockResolvedValue([{
      id: 'account-1',
      name: 'Only',
    }]);

    vi.spyOn(CloudflareAdapter, 'findMissingPermissions').mockResolvedValue([]);

    const deployWorkerSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_DeployWorkerSpy = vi.spyOn(CloudflareAdapter, 'deployWorker').mockImplementation(() => undefined);

    vi.spyOn(CloudflareAdapter, 'getWorkersSubdomain').mockResolvedValue(undefined);

    vi.spyOn(CloudflareAdapter, 'listWorkerDomains').mockRejectedValue(new Error('Cloudflare API GET failed: HTTP 403'));

    const connectNumbersSpy: Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_ConnectNumbersSpy = vi.spyOn(TelnyxAdapter, 'connectNumbers');

    writeWorkersDevConfig(join(workerDir, 'config.json'), {
      worker_name: 'mailmask',
      base_domain: '',
      subaddressing: false,
      add_alias_headers: true,
    });

    writeFileSync(join(workerDir, '.env'), 'CLOUDFLARE_API_TOKEN=worker-token\n', 'utf-8');

    await expect(deploy(join(workerDir, 'config.json'), false)).rejects.toThrow('This Cloudflare account has no workers.dev subdomain yet, so the Worker would have no public address. Register one at https://dash.cloudflare.com/account-1/workers/onboarding, then run deploy again.');

    vi.spyOn(CloudflareAdapter, 'getWorkersSubdomain').mockRejectedValue(new Error('Cloudflare API GET /accounts/account-1/workers/subdomain failed: HTTP 500'));

    await expect(deploy(join(workerDir, 'config.json'), false)).rejects.toThrow('HTTP 500');

    expect(deployWorkerSpy).not.toHaveBeenCalled();

    expect(connectNumbersSpy).not.toHaveBeenCalled();

    return;
  });

  return;
});
