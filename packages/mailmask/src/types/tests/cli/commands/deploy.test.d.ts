import type { resolveMx } from 'node:dns/promises';

import type { Logger } from '@cbnventures/nova/toolkit';
import type chalk from 'chalk';
import type { Mock, MockInstance } from 'vitest';

import type { Cli_Commands_Deploy_PlanRoutingRules_Plan } from '../../../cli/commands/deploy.d.ts';
import type {
  Lib_Cloudflare_Runner_DeployWorker_Returns,
  Lib_Cloudflare_Runner_DeployWorker_Token,
  Lib_Cloudflare_Runner_DeployWorker_WranglerTomlPath,
  Lib_Cloudflare_Runner_FindMissingPermissions_AccountId,
  Lib_Cloudflare_Runner_FindMissingPermissions_EmailSending,
  Lib_Cloudflare_Runner_FindMissingPermissions_Returns,
  Lib_Cloudflare_Runner_FindMissingPermissions_Token,
  Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId,
  Lib_Cloudflare_Runner_FindZone_Name,
  Lib_Cloudflare_Runner_FindZone_Returns,
  Lib_Cloudflare_Runner_FindZone_Token,
  Lib_Cloudflare_Runner_ListDestinationAddresses_AccountId,
  Lib_Cloudflare_Runner_ListDestinationAddresses_Returns,
  Lib_Cloudflare_Runner_ListDestinationAddresses_Token,
  Lib_Cloudflare_Runner_VerifyToken_Returns,
  Lib_Cloudflare_Runner_VerifyToken_Token,
} from '../../../lib/cloudflare.d.ts';
import type { Lib_Schema_AliasConfig, Lib_Schema_CloudflareRoutingRule, Lib_Schema_SettingsConfig } from '../../../lib/schema.d.ts';
import type {
  Lib_Telnyx_Runner_ConnectNumbers_BaseUrl,
  Lib_Telnyx_Runner_ConnectNumbers_Numbers,
  Lib_Telnyx_Runner_ConnectNumbers_Provider,
  Lib_Telnyx_Runner_ConnectNumbers_Returns,
} from '../../../lib/telnyx.d.ts';
import type { Shared_CloudflareEmailRouting } from '../../../shared.d.ts';

/**
 * Tests - CLI - Commands - Deploy.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_Alias = Lib_Schema_AliasConfig & {};

export type Tests_Cli_Commands_Deploy_Aliases = Tests_Cli_Commands_Deploy_Alias[];

/**
 * Tests - CLI - Commands - Deploy - Apply Routing Rules - Creates Updates And Deletes From The Plan.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_ApplyRoutingRules_CreatesUpdatesAndDeletesFromThePlan_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Apply Routing Rules - Includes Alias Labels In Routing Rule Logs.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_InfoSpy = MockInstance<typeof Logger.info>;

export type Tests_Cli_Commands_Deploy_ApplyRoutingRules_IncludesAliasLabelsInRoutingRuleLogs_WarnSpy = MockInstance<typeof Logger.warn>;

/**
 * Tests - CLI - Commands - Deploy - Attach Custom Domains - Attaches Each Missing Host To The Worker.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_AttachCustomDomains_AttachesEachMissingHostToTheWorker_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Attach Custom Domains - Warns And Continues When Cloudflare Refuses A Host.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_CallCount = number;

export type Tests_Cli_Commands_Deploy_AttachCustomDomains_WarnsAndContinuesWhenCloudflareRefusesAHost_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Build Deploy Warnings - Lists Only The Caveats That Apply.
 *
 * @since 1.2.0
 */
export type Tests_Cli_Commands_Deploy_BuildDeployWarnings_ListsOnlyTheCaveatsThatApply_Warnings = string[];

/**
 * Tests - CLI - Commands - Deploy - Build Deploy Warnings - Names Email Sending Records That Do Not Resolve Yet.
 *
 * @since 1.2.0
 */
export type Tests_Cli_Commands_Deploy_BuildDeployWarnings_NamesEmailSendingRecordsThatDoNotResolveYet_Warnings = string[];

/**
 * Tests - CLI - Commands - Deploy - Build Deploy Warnings - Warns About Workers Paid Only When The Plan Is Free Or Unreadable.
 *
 * @since 1.2.0
 */
export type Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_PaidWarnings = string[];

export type Tests_Cli_Commands_Deploy_BuildDeployWarnings_WarnsAboutWorkersPaidOnlyWhenThePlanIsFreeOrUnreadable_UnknownWarnings = string[];

/**
 * Tests - CLI - Commands - Deploy - Cloudflare Response.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_CloudflareResponse_Success = boolean;

export type Tests_Cli_Commands_Deploy_CloudflareResponse_Result = unknown;

export type Tests_Cli_Commands_Deploy_CloudflareResponse_Returns = Response;

/**
 * Tests - CLI - Commands - Deploy - Deploy - Does Not Leak Prompted API Token Into Process Env After Deploy.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TempRoot = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkDir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_RootDir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerADir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerBDir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_WorkerAConfigPath = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_PreviousToken = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_CwdSpy = MockInstance<() => string>;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_TokenSeenDuringDeploy = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotLeakPromptedAPITokenIntoProcessEnvAfterDeploy_DeployWorkerSpy = MockInstance<(wranglerTomlPath: Lib_Cloudflare_Runner_DeployWorker_WranglerTomlPath, token: Lib_Cloudflare_Runner_DeployWorker_Token) => Lib_Cloudflare_Runner_DeployWorker_Returns>;

/**
 * Tests - CLI - Commands - Deploy - Deploy - Does Not Use A Cwd Or Project Root Token For A Worker Without Env.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_TempRoot = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkDir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_WorkerDir = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_PreviousToken = string | undefined;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_CwdSpy = MockInstance<() => string>;

export type Tests_Cli_Commands_Deploy_Deploy_DoesNotUseACwdOrProjectRootTokenForAWorkerWithoutEnv_VerifyTokenSpy = MockInstance<(token: Lib_Cloudflare_Runner_VerifyToken_Token) => Lib_Cloudflare_Runner_VerifyToken_Returns>;

/**
 * Tests - CLI - Commands - Deploy - Describe Requests.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_DescribeRequests_Calls = MockInstance<typeof fetch>['mock']['calls'];

export type Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry_Request = string;

export type Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry_Body = unknown;

export type Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry = {
  request: Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry_Request;
  body: Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry_Body;
};

export type Tests_Cli_Commands_Deploy_DescribeRequests_Returns = Tests_Cli_Commands_Deploy_DescribeRequests_Returns_Entry[];

export type Tests_Cli_Commands_Deploy_DescribeRequests_Init = RequestInit | undefined;

export type Tests_Cli_Commands_Deploy_DescribeRequests_Method = string;

/**
 * Tests - CLI - Commands - Deploy - Enable Subaddressing - Turns Subaddressing On Only When Cloudflare Has It Off.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_EnableSubaddressing_TurnsSubaddressingOnOnlyWhenCloudflareHasItOff_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Ensure Destination Addresses - Logs Destination Names Alongside Emails.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_InfoSpy = MockInstance<typeof Logger.info>;

export type Tests_Cli_Commands_Deploy_EnsureDestinationAddresses_LogsDestinationNamesAlongsideEmails_WarnSpy = MockInstance<typeof Logger.warn>;

/**
 * Tests - CLI - Commands - Deploy - Ensure Email Routing Enabled - Accepts A Subdomain Whose Mx Records Point To Cloudflare.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_AcceptsASubdomainWhoseMxRecordsPointToCloudflare_Routing = { [Key in keyof Shared_CloudflareEmailRouting]: Shared_CloudflareEmailRouting[Key] };

/**
 * Tests - CLI - Commands - Deploy - Ensure Email Routing Enabled - Stops For An Apex Without Email Routing.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForAnApexWithoutEmailRouting_RoutingCheck = Promise<Shared_CloudflareEmailRouting>;

/**
 * Tests - CLI - Commands - Deploy - Ensure Email Routing Enabled - Stops For A Subdomain Without Cloudflare Mx Records.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_EnsureEmailRoutingEnabled_StopsForASubdomainWithoutCloudflareMxRecords_RoutingCheck = Promise<Shared_CloudflareEmailRouting>;

/**
 * Tests - CLI - Commands - Deploy - Find Missing Permissions - Accepts A Null Error List On Success.
 *
 * @since 1.1.1
 */
export type Tests_Cli_Commands_Deploy_FindMissingPermissions_AcceptsANullErrorListOnSuccess_Permission = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_AcceptsANullErrorListOnSuccess_Missing = Tests_Cli_Commands_Deploy_FindMissingPermissions_AcceptsANullErrorListOnSuccess_Permission[];

/**
 * Tests - CLI - Commands - Deploy - Find Missing Permissions - Names Each Missing Permission.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_Permission = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_FailingPath = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_FailingPaths = Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_FailingPath[];

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case = {
  permission: Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_Permission;
  failingPaths: Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case_FailingPaths;
};

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Cases = Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Case[];

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Permission = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Missing = Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachMissingPermission_Permission[];

/**
 * Tests - CLI - Commands - Deploy - Find Missing Permissions - Names Each Permission Once When Every Probe Fails.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachPermissionOnceWhenEveryProbeFails_Permission = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachPermissionOnceWhenEveryProbeFails_Missing = Tests_Cli_Commands_Deploy_FindMissingPermissions_NamesEachPermissionOnceWhenEveryProbeFails_Permission[];

/**
 * Tests - CLI - Commands - Deploy - Find Missing Permissions - Returns Nothing When Every Probe Succeeds.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Permission = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Missing = Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Permission[];

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Path = string;

export type Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Paths = Tests_Cli_Commands_Deploy_FindMissingPermissions_ReturnsNothingWhenEveryProbeSucceeds_Path[];

/**
 * Tests - CLI - Commands - Deploy - Get Request Path.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_GetRequestPath_Input = Parameters<typeof fetch>[0];

export type Tests_Cli_Commands_Deploy_GetRequestPath_Returns = string;

export type Tests_Cli_Commands_Deploy_GetRequestPath_Url = URL;

/**
 * Tests - CLI - Commands - Deploy - Node Dns Promises.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_NodeDnsPromises_ResolveMxMock = Mock<typeof resolveMx>;

/**
 * Tests - CLI - Commands - Deploy - Owned Rule.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_OwnedRule_Id = string;

export type Tests_Cli_Commands_Deploy_OwnedRule_WorkerName = string;

export type Tests_Cli_Commands_Deploy_OwnedRule_Address = string;

export type Tests_Cli_Commands_Deploy_OwnedRule_Returns = { [Key in keyof Lib_Schema_CloudflareRoutingRule]: Lib_Schema_CloudflareRoutingRule[Key] };

/**
 * Tests - CLI - Commands - Deploy - Plan Custom Domains - Reruns Without Changes Once Both Hosts Are Attached.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_MissingHostname = string;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_MissingHostnames = Tests_Cli_Commands_Deploy_PlanCustomDomains_RerunsWithoutChangesOnceBothHostsAreAttached_MissingHostname[];

/**
 * Tests - CLI - Commands - Deploy - Plan Custom Domains - Returns Both Hosts When None Are Attached.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_MissingHostname = string;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_MissingHostnames = Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_MissingHostname[];

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_RequestUrlEntry = string;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_RequestUrl = Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsBothHostsWhenNoneAreAttached_RequestUrlEntry[];

/**
 * Tests - CLI - Commands - Deploy - Plan Custom Domains - Returns Only The Missing Host When One Is Attached.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsOnlyTheMissingHostWhenOneIsAttached_MissingHostname = string;

export type Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsOnlyTheMissingHostWhenOneIsAttached_MissingHostnames = Tests_Cli_Commands_Deploy_PlanCustomDomains_ReturnsOnlyTheMissingHostWhenOneIsAttached_MissingHostname[];

/**
 * Tests - CLI - Commands - Deploy - Plan Custom Domains - Stops Before Any Change When Another Worker Owns A Host.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanCustomDomains_StopsBeforeAnyChangeWhenAnotherWorkerOwnsAHost_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Creates A Rule For Each Enabled Alias.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_CreatesARuleForEachEnabledAlias_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Keeps Two Workers On One Zone Apart.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_KeepsTwoWorkersOnOneZoneApart_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Never Touches Rules It Did Not Create.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_NeverTouchesRulesItDidNotCreate_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Reruns Without Changes Once The Rules Match.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Deploy_PlanRoutingRules_RerunsWithoutChangesOnceTheRulesMatch_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Stops Before The Rule Limit Counting Rules Others Own.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_StopsBeforeTheRuleLimitCountingRulesOthersOwn_OtherRule = Lib_Schema_CloudflareRoutingRule & {};

export type Tests_Cli_Commands_Deploy_PlanRoutingRules_StopsBeforeTheRuleLimitCountingRulesOthersOwn_OtherRules = Tests_Cli_Commands_Deploy_PlanRoutingRules_StopsBeforeTheRuleLimitCountingRulesOthersOwn_OtherRule[];

/**
 * Tests - CLI - Commands - Deploy - Plan Routing Rules - Updates Changed Rules And Removes Rules For Gone Or Disabled Aliases.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_PlanRoutingRules_UpdatesChangedRulesAndRemovesRulesForGoneOrDisabledAliases_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Print Alias Summary - Displays Labels And Renders Active Status In Green.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_PreviousLevel = typeof chalk.level;

export type Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_StdoutSpy = MockInstance<typeof process.stdout.write>;

export type Tests_Cli_Commands_Deploy_PrintAliasSummary_DisplaysLabelsAndRendersActiveStatusInGreen_Output = string;

/**
 * Tests - CLI - Commands - Deploy - Release Catch All - Leaves A Catch All That Points Elsewhere Alone.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_ReleaseCatchAll_LeavesACatchAllThatPointsElsewhereAlone_FetchSpy = MockInstance<typeof fetch>;

/**
 * Tests - CLI - Commands - Deploy - Release Catch All - Migrates A 1.0.0 Zone Whose Catch All Points At This Worker.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_FetchSpy = MockInstance<typeof fetch>;

export type Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Method = string;

export type Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Path = string;

export type Tests_Cli_Commands_Deploy_ReleaseCatchAll_MigratesA100ZoneWhoseCatchAllPointsAtThisWorker_Plan = { [Key in keyof Cli_Commands_Deploy_PlanRoutingRules_Plan]: Cli_Commands_Deploy_PlanRoutingRules_Plan[Key] };

/**
 * Tests - CLI - Commands - Deploy - Rules Response.
 *
 * @since 1.1.0
 */
export type Tests_Cli_Commands_Deploy_RulesResponse_Input = Parameters<typeof fetch>[0];

export type Tests_Cli_Commands_Deploy_RulesResponse_Rule = Lib_Schema_CloudflareRoutingRule & {};

export type Tests_Cli_Commands_Deploy_RulesResponse_Rules = Tests_Cli_Commands_Deploy_RulesResponse_Rule[];

export type Tests_Cli_Commands_Deploy_RulesResponse_Returns = Response;

export type Tests_Cli_Commands_Deploy_RulesResponse_Page = number;

/**
 * Tests - CLI - Commands - Deploy - Save Env Token And Load Env Token - Reads Only The Worker Env Then The Shell And Writes It Atomically.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_TempRoot = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_ConfigHome = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkDir = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_RootDir = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerDir = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousXdg = string | undefined;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousAppData = string | undefined;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_PreviousToken = string | undefined;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_CwdSpy = MockInstance<() => string>;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_WorkerEnvPath = string;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FirstInode = number;

export type Tests_Cli_Commands_Deploy_SaveEnvTokenAndLoadEnvToken_ReadsOnlyTheWorkerEnvThenTheShellAndWritesItAtomically_FileMode = number;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_WorkerDir = string;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousToken = string | undefined;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_PreviousAccountId = string | undefined;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Builds The Workers Dev Url From The Account Subdomain.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_BuildsTheWorkersDevUrlFromTheAccountSubdomain_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Deploys To The Workers Dev Address Without Touching A Zone.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoSpy = MockInstance<typeof Logger.info>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnSpy = MockInstance<typeof Logger.warn>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindMissingPermissionsSpy = MockInstance<(token: Lib_Cloudflare_Runner_FindMissingPermissions_Token, zoneId: Lib_Cloudflare_Runner_FindMissingPermissions_ZoneId, accountId: Lib_Cloudflare_Runner_FindMissingPermissions_AccountId, emailSending?: Lib_Cloudflare_Runner_FindMissingPermissions_EmailSending) => Lib_Cloudflare_Runner_FindMissingPermissions_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_FindZoneSpy = MockInstance<(token: Lib_Cloudflare_Runner_FindZone_Token, name: Lib_Cloudflare_Runner_FindZone_Name) => Lib_Cloudflare_Runner_FindZone_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ListDestinationAddressesSpy = MockInstance<(token: Lib_Cloudflare_Runner_ListDestinationAddresses_Token, accountId: Lib_Cloudflare_Runner_ListDestinationAddresses_AccountId) => Lib_Cloudflare_Runner_ListDestinationAddresses_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_DeployWorkerSpy = MockInstance<(wranglerTomlPath: Lib_Cloudflare_Runner_DeployWorker_WranglerTomlPath, token: Lib_Cloudflare_Runner_DeployWorker_Token) => Lib_Cloudflare_Runner_DeployWorker_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_ConnectNumbersSpy = MockInstance<(provider: Lib_Telnyx_Runner_ConnectNumbers_Provider, numbers: Lib_Telnyx_Runner_ConnectNumbers_Numbers, baseUrl: Lib_Telnyx_Runner_ConnectNumbers_BaseUrl) => Lib_Telnyx_Runner_ConnectNumbers_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_Toml = string;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_InfoMessages = string[];

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_DeploysToTheWorkersDevAddressWithoutTouchingAZone_WarnMessages = string[];

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Explains A Missing Workers Dev Subdomain And Skips The Phone Webhooks.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_DeployWorkerSpy = MockInstance<(wranglerTomlPath: Lib_Cloudflare_Runner_DeployWorker_WranglerTomlPath, token: Lib_Cloudflare_Runner_DeployWorker_Token) => Lib_Cloudflare_Runner_DeployWorker_Returns>;

export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_ExplainsAMissingWorkersDevSubdomainAndSkipsThePhoneWebhooks_ConnectNumbersSpy = MockInstance<(provider: Lib_Telnyx_Runner_ConnectNumbers_Provider, numbers: Lib_Telnyx_Runner_ConnectNumbers_Numbers, baseUrl: Lib_Telnyx_Runner_ConnectNumbers_BaseUrl) => Lib_Telnyx_Runner_ConnectNumbers_Returns>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Picks One Of Several Accounts From The Worker Env Then The Shell Then A Prompt.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_PicksOneOfSeveralAccountsFromTheWorkerEnvThenTheShellThenAPrompt_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Removes Control Characters From Account Names.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_RemovesControlCharactersFromAccountNames_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Resolves The Worker Url From The Base Domain Or The Workers Dev Address.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_ResolvesTheWorkerUrlFromTheBaseDomainOrTheWorkersDevAddress_VerifyTokenSpy = MockInstance<(token: Lib_Cloudflare_Runner_VerifyToken_Token) => Lib_Cloudflare_Runner_VerifyToken_Returns>;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Stops When The Account Cannot Be Used.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_StopsWhenTheAccountCannotBeUsed_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Workers Dev Deploys - Uses The Only Account The Token Can Reach.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WorkersDevDeploys_UsesTheOnlyAccountTheTokenCanReach_Returns = void;

/**
 * Tests - CLI - Commands - Deploy - Write Workers Dev Config.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_ConfigPath = string;

export type Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Settings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };

export type Tests_Cli_Commands_Deploy_WriteWorkersDevConfig_Returns = void;
