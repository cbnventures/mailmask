import { dirname, resolve } from 'node:path';

import { CLIHeader, Logger } from '@cbnventures/nova/toolkit';
import chalk from 'chalk';
import prompts from 'prompts';

import { getPackageVersion } from '../../lib/package-runtime.js';
import {
  addAlias,
  describeAliasStatus,
  listAliases,
  removeAlias,
  setAliasEnabled,
  setAliasExpiry,
  updateAlias,
} from '../commands/alias.js';
import {
  discoverConfigDirs,
  loadEnvForConfig,
} from '../commands/config-io.js';
import { deploy } from '../commands/deploy.js';
import {
  addDestination,
  listDestinations,
  removeDestination,
  updateDestination,
} from '../commands/destination.js';
import {
  addNotifier,
  listNotifiers,
  removeNotifier,
  updateNotifier,
} from '../commands/notifier.js';
import {
  addPhoneAlias,
  describePhoneAliasStatus,
  listPhoneAliases,
  releasePhoneAlias,
  removePhoneAlias,
  searchPhoneNumbers,
  setPhoneAliasEnabled,
  setPhoneAliasExpiry,
  updatePhoneAlias,
} from '../commands/phone-alias.js';
import {
  addPhoneProvider,
  checkPhoneProvider,
  listPhoneProviders,
  removePhoneProvider,
  updatePhoneProvider,
} from '../commands/phone-provider.js';
import { getBaseDomain, getSettings, updateSettings } from '../commands/settings.js';
import {
  formatAliasAddress,
  formatAliasChoice,
  formatAliasIdentifier,
  formatErrorMessage,
  formatPhoneAliasChoice,
  NO_CUSTOM_DOMAIN_ALIAS_NOTICE,
  suggestChoices,
} from './formatters.js';
import {
  manageWorkerFolders,
  pickOrCreateWorkerConfig,
  resolveInteractiveConfigPath,
} from './worker-folders.js';

import type {
  Cli_Menu_Interactive_AddPhoneProviderFlow_ConfigPath,
  Cli_Menu_Interactive_AddPhoneProviderFlow_DestinationCountries,
  Cli_Menu_Interactive_AddPhoneProviderFlow_ErrorMessage,
  Cli_Menu_Interactive_AddPhoneProviderFlow_Name,
  Cli_Menu_Interactive_AddPhoneProviderFlow_Response,
  Cli_Menu_Interactive_AddPhoneProviderFlow_Returns,
  Cli_Menu_Interactive_AliasMenu_Action,
  Cli_Menu_Interactive_AliasMenu_ConfigPath,
  Cli_Menu_Interactive_AliasMenu_ErrorMessage,
  Cli_Menu_Interactive_AliasMenu_InMenu,
  Cli_Menu_Interactive_AliasMenu_Response,
  Cli_Menu_Interactive_AliasMenu_Returns,
  Cli_Menu_Interactive_CreateAliasFlow_AddressHint,
  Cli_Menu_Interactive_CreateAliasFlow_Alias,
  Cli_Menu_Interactive_CreateAliasFlow_BaseDomain,
  Cli_Menu_Interactive_CreateAliasFlow_ConfigPath,
  Cli_Menu_Interactive_CreateAliasFlow_Destinations,
  Cli_Menu_Interactive_CreateAliasFlow_LabelSuffix,
  Cli_Menu_Interactive_CreateAliasFlow_Response,
  Cli_Menu_Interactive_CreateAliasFlow_Returns,
  Cli_Menu_Interactive_CreateAliasFlow_Settings,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_AvailableNumbers,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_ConfigPath,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_DetailsResponse,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_ExistingResponse,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_LabelSuffix,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_Number,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneDestinations,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneProviders,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneResult,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_PickResponse,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_Returns,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_SearchResponse,
  Cli_Menu_Interactive_CreatePhoneAliasFlow_SourceResponse,
  Cli_Menu_Interactive_DestinationMenu_Action,
  Cli_Menu_Interactive_DestinationMenu_AddedEmail,
  Cli_Menu_Interactive_DestinationMenu_AddedName,
  Cli_Menu_Interactive_DestinationMenu_AddResponse,
  Cli_Menu_Interactive_DestinationMenu_ConfigPath,
  Cli_Menu_Interactive_DestinationMenu_Destinations,
  Cli_Menu_Interactive_DestinationMenu_ErrorMessage,
  Cli_Menu_Interactive_DestinationMenu_InMenu,
  Cli_Menu_Interactive_DestinationMenu_PhoneSuffix,
  Cli_Menu_Interactive_DestinationMenu_RemovedDestination,
  Cli_Menu_Interactive_DestinationMenu_RemovedEmailSuffix,
  Cli_Menu_Interactive_DestinationMenu_RemoveResponse,
  Cli_Menu_Interactive_DestinationMenu_Response,
  Cli_Menu_Interactive_DestinationMenu_Returns,
  Cli_Menu_Interactive_InteractiveMenu_Action,
  Cli_Menu_Interactive_InteractiveMenu_ConfigPath,
  Cli_Menu_Interactive_InteractiveMenu_ErrorMessage,
  Cli_Menu_Interactive_InteractiveMenu_Header,
  Cli_Menu_Interactive_InteractiveMenu_ManagedPath,
  Cli_Menu_Interactive_InteractiveMenu_Options,
  Cli_Menu_Interactive_InteractiveMenu_Response,
  Cli_Menu_Interactive_InteractiveMenu_Returns,
  Cli_Menu_Interactive_InteractiveMenu_Running,
  Cli_Menu_Interactive_InteractiveMenu_SwitchedPath,
  Cli_Menu_Interactive_InteractiveMenu_Version,
  Cli_Menu_Interactive_ModifyAliasFlow_Action,
  Cli_Menu_Interactive_ModifyAliasFlow_AddressHint,
  Cli_Menu_Interactive_ModifyAliasFlow_AddressResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_Aliases,
  Cli_Menu_Interactive_ModifyAliasFlow_AllowedResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_AllowedSenders,
  Cli_Menu_Interactive_ModifyAliasFlow_BaseDomain,
  Cli_Menu_Interactive_ModifyAliasFlow_BlockedResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_BlockedSenders,
  Cli_Menu_Interactive_ModifyAliasFlow_ConfigPath,
  Cli_Menu_Interactive_ModifyAliasFlow_ConfirmResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_DestinationIndex,
  Cli_Menu_Interactive_ModifyAliasFlow_DestinationResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_Destinations,
  Cli_Menu_Interactive_ModifyAliasFlow_ExpiresAt,
  Cli_Menu_Interactive_ModifyAliasFlow_ExpiryResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_Identifier,
  Cli_Menu_Interactive_ModifyAliasFlow_LabelResponse,
  Cli_Menu_Interactive_ModifyAliasFlow_Now,
  Cli_Menu_Interactive_ModifyAliasFlow_Response,
  Cli_Menu_Interactive_ModifyAliasFlow_Returns,
  Cli_Menu_Interactive_ModifyAliasFlow_SelectedAlias,
  Cli_Menu_Interactive_ModifyAliasFlow_Settings,
  Cli_Menu_Interactive_ModifyAliasFlow_UpdatedAddress,
  Cli_Menu_Interactive_ModifyAliasFlow_UpdatedAllowed,
  Cli_Menu_Interactive_ModifyAliasFlow_UpdatedBlocked,
  Cli_Menu_Interactive_ModifyAliasFlow_UpdatedDestination,
  Cli_Menu_Interactive_ModifyAliasFlow_UpdatedLabel,
  Cli_Menu_Interactive_ModifyDestinationFlow_ConfigPath,
  Cli_Menu_Interactive_ModifyDestinationFlow_Destinations,
  Cli_Menu_Interactive_ModifyDestinationFlow_EditResponse,
  Cli_Menu_Interactive_ModifyDestinationFlow_PickResponse,
  Cli_Menu_Interactive_ModifyDestinationFlow_Returns,
  Cli_Menu_Interactive_ModifyDestinationFlow_Selected,
  Cli_Menu_Interactive_ModifyDestinationFlow_Updated,
  Cli_Menu_Interactive_ModifyNotifierFlow_ConfigPath,
  Cli_Menu_Interactive_ModifyNotifierFlow_EditResponse,
  Cli_Menu_Interactive_ModifyNotifierFlow_Notifiers,
  Cli_Menu_Interactive_ModifyNotifierFlow_PickResponse,
  Cli_Menu_Interactive_ModifyNotifierFlow_PromptQuestions,
  Cli_Menu_Interactive_ModifyNotifierFlow_Returns,
  Cli_Menu_Interactive_ModifyNotifierFlow_Selected,
  Cli_Menu_Interactive_ModifyNotifierFlow_Updated,
  Cli_Menu_Interactive_ModifyNotifierFlow_Updates,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_Action,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_AllowedResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_AllowedSenders,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_BlockedResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_BlockedSenders,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_ConfigPath,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_DestinationIndex,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_DestinationResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_ExpiresAt,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_ExpiryResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_Identifier,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_LabelResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_Now,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_PhoneAliases,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_PhoneDestinations,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_ReleaseConfirmResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_RemoveConfirmResponse,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_Response,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_Returns,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_SelectedPhoneAlias,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedAllowed,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedBlocked,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedDestination,
  Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedLabel,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_ConfigPath,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_DestinationCountries,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_PhoneProviders,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_PickResponse,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_PlivoEditResponse,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_PlivoErrorMessage,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_Returns,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_Selected,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_TelnyxEditResponse,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_TelnyxErrorMessage,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_UpdatedPlivo,
  Cli_Menu_Interactive_ModifyPhoneProviderFlow_UpdatedTelnyx,
  Cli_Menu_Interactive_NotifierMenu_Action,
  Cli_Menu_Interactive_NotifierMenu_ConfigPath,
  Cli_Menu_Interactive_NotifierMenu_ErrorMessage,
  Cli_Menu_Interactive_NotifierMenu_InMenu,
  Cli_Menu_Interactive_NotifierMenu_Notifiers,
  Cli_Menu_Interactive_NotifierMenu_NtfyResponse,
  Cli_Menu_Interactive_NotifierMenu_ProxyResponse,
  Cli_Menu_Interactive_NotifierMenu_RemoveResponse,
  Cli_Menu_Interactive_NotifierMenu_Response,
  Cli_Menu_Interactive_NotifierMenu_Returns,
  Cli_Menu_Interactive_PhoneAliasMenu_Action,
  Cli_Menu_Interactive_PhoneAliasMenu_ConfigPath,
  Cli_Menu_Interactive_PhoneAliasMenu_ErrorMessage,
  Cli_Menu_Interactive_PhoneAliasMenu_InMenu,
  Cli_Menu_Interactive_PhoneAliasMenu_Response,
  Cli_Menu_Interactive_PhoneAliasMenu_Returns,
  Cli_Menu_Interactive_PhoneProviderMenu_Action,
  Cli_Menu_Interactive_PhoneProviderMenu_ConfigPath,
  Cli_Menu_Interactive_PhoneProviderMenu_ErrorMessage,
  Cli_Menu_Interactive_PhoneProviderMenu_InMenu,
  Cli_Menu_Interactive_PhoneProviderMenu_PhoneProviders,
  Cli_Menu_Interactive_PhoneProviderMenu_RemoveResponse,
  Cli_Menu_Interactive_PhoneProviderMenu_Response,
  Cli_Menu_Interactive_PhoneProviderMenu_Returns,
  Cli_Menu_Interactive_PrintAliases_Aliases,
  Cli_Menu_Interactive_PrintAliases_ConfigPath,
  Cli_Menu_Interactive_PrintAliases_LabelSuffix,
  Cli_Menu_Interactive_PrintAliases_Now,
  Cli_Menu_Interactive_PrintAliases_Returns,
  Cli_Menu_Interactive_PrintAliases_Settings,
  Cli_Menu_Interactive_PrintAliases_Status,
  Cli_Menu_Interactive_PrintPhoneAliases_ConfigPath,
  Cli_Menu_Interactive_PrintPhoneAliases_LabelSuffix,
  Cli_Menu_Interactive_PrintPhoneAliases_Now,
  Cli_Menu_Interactive_PrintPhoneAliases_PhoneAliases,
  Cli_Menu_Interactive_PrintPhoneAliases_Returns,
  Cli_Menu_Interactive_PrintPhoneAliases_Status,
  Cli_Menu_Interactive_SettingsFlow_ConfigPath,
  Cli_Menu_Interactive_SettingsFlow_CurrentSettings,
  Cli_Menu_Interactive_SettingsFlow_ErrorMessage,
  Cli_Menu_Interactive_SettingsFlow_Response,
  Cli_Menu_Interactive_SettingsFlow_Returns,
  Cli_Menu_Interactive_SplitList_Returns,
  Cli_Menu_Interactive_SplitList_Value,
} from '../../types/cli/menu/interactive.d.ts';

/**
 * CLI - Menu - Interactive - Menu.
 *
 * Orchestrates the top-level interactive CLI menu loop and dispatches selections to
 * the alias, phone alias, phone provider, destination, notifier, settings, deploy,
 * and worker folder management flows.
 *
 * @param {Cli_Menu_Interactive_InteractiveMenu_Options} [options] - Options.
 *
 * @returns {Cli_Menu_Interactive_InteractiveMenu_Returns}
 *
 * @since 1.2.0
 */
async function interactiveMenu(options: Cli_Menu_Interactive_InteractiveMenu_Options = {}): Cli_Menu_Interactive_InteractiveMenu_Returns {
  const version: Cli_Menu_Interactive_InteractiveMenu_Version = getPackageVersion();
  const header: Cli_Menu_Interactive_InteractiveMenu_Header = CLIHeader.render([
    chalk.magentaBright(`Mailmask v${version}`),
    chalk.dim('A CBN Ventures Creation'),
  ], {
    style: 'round',
    width: 50,
    marginBottom: 1,
  });

  process.stdout.write(`${header}\n`);

  let configPath: Cli_Menu_Interactive_InteractiveMenu_ConfigPath = await resolveInteractiveConfigPath(options['config'], options['configDirs']);

  if (configPath === undefined) {
    return;
  }

  loadEnvForConfig(dirname(resolve(configPath)));

  let running: Cli_Menu_Interactive_InteractiveMenu_Running = true;

  while (running === true) {
    const response: Cli_Menu_Interactive_InteractiveMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan(`What would you like to do? (${configPath})`),
      choices: [
        {
          title: 'Manage Aliases',
          value: 'aliases',
        },
        {
          title: 'Manage Phone Aliases',
          value: 'phone-aliases',
        },
        {
          title: 'Manage Phone Providers',
          value: 'phone-providers',
        },
        {
          title: 'Manage Destinations',
          value: 'destinations',
        },
        {
          title: 'Manage Notifiers',
          value: 'notifiers',
        },
        {
          title: 'Settings',
          value: 'settings',
        },
        {
          title: 'Deploy',
          value: 'deploy',
        },
        {
          title: 'Switch Worker Folder',
          value: 'switch-worker',
        },
        {
          title: 'Manage Worker Folders',
          value: 'manage-workers',
        },
        {
          title: 'Exit',
          value: 'exit',
        },
      ],
    });
    const action: Cli_Menu_Interactive_InteractiveMenu_Action = response['action'];

    if (action === undefined || action === 'exit') {
      running = false;

      break;
    }

    try {
      if (action === 'aliases') {
        await aliasMenu(configPath);
      } else if (action === 'phone-aliases') {
        await phoneAliasMenu(configPath);
      } else if (action === 'phone-providers') {
        await phoneProviderMenu(configPath);
      } else if (action === 'destinations') {
        await destinationMenu(configPath);
      } else if (action === 'notifiers') {
        await notifierMenu(configPath);
      } else if (action === 'settings') {
        await settingsFlow(configPath);
      } else if (action === 'deploy') {
        await deploy(configPath, true);
      } else if (action === 'switch-worker') {
        const switchedPath: Cli_Menu_Interactive_InteractiveMenu_SwitchedPath = await pickOrCreateWorkerConfig(discoverConfigDirs(), configPath);

        if (switchedPath !== undefined) {
          configPath = switchedPath;
          loadEnvForConfig(dirname(resolve(configPath)));
        }
      } else if (action === 'manage-workers') {
        const managedPath: Cli_Menu_Interactive_InteractiveMenu_ManagedPath = await manageWorkerFolders(configPath);

        if (managedPath !== undefined) {
          configPath = managedPath;
          loadEnvForConfig(dirname(resolve(configPath)));
        }
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_InteractiveMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Alias Menu.
 *
 * Presents the alias sub-menu in a loop for creating, listing,
 * enabling, disabling, re-dating, and removing aliases.
 *
 * @param {Cli_Menu_Interactive_AliasMenu_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_AliasMenu_Returns}
 *
 * @since 0.0.1
 */
async function aliasMenu(configPath: Cli_Menu_Interactive_AliasMenu_ConfigPath): Cli_Menu_Interactive_AliasMenu_Returns {
  let inMenu: Cli_Menu_Interactive_AliasMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_AliasMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Aliases'),
      choices: [
        {
          title: 'Create',
          value: 'create',
        },
        {
          title: 'List',
          value: 'list',
        },
        {
          title: 'Modify',
          value: 'modify',
        },
        {
          title: 'Back',
          value: 'back',
        },
      ],
    });
    const action: Cli_Menu_Interactive_AliasMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    try {
      if (action === 'create') {
        await createAliasFlow(configPath);
      } else if (action === 'list') {
        printAliases(configPath);
      } else if (action === 'modify') {
        await modifyAliasFlow(configPath);
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_AliasMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Create Alias Flow.
 *
 * Prompts for the alias style or custom address, destination, label,
 * expiry, and sender rules, then creates the alias.
 *
 * @param {Cli_Menu_Interactive_CreateAliasFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_CreateAliasFlow_Returns}
 *
 * @since 0.0.1
 */
async function createAliasFlow(configPath: Cli_Menu_Interactive_CreateAliasFlow_ConfigPath): Cli_Menu_Interactive_CreateAliasFlow_Returns {
  const destinations: Cli_Menu_Interactive_CreateAliasFlow_Destinations = listDestinations(configPath);
  const settings: Cli_Menu_Interactive_CreateAliasFlow_Settings = getSettings(configPath);
  const baseDomain: Cli_Menu_Interactive_CreateAliasFlow_BaseDomain = getBaseDomain(settings);
  const addressHint: Cli_Menu_Interactive_CreateAliasFlow_AddressHint = (baseDomain === undefined) ? 'the part before @' : `before @${baseDomain}`;

  if (destinations.length === 0) {
    Logger.warn('Add a destination first. Aliases need an inbox to forward to.');

    return;
  }

  const response: Cli_Menu_Interactive_CreateAliasFlow_Response = await prompts([
    {
      type: 'select',
      name: 'style',
      message: 'Address:',
      choices: [
        {
          title: 'Two random words (e.g. velvet-harbor-42)',
          value: 'words',
        },
        {
          title: 'Random characters (e.g. k7mq2xv9pa)',
          value: 'random',
        },
        {
          title: 'Custom',
          value: 'custom',
        },
      ],
    },
    {
      type: (previous) => (previous === 'custom') ? 'text' : null,
      name: 'address',
      message: `Custom address (${addressHint}):`,
      validate: (value) => value.trim().length > 0 || 'Address is required',
    },
    {
      type: 'select',
      name: 'destination',
      message: 'Forward to:',
      choices: destinations.map((destination) => ({
        title: `${destination['name']} (${destination['email']})`,
        value: destination['name'],
      })),
    },
    {
      type: 'text',
      name: 'label',
      message: 'Label (where you used it, optional):',
    },
    {
      type: 'text',
      name: 'expires',
      message: 'Expires (e.g. 30m, 7d, 2026-12-31, or "never"):',
      initial: 'never',
    },
    {
      type: 'text',
      name: 'allowedSenders',
      message: 'Only accept from (comma-separated, optional, e.g. *@shop.com):',
    },
    {
      type: 'text',
      name: 'blockedSenders',
      message: 'Block senders (comma-separated, optional, e.g. spam@shop.com):',
    },
  ]);

  // Prompts stops early on cancel, leaving the last answer unset.
  if (response['blockedSenders'] === undefined) {
    return;
  }

  const alias: Cli_Menu_Interactive_CreateAliasFlow_Alias = addAlias(configPath, {
    address: (response['style'] === 'custom') ? response['address'] : undefined,
    style: (response['style'] === 'random') ? 'random' : 'words',
    destination: response['destination'],
    label: (typeof response['label'] === 'string' && response['label'].trim() !== '') ? response['label'].trim() : undefined,
    expires: response['expires'],
    allowedSenders: splitList(response['allowedSenders']),
    blockedSenders: splitList(response['blockedSenders']),
  });
  const labelSuffix: Cli_Menu_Interactive_CreateAliasFlow_LabelSuffix = (alias['label'] !== undefined) ? ` (${alias['label']})` : '';

  Logger.info(`Created ${chalk.green(formatAliasAddress(alias['address'], baseDomain))}${labelSuffix}. Deploy to start receiving mail.`);

  if (baseDomain === undefined) {
    Logger.warn(NO_CUSTOM_DOMAIN_ALIAS_NOTICE);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Modify Alias Flow.
 *
 * Lets the user pick an alias and edit its label, address, destination,
 * enabled state, expiry, sender rules, or remove it.
 *
 * @param {Cli_Menu_Interactive_ModifyAliasFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_ModifyAliasFlow_Returns}
 *
 * @since 0.0.1
 */
async function modifyAliasFlow(configPath: Cli_Menu_Interactive_ModifyAliasFlow_ConfigPath): Cli_Menu_Interactive_ModifyAliasFlow_Returns {
  const aliases: Cli_Menu_Interactive_ModifyAliasFlow_Aliases = listAliases(configPath);
  const settings: Cli_Menu_Interactive_ModifyAliasFlow_Settings = getSettings(configPath);
  const baseDomain: Cli_Menu_Interactive_ModifyAliasFlow_BaseDomain = getBaseDomain(settings);
  const addressHint: Cli_Menu_Interactive_ModifyAliasFlow_AddressHint = (baseDomain === undefined) ? 'the part before @' : `before @${baseDomain}`;
  const now: Cli_Menu_Interactive_ModifyAliasFlow_Now = Date.now();

  if (aliases.length === 0) {
    Logger.info('No aliases yet.');

    return;
  }

  const response: Cli_Menu_Interactive_ModifyAliasFlow_Response = await prompts([
    {
      type: 'autocomplete',
      name: 'address',
      message: 'Alias:',
      suggest: suggestChoices,
      choices: aliases.map((alias) => ({
        title: formatAliasChoice(alias, baseDomain, now),
        value: alias['address'],
      })),
    },
    {
      type: 'select',
      name: 'action',
      message: 'Action:',
      choices: [
        {
          title: 'Edit label',
          value: 'label',
        },
        {
          title: 'Edit address',
          value: 'address',
        },
        {
          title: 'Change destination',
          value: 'destination',
        },
        {
          title: 'Enable',
          value: 'enable',
        },
        {
          title: 'Disable',
          value: 'disable',
        },
        {
          title: 'Change expiry',
          value: 'expiry',
        },
        {
          title: 'Edit allowed senders',
          value: 'allowed-senders',
        },
        {
          title: 'Edit blocked senders',
          value: 'blocked-senders',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
      ],
    },
  ]);

  if (response['address'] === undefined) {
    return;
  }

  const selectedAlias: Cli_Menu_Interactive_ModifyAliasFlow_SelectedAlias = aliases.find((alias) => alias['address'] === response['address']);

  if (selectedAlias === undefined) {
    return;
  }

  const identifier: Cli_Menu_Interactive_ModifyAliasFlow_Identifier = formatAliasIdentifier(response['address'], selectedAlias['label']);
  const action: Cli_Menu_Interactive_ModifyAliasFlow_Action = response['action'];

  switch (action) {
    case 'label': {
      const labelResponse: Cli_Menu_Interactive_ModifyAliasFlow_LabelResponse = await prompts({
        type: 'text',
        name: 'label',
        message: 'Label (leave empty to clear):',
        initial: selectedAlias['label'] ?? '',
      });

      if (labelResponse['label'] === undefined) {
        break;
      }

      const updatedLabel: Cli_Menu_Interactive_ModifyAliasFlow_UpdatedLabel = updateAlias(configPath, response['address'], {
        label: (labelResponse['label'].trim() === '') ? null : labelResponse['label'].trim(),
      });

      Logger.info(`Alias ${formatAliasIdentifier(updatedLabel['address'], updatedLabel['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'address': {
      const addressResponse: Cli_Menu_Interactive_ModifyAliasFlow_AddressResponse = await prompts({
        type: 'text',
        name: 'address',
        message: `Address (${addressHint}):`,
        initial: selectedAlias['address'],
        validate: (value) => value.trim().length > 0 || 'Address is required',
      });

      if (addressResponse['address'] === undefined) {
        break;
      }

      const updatedAddress: Cli_Menu_Interactive_ModifyAliasFlow_UpdatedAddress = updateAlias(configPath, response['address'], {
        address: addressResponse['address'],
      });

      Logger.info(`Alias ${formatAliasIdentifier(updatedAddress['address'], updatedAddress['label'])} updated. Cloudflare Email Routing rules will update on next deploy.`);
      break;
    }

    case 'destination': {
      const destinations: Cli_Menu_Interactive_ModifyAliasFlow_Destinations = listDestinations(configPath);
      const destinationIndex: Cli_Menu_Interactive_ModifyAliasFlow_DestinationIndex = Math.max(0, destinations.findIndex((destination) => destination['name'] === selectedAlias['destination']));
      const destinationResponse: Cli_Menu_Interactive_ModifyAliasFlow_DestinationResponse = await prompts({
        type: 'select',
        name: 'destination',
        message: 'Forward to:',
        initial: destinationIndex,
        choices: destinations.map((destination) => ({
          title: `${destination['name']} (${destination['email']})`,
          value: destination['name'],
        })),
      });

      if (destinationResponse['destination'] === undefined) {
        break;
      }

      const updatedDestination: Cli_Menu_Interactive_ModifyAliasFlow_UpdatedDestination = updateAlias(configPath, response['address'], {
        destination: destinationResponse['destination'],
      });

      Logger.info(`Alias ${formatAliasIdentifier(updatedDestination['address'], updatedDestination['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'enable':
    case 'disable': {
      setAliasEnabled(configPath, response['address'], action === 'enable');

      Logger.info(`Alias ${identifier} ${action}d. Deploy to apply.`);
      break;
    }

    case 'expiry': {
      const expiryResponse: Cli_Menu_Interactive_ModifyAliasFlow_ExpiryResponse = await prompts({
        type: 'text',
        name: 'expires',
        message: 'Expires (e.g. 30m, 7d, 2026-12-31, or "never"):',
        initial: selectedAlias['expires_at'] ?? 'never',
      });

      if (expiryResponse['expires'] === undefined) {
        break;
      }

      const expiresAt: Cli_Menu_Interactive_ModifyAliasFlow_ExpiresAt = setAliasExpiry(configPath, response['address'], expiryResponse['expires']);

      Logger.info(`Alias ${identifier} now expires: ${expiresAt ?? 'never'}. Deploy to apply.`);
      break;
    }

    case 'allowed-senders': {
      const allowedResponse: Cli_Menu_Interactive_ModifyAliasFlow_AllowedResponse = await prompts({
        type: 'text',
        name: 'allowedSenders',
        message: 'Allowed senders (comma-separated, leave empty to clear):',
        initial: (selectedAlias['allowed_senders'] ?? []).join(', '),
      });

      if (allowedResponse['allowedSenders'] === undefined) {
        break;
      }

      const allowedSenders: Cli_Menu_Interactive_ModifyAliasFlow_AllowedSenders = splitList(allowedResponse['allowedSenders']);
      const updatedAllowed: Cli_Menu_Interactive_ModifyAliasFlow_UpdatedAllowed = updateAlias(configPath, response['address'], {
        allowedSenders: allowedSenders ?? null,
      });

      Logger.info(`Alias ${formatAliasIdentifier(updatedAllowed['address'], updatedAllowed['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'blocked-senders': {
      const blockedResponse: Cli_Menu_Interactive_ModifyAliasFlow_BlockedResponse = await prompts({
        type: 'text',
        name: 'blockedSenders',
        message: 'Blocked senders (comma-separated, leave empty to clear):',
        initial: (selectedAlias['blocked_senders'] ?? []).join(', '),
      });

      if (blockedResponse['blockedSenders'] === undefined) {
        break;
      }

      const blockedSenders: Cli_Menu_Interactive_ModifyAliasFlow_BlockedSenders = splitList(blockedResponse['blockedSenders']);
      const updatedBlocked: Cli_Menu_Interactive_ModifyAliasFlow_UpdatedBlocked = updateAlias(configPath, response['address'], {
        blockedSenders: blockedSenders ?? null,
      });

      Logger.info(`Alias ${formatAliasIdentifier(updatedBlocked['address'], updatedBlocked['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'remove': {
      const confirmResponse: Cli_Menu_Interactive_ModifyAliasFlow_ConfirmResponse = await prompts({
        type: 'confirm',
        name: 'confirmed',
        message: `Remove alias ${identifier}?`,
        initial: false,
      });

      if (confirmResponse['confirmed'] === true) {
        removeAlias(configPath, response['address']);

        Logger.info(`Alias ${identifier} removed. Deploy to apply.`);
      }
      break;
    }

    default: {
      break;
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Phone Alias Menu.
 *
 * Presents the phone alias sub-menu in a loop for adding, listing, enabling,
 * disabling, re-dating, removing, and releasing phone aliases.
 *
 * @param {Cli_Menu_Interactive_PhoneAliasMenu_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_PhoneAliasMenu_Returns}
 *
 * @since 1.2.0
 */
async function phoneAliasMenu(configPath: Cli_Menu_Interactive_PhoneAliasMenu_ConfigPath): Cli_Menu_Interactive_PhoneAliasMenu_Returns {
  let inMenu: Cli_Menu_Interactive_PhoneAliasMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_PhoneAliasMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Phone Aliases'),
      choices: [
        {
          title: 'Add',
          value: 'add',
        },
        {
          title: 'List',
          value: 'list',
        },
        {
          title: 'Modify',
          value: 'modify',
        },
        {
          title: 'Back',
          value: 'back',
        },
      ],
    });
    const action: Cli_Menu_Interactive_PhoneAliasMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    try {
      if (action === 'add') {
        await createPhoneAliasFlow(configPath);
      } else if (action === 'list') {
        printPhoneAliases(configPath);
      } else if (action === 'modify') {
        await modifyPhoneAliasFlow(configPath);
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_PhoneAliasMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Create Phone Alias Flow.
 *
 * Walks through a new phone alias: provider, destination phone, and a number
 * the account has or one found by a search. A purchase is confirmed last.
 *
 * @param {Cli_Menu_Interactive_CreatePhoneAliasFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_CreatePhoneAliasFlow_Returns}
 *
 * @since 1.2.0
 */
async function createPhoneAliasFlow(configPath: Cli_Menu_Interactive_CreatePhoneAliasFlow_ConfigPath): Cli_Menu_Interactive_CreatePhoneAliasFlow_Returns {
  const phoneProviders: Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneProviders = listPhoneProviders(configPath);
  const phoneDestinations: Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneDestinations = listDestinations(configPath).filter((destination) => destination['phone'] !== undefined);

  if (phoneProviders.length === 0) {
    Logger.warn('Add a phone provider first. Phone aliases need a Telnyx or Plivo account.');

    return;
  }

  if (phoneDestinations.length === 0) {
    Logger.warn('Give a destination a phone number first. Phone aliases forward texts to it.');

    return;
  }

  const sourceResponse: Cli_Menu_Interactive_CreatePhoneAliasFlow_SourceResponse = await prompts([
    {
      type: 'select',
      name: 'provider',
      message: 'Phone provider:',
      choices: phoneProviders.map((phoneProvider) => ({
        title: `${phoneProvider['name']} (${phoneProvider['type']})`,
        value: phoneProvider['name'],
      })),
    },
    {
      type: 'select',
      name: 'destination',
      message: 'Forward texts to:',
      choices: phoneDestinations.map((destination) => ({
        title: `${destination['name']} (${destination['phone'] ?? ''})`,
        value: destination['name'],
      })),
    },
    {
      type: 'select',
      name: 'source',
      message: 'Number:',
      choices: [
        {
          title: 'Search for a new number to buy',
          value: 'buy',
        },
        {
          title: 'Use a number the account already has',
          value: 'existing',
        },
      ],
    },
  ]);

  if (sourceResponse['source'] === undefined) {
    return;
  }

  let number: Cli_Menu_Interactive_CreatePhoneAliasFlow_Number = undefined;

  if (sourceResponse['source'] === 'existing') {
    const existingResponse: Cli_Menu_Interactive_CreatePhoneAliasFlow_ExistingResponse = await prompts({
      type: 'text',
      name: 'number',
      message: 'Number on the account (e.g. +15550100100):',
      validate: (value) => value.trim().length > 0 || 'Number is required',
    });

    number = existingResponse['number'];
  } else {
    const searchResponse: Cli_Menu_Interactive_CreatePhoneAliasFlow_SearchResponse = await prompts([
      {
        type: 'text',
        name: 'country',
        message: 'Two-letter country code:',
        initial: 'US',
      },
      {
        type: 'text',
        name: 'areaCode',
        message: 'Area code (optional):',
      },
    ]);

    if (searchResponse['areaCode'] === undefined) {
      return;
    }

    const availableNumbers: Cli_Menu_Interactive_CreatePhoneAliasFlow_AvailableNumbers = await searchPhoneNumbers(configPath, sourceResponse['provider'], {
      countryCode: String(searchResponse['country']).trim().toUpperCase(),
      areaCode: (String(searchResponse['areaCode']).trim() !== '') ? String(searchResponse['areaCode']).trim() : undefined,
      limit: 10,
    });

    if (availableNumbers.length === 0) {
      Logger.info('No numbers found. Try another area code or country.');

      return;
    }

    const pickResponse: Cli_Menu_Interactive_CreatePhoneAliasFlow_PickResponse = await prompts({
      type: 'select',
      name: 'number',
      message: 'Number to buy:',
      choices: availableNumbers.map((availableNumber) => ({
        title: `${availableNumber['number']} (${availableNumber['features'].join(', ')})`,
        value: availableNumber['number'],
      })),
    });

    number = pickResponse['number'];
  }

  if (number === undefined) {
    return;
  }

  const detailsResponse: Cli_Menu_Interactive_CreatePhoneAliasFlow_DetailsResponse = await prompts([
    {
      type: 'text',
      name: 'label',
      message: 'Label (where you used it, optional):',
    },
    {
      type: 'text',
      name: 'expires',
      message: 'Expires (e.g. 30m, 7d, 2026-12-31, or "never"):',
      initial: 'never',
    },
    {
      type: 'text',
      name: 'allowedSenders',
      message: 'Only accept from (comma-separated, optional, e.g. +1555*, ACME):',
    },
    {
      type: 'text',
      name: 'blockedSenders',
      message: 'Block senders (comma-separated, optional, e.g. SPAM):',
    },
    {
      type: (sourceResponse['source'] === 'buy') ? 'confirm' : null,
      name: 'confirmed',
      message: `Buy ${number} from "${sourceResponse['provider']}"? This charges your provider account.`,
      initial: false,
    },
  ]);

  // Prompts stops early on cancel, leaving the last answer unset.
  if (detailsResponse['blockedSenders'] === undefined) {
    return;
  }

  if (sourceResponse['source'] === 'buy' && detailsResponse['confirmed'] !== true) {
    Logger.info('Nothing was bought.');

    return;
  }

  const phoneResult: Cli_Menu_Interactive_CreatePhoneAliasFlow_PhoneResult = await addPhoneAlias(configPath, {
    number,
    buy: sourceResponse['source'] === 'buy',
    provider: sourceResponse['provider'],
    destination: sourceResponse['destination'],
    label: (typeof detailsResponse['label'] === 'string' && detailsResponse['label'].trim() !== '') ? detailsResponse['label'].trim() : undefined,
    expires: detailsResponse['expires'],
    allowedSenders: splitList(detailsResponse['allowedSenders']),
    blockedSenders: splitList(detailsResponse['blockedSenders']),
  });
  const labelSuffix: Cli_Menu_Interactive_CreatePhoneAliasFlow_LabelSuffix = (phoneResult['phoneAlias']['label'] !== undefined) ? ` (${phoneResult['phoneAlias']['label']})` : '';

  Logger.info(`Created phone alias ${chalk.green(phoneResult['phoneAlias']['number'])}${labelSuffix} (${phoneResult['status']}). Deploy to start receiving texts.`);

  return;
}

/**
 * CLI - Menu - Interactive - Modify Phone Alias Flow.
 *
 * Lets the user pick a phone alias and edit its label, destination, enabled
 * state, expiry, sender rules, remove it, or release it.
 *
 * @param {Cli_Menu_Interactive_ModifyPhoneAliasFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_ModifyPhoneAliasFlow_Returns}
 *
 * @since 1.2.0
 */
async function modifyPhoneAliasFlow(configPath: Cli_Menu_Interactive_ModifyPhoneAliasFlow_ConfigPath): Cli_Menu_Interactive_ModifyPhoneAliasFlow_Returns {
  const phoneAliases: Cli_Menu_Interactive_ModifyPhoneAliasFlow_PhoneAliases = listPhoneAliases(configPath);
  const now: Cli_Menu_Interactive_ModifyPhoneAliasFlow_Now = Date.now();

  if (phoneAliases.length === 0) {
    Logger.info('No phone aliases yet.');

    return;
  }

  const response: Cli_Menu_Interactive_ModifyPhoneAliasFlow_Response = await prompts([
    {
      type: 'autocomplete',
      name: 'number',
      message: 'Phone alias:',
      suggest: suggestChoices,
      choices: phoneAliases.map((phoneAlias) => ({
        title: formatPhoneAliasChoice(phoneAlias, now),
        value: phoneAlias['number'],
      })),
    },
    {
      type: 'select',
      name: 'action',
      message: 'Action:',
      choices: [
        {
          title: 'Edit label',
          value: 'label',
        },
        {
          title: 'Change destination',
          value: 'destination',
        },
        {
          title: 'Enable',
          value: 'enable',
        },
        {
          title: 'Disable',
          value: 'disable',
        },
        {
          title: 'Change expiry',
          value: 'expiry',
        },
        {
          title: 'Edit allowed senders',
          value: 'allowed-senders',
        },
        {
          title: 'Edit blocked senders',
          value: 'blocked-senders',
        },
        {
          title: 'Remove (keep the number)',
          value: 'remove',
        },
        {
          title: 'Release (give the number back)',
          value: 'release',
        },
      ],
    },
  ]);

  if (response['number'] === undefined) {
    return;
  }

  const selectedPhoneAlias: Cli_Menu_Interactive_ModifyPhoneAliasFlow_SelectedPhoneAlias = phoneAliases.find((phoneAlias) => phoneAlias['number'] === response['number']);

  if (selectedPhoneAlias === undefined) {
    return;
  }

  const identifier: Cli_Menu_Interactive_ModifyPhoneAliasFlow_Identifier = formatAliasIdentifier(response['number'], selectedPhoneAlias['label']);
  const action: Cli_Menu_Interactive_ModifyPhoneAliasFlow_Action = response['action'];

  switch (action) {
    case 'label': {
      const labelResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_LabelResponse = await prompts({
        type: 'text',
        name: 'label',
        message: 'Label (leave empty to clear):',
        initial: selectedPhoneAlias['label'] ?? '',
      });

      if (labelResponse['label'] === undefined) {
        break;
      }

      const updatedLabel: Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedLabel = updatePhoneAlias(configPath, response['number'], {
        label: (labelResponse['label'].trim() === '') ? null : labelResponse['label'].trim(),
      });

      Logger.info(`Phone alias ${formatAliasIdentifier(updatedLabel['number'], updatedLabel['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'destination': {
      const phoneDestinations: Cli_Menu_Interactive_ModifyPhoneAliasFlow_PhoneDestinations = listDestinations(configPath).filter((destination) => destination['phone'] !== undefined);
      const destinationIndex: Cli_Menu_Interactive_ModifyPhoneAliasFlow_DestinationIndex = Math.max(0, phoneDestinations.findIndex((destination) => destination['name'] === selectedPhoneAlias['destination']));
      const destinationResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_DestinationResponse = await prompts({
        type: 'select',
        name: 'destination',
        message: 'Forward texts to:',
        initial: destinationIndex,
        choices: phoneDestinations.map((destination) => ({
          title: `${destination['name']} (${destination['phone'] ?? ''})`,
          value: destination['name'],
        })),
      });

      if (destinationResponse['destination'] === undefined) {
        break;
      }

      const updatedDestination: Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedDestination = updatePhoneAlias(configPath, response['number'], {
        destination: destinationResponse['destination'],
      });

      Logger.info(`Phone alias ${formatAliasIdentifier(updatedDestination['number'], updatedDestination['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'enable':
    case 'disable': {
      setPhoneAliasEnabled(configPath, response['number'], action === 'enable');

      Logger.info(`Phone alias ${identifier} ${action}d. Deploy to apply.`);
      break;
    }

    case 'expiry': {
      const expiryResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_ExpiryResponse = await prompts({
        type: 'text',
        name: 'expires',
        message: 'Expires (e.g. 30m, 7d, 2026-12-31, or "never"):',
        initial: selectedPhoneAlias['expires_at'] ?? 'never',
      });

      if (expiryResponse['expires'] === undefined) {
        break;
      }

      const expiresAt: Cli_Menu_Interactive_ModifyPhoneAliasFlow_ExpiresAt = setPhoneAliasExpiry(configPath, response['number'], expiryResponse['expires']);

      Logger.info(`Phone alias ${identifier} now expires: ${expiresAt ?? 'never'}. Deploy to apply.`);
      break;
    }

    case 'allowed-senders': {
      const allowedResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_AllowedResponse = await prompts({
        type: 'text',
        name: 'allowedSenders',
        message: 'Allowed senders (comma-separated, leave empty to clear):',
        initial: (selectedPhoneAlias['allowed_senders'] ?? []).join(', '),
      });

      if (allowedResponse['allowedSenders'] === undefined) {
        break;
      }

      const allowedSenders: Cli_Menu_Interactive_ModifyPhoneAliasFlow_AllowedSenders = splitList(allowedResponse['allowedSenders']);
      const updatedAllowed: Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedAllowed = updatePhoneAlias(configPath, response['number'], {
        allowedSenders: allowedSenders ?? null,
      });

      Logger.info(`Phone alias ${formatAliasIdentifier(updatedAllowed['number'], updatedAllowed['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'blocked-senders': {
      const blockedResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_BlockedResponse = await prompts({
        type: 'text',
        name: 'blockedSenders',
        message: 'Blocked senders (comma-separated, leave empty to clear):',
        initial: (selectedPhoneAlias['blocked_senders'] ?? []).join(', '),
      });

      if (blockedResponse['blockedSenders'] === undefined) {
        break;
      }

      const blockedSenders: Cli_Menu_Interactive_ModifyPhoneAliasFlow_BlockedSenders = splitList(blockedResponse['blockedSenders']);
      const updatedBlocked: Cli_Menu_Interactive_ModifyPhoneAliasFlow_UpdatedBlocked = updatePhoneAlias(configPath, response['number'], {
        blockedSenders: blockedSenders ?? null,
      });

      Logger.info(`Phone alias ${formatAliasIdentifier(updatedBlocked['number'], updatedBlocked['label'])} updated. Deploy to apply.`);
      break;
    }

    case 'remove': {
      const removeConfirmResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_RemoveConfirmResponse = await prompts({
        type: 'confirm',
        name: 'confirmed',
        message: `Remove phone alias ${identifier} (the number stays on the provider account)?`,
        initial: false,
      });

      if (removeConfirmResponse['confirmed'] === true) {
        removePhoneAlias(configPath, response['number']);

        Logger.info(`Phone alias ${identifier} removed. The number is still on the provider account. Deploy to apply.`);
      }
      break;
    }

    case 'release': {
      const releaseConfirmResponse: Cli_Menu_Interactive_ModifyPhoneAliasFlow_ReleaseConfirmResponse = await prompts({
        type: 'confirm',
        name: 'confirmed',
        message: `Release ${identifier}? Releasing a number cannot be undone.`,
        initial: false,
      });

      if (releaseConfirmResponse['confirmed'] === true) {
        await releasePhoneAlias(configPath, response['number']);

        Logger.info(`Released ${identifier} and removed its phone alias. Deploy to apply.`);
      }
      break;
    }

    default: {
      break;
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Phone Provider Menu.
 *
 * Presents the phone provider sub-menu for adding, listing, and removing the
 * Telnyx and Plivo accounts that phone alias numbers belong to.
 *
 * @param {Cli_Menu_Interactive_PhoneProviderMenu_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_PhoneProviderMenu_Returns}
 *
 * @since 1.2.0
 */
async function phoneProviderMenu(configPath: Cli_Menu_Interactive_PhoneProviderMenu_ConfigPath): Cli_Menu_Interactive_PhoneProviderMenu_Returns {
  let inMenu: Cli_Menu_Interactive_PhoneProviderMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_PhoneProviderMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Phone Providers'),
      choices: [
        {
          title: 'Add',
          value: 'add',
        },
        {
          title: 'List',
          value: 'list',
        },
        {
          title: 'Modify',
          value: 'modify',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
        {
          title: 'Back',
          value: 'back',
        },
      ],
    });
    const action: Cli_Menu_Interactive_PhoneProviderMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    try {
      const phoneProviders: Cli_Menu_Interactive_PhoneProviderMenu_PhoneProviders = listPhoneProviders(configPath);

      if (action === 'add') {
        await addPhoneProviderFlow(configPath);
      } else if (action === 'list') {
        if (phoneProviders.length === 0) {
          Logger.info('No phone providers yet.');
        }

        for (const phoneProvider of phoneProviders) {
          process.stdout.write(`  ${chalk.cyan(phoneProvider['name'])}  ${phoneProvider['type']}\n`);
        }
      } else if (action === 'modify') {
        await modifyPhoneProviderFlow(configPath);
      } else if (action === 'remove' && phoneProviders.length > 0) {
        const removeResponse: Cli_Menu_Interactive_PhoneProviderMenu_RemoveResponse = await prompts({
          type: 'select',
          name: 'name',
          message: 'Phone provider to remove:',
          choices: phoneProviders.map((phoneProvider) => ({
            title: `${phoneProvider['name']} (${phoneProvider['type']})`,
            value: phoneProvider['name'],
          })),
        });

        if (removeResponse['name'] !== undefined) {
          removePhoneProvider(configPath, removeResponse['name']);

          Logger.info(`Phone provider "${removeResponse['name']}" removed.`);
        }
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_PhoneProviderMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Add Phone Provider Flow.
 *
 * Asks for a Telnyx or Plivo account's credentials, saves them, and checks them
 * with the provider so a wrong key shows up right away instead of at deploy.
 *
 * @param {Cli_Menu_Interactive_AddPhoneProviderFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_AddPhoneProviderFlow_Returns}
 *
 * @since 1.2.0
 */
async function addPhoneProviderFlow(configPath: Cli_Menu_Interactive_AddPhoneProviderFlow_ConfigPath): Cli_Menu_Interactive_AddPhoneProviderFlow_Returns {
  const response: Cli_Menu_Interactive_AddPhoneProviderFlow_Response = await prompts([
    {
      type: 'select',
      name: 'type',
      message: 'Provider:',
      choices: [
        {
          title: 'Telnyx',
          value: 'telnyx',
        },
        {
          title: 'Plivo',
          value: 'plivo',
        },
      ],
    },
    {
      type: 'text',
      name: 'name',
      message: 'Short name (e.g. telnyx):',
      initial: (previous) => String(previous),
      validate: (value) => value.trim().length > 0 || 'Name is required',
    },
    {
      type: (_previous, values) => (values['type'] === 'telnyx') ? 'password' : null,
      name: 'apiKey',
      message: 'API key (Keys & Credentials):',
    },
    {
      type: (_previous, values) => (values['type'] === 'telnyx') ? 'text' : null,
      name: 'publicKey',
      message: 'Public key for webhook signatures (base64):',
    },
    {
      type: (_previous, values) => (values['type'] === 'telnyx') ? 'text' : null,
      name: 'countries',
      message: 'Countries the numbers may text (comma-separated codes, empty for every country):',
    },
    {
      type: (_previous, values) => (values['type'] === 'plivo') ? 'text' : null,
      name: 'authId',
      message: 'Auth ID:',
    },
    {
      type: (_previous, values) => (values['type'] === 'plivo') ? 'password' : null,
      name: 'authToken',
      message: 'Auth token:',
    },
  ]);

  // Prompts stops early on cancel, leaving the last answer unset.
  if (response['countries'] === undefined && response['authToken'] === undefined) {
    return;
  }

  const name: Cli_Menu_Interactive_AddPhoneProviderFlow_Name = String(response['name']).trim();

  if (response['type'] === 'telnyx') {
    const destinationCountries: Cli_Menu_Interactive_AddPhoneProviderFlow_DestinationCountries = splitList(response['countries']);

    addPhoneProvider(configPath, {
      type: 'telnyx',
      name,
      api_key: String(response['apiKey']).trim(),
      public_key: String(response['publicKey']).trim(),
      ...((destinationCountries !== undefined) ? { destination_countries: destinationCountries.map((destinationCountry) => destinationCountry.toUpperCase()) } : {}),
    });
  } else {
    addPhoneProvider(configPath, {
      type: 'plivo',
      name,
      auth_id: String(response['authId']).trim(),
      auth_token: String(response['authToken']).trim(),
    });
  }

  Logger.info(`Phone provider "${name}" added. Checking the credentials...`);

  try {
    await checkPhoneProvider(configPath, name);

    Logger.info(`Phone provider "${name}" accepted the credentials.`);
  } catch (error) {
    const errorMessage: Cli_Menu_Interactive_AddPhoneProviderFlow_ErrorMessage = formatErrorMessage(error);

    Logger.warn(`The provider was saved, but the check failed: ${errorMessage}`);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Modify Phone Provider Flow.
 *
 * Lets the user pick a phone provider and edit its name or provider-specific
 * credentials, then re-checks the saved credentials.
 *
 * @param {Cli_Menu_Interactive_ModifyPhoneProviderFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_ModifyPhoneProviderFlow_Returns}
 *
 * @since 1.3.0
 */
async function modifyPhoneProviderFlow(configPath: Cli_Menu_Interactive_ModifyPhoneProviderFlow_ConfigPath): Cli_Menu_Interactive_ModifyPhoneProviderFlow_Returns {
  const phoneProviders: Cli_Menu_Interactive_ModifyPhoneProviderFlow_PhoneProviders = listPhoneProviders(configPath);

  if (phoneProviders.length === 0) {
    Logger.info('No phone providers yet.');

    return;
  }

  const pickResponse: Cli_Menu_Interactive_ModifyPhoneProviderFlow_PickResponse = await prompts({
    type: 'select',
    name: 'name',
    message: 'Phone provider to modify:',
    choices: phoneProviders.map((phoneProvider) => ({
      title: `${phoneProvider['name']} (${phoneProvider['type']})`,
      value: phoneProvider['name'],
    })),
  });

  if (pickResponse['name'] === undefined) {
    return;
  }

  const selected: Cli_Menu_Interactive_ModifyPhoneProviderFlow_Selected = phoneProviders.find((phoneProvider) => phoneProvider['name'] === pickResponse['name']);

  if (selected === undefined) {
    return;
  }

  if (selected['type'] === 'telnyx') {
    const telnyxEditResponse: Cli_Menu_Interactive_ModifyPhoneProviderFlow_TelnyxEditResponse = await prompts([
      {
        type: 'text',
        name: 'name',
        message: 'Short name:',
        initial: selected['name'],
        validate: (value) => value.trim().length > 0 || 'Name is required',
      },
      {
        type: 'password',
        name: 'apiKey',
        message: 'API key (leave empty to keep current):',
      },
      {
        type: 'text',
        name: 'publicKey',
        message: 'Public key for webhook signatures (base64):',
        initial: selected['public_key'],
        validate: (value) => value.trim().length > 0 || 'Public key is required',
      },
      {
        type: 'text',
        name: 'countries',
        message: 'Countries the numbers may text (comma-separated codes, empty for every country):',
        initial: (selected['destination_countries'] ?? []).join(', '),
      },
    ]);

    if (telnyxEditResponse['countries'] === undefined) {
      return;
    }

    const destinationCountries: Cli_Menu_Interactive_ModifyPhoneProviderFlow_DestinationCountries = splitList(telnyxEditResponse['countries']);
    const updatedTelnyx: Cli_Menu_Interactive_ModifyPhoneProviderFlow_UpdatedTelnyx = updatePhoneProvider(configPath, selected['name'], {
      name: String(telnyxEditResponse['name']).trim(),
      ...((typeof telnyxEditResponse['apiKey'] === 'string' && telnyxEditResponse['apiKey'].trim() !== '') ? { api_key: telnyxEditResponse['apiKey'].trim() } : {}),
      public_key: String(telnyxEditResponse['publicKey']).trim(),
      destination_countries: (destinationCountries !== undefined) ? destinationCountries.map((country) => country.toUpperCase()) : null,
    });

    Logger.info(`Phone provider "${updatedTelnyx['name']}" updated. Checking the credentials...`);

    try {
      await checkPhoneProvider(configPath, updatedTelnyx['name']);

      Logger.info(`Phone provider "${updatedTelnyx['name']}" accepted the credentials.`);
    } catch (error) {
      const telnyxErrorMessage: Cli_Menu_Interactive_ModifyPhoneProviderFlow_TelnyxErrorMessage = formatErrorMessage(error);

      Logger.warn(`The provider was saved, but the check failed: ${telnyxErrorMessage}`);
    }

    return;
  }

  const plivoEditResponse: Cli_Menu_Interactive_ModifyPhoneProviderFlow_PlivoEditResponse = await prompts([
    {
      type: 'text',
      name: 'name',
      message: 'Short name:',
      initial: selected['name'],
      validate: (value) => value.trim().length > 0 || 'Name is required',
    },
    {
      type: 'text',
      name: 'authId',
      message: 'Auth ID:',
      initial: selected['auth_id'],
      validate: (value) => value.trim().length > 0 || 'Auth ID is required',
    },
    {
      type: 'password',
      name: 'authToken',
      message: 'Auth token (leave empty to keep current):',
    },
  ]);

  if (plivoEditResponse['authToken'] === undefined) {
    return;
  }

  const updatedPlivo: Cli_Menu_Interactive_ModifyPhoneProviderFlow_UpdatedPlivo = updatePhoneProvider(configPath, selected['name'], {
    name: String(plivoEditResponse['name']).trim(),
    auth_id: String(plivoEditResponse['authId']).trim(),
    ...((typeof plivoEditResponse['authToken'] === 'string' && plivoEditResponse['authToken'].trim() !== '') ? { auth_token: plivoEditResponse['authToken'].trim() } : {}),
  });

  Logger.info(`Phone provider "${updatedPlivo['name']}" updated. Checking the credentials...`);

  try {
    await checkPhoneProvider(configPath, updatedPlivo['name']);

    Logger.info(`Phone provider "${updatedPlivo['name']}" accepted the credentials.`);
  } catch (error) {
    const plivoErrorMessage: Cli_Menu_Interactive_ModifyPhoneProviderFlow_PlivoErrorMessage = formatErrorMessage(error);

    Logger.warn(`The provider was saved, but the check failed: ${plivoErrorMessage}`);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Destination Menu.
 *
 * Presents the destination sub-menu for adding, listing, and removing the
 * real inboxes, and optional real phones, that aliases forward to.
 *
 * @param {Cli_Menu_Interactive_DestinationMenu_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_DestinationMenu_Returns}
 *
 * @since 1.2.0
 */
async function destinationMenu(configPath: Cli_Menu_Interactive_DestinationMenu_ConfigPath): Cli_Menu_Interactive_DestinationMenu_Returns {
  let inMenu: Cli_Menu_Interactive_DestinationMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_DestinationMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Destinations'),
      choices: [
        {
          title: 'Add',
          value: 'add',
        },
        {
          title: 'List',
          value: 'list',
        },
        {
          title: 'Modify',
          value: 'modify',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
        {
          title: 'Back',
          value: 'back',
        },
      ],
    });
    const action: Cli_Menu_Interactive_DestinationMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    try {
      const destinations: Cli_Menu_Interactive_DestinationMenu_Destinations = listDestinations(configPath);

      if (action === 'list') {
        if (destinations.length === 0) {
          Logger.info('No destinations yet.');
        }

        for (const destination of destinations) {
          const phoneSuffix: Cli_Menu_Interactive_DestinationMenu_PhoneSuffix = (destination['phone'] !== undefined) ? `  ${destination['phone']}` : '';

          process.stdout.write(`  ${chalk.cyan(destination['name'])}  ${destination['email']}${phoneSuffix}\n`);
        }
      } else if (action === 'add') {
        const addResponse: Cli_Menu_Interactive_DestinationMenu_AddResponse = await prompts([
          {
            type: 'text',
            name: 'name',
            message: 'Short name (e.g. personal):',
            validate: (value) => value.trim().length > 0 || 'Name is required',
          },
          {
            type: 'text',
            name: 'email',
            message: 'Real inbox address:',
            validate: (value) => value.trim().length > 0 || 'Email is required',
          },
          {
            type: 'text',
            name: 'phone',
            message: 'Real phone number for phone aliases (optional, e.g. +15550100199):',
          },
        ]);

        if (
          addResponse['name'] !== undefined
          && addResponse['email'] !== undefined
          && addResponse['phone'] !== undefined
        ) {
          const addedName: Cli_Menu_Interactive_DestinationMenu_AddedName = addResponse['name'].trim();
          const addedEmail: Cli_Menu_Interactive_DestinationMenu_AddedEmail = addResponse['email'].trim().toLowerCase();

          addDestination(configPath, {
            name: addedName,
            email: addedEmail,
            ...((addResponse['phone'].trim() !== '') ? { phone: addResponse['phone'].trim() } : {}),
          });

          Logger.info(`Destination "${addedName}" (${addedEmail}) added. Cloudflare will email it a verification link on the next deploy.`);
        }
      } else if (action === 'modify') {
        await modifyDestinationFlow(configPath);
      } else if (action === 'remove' && destinations.length > 0) {
        const removeResponse: Cli_Menu_Interactive_DestinationMenu_RemoveResponse = await prompts({
          type: 'select',
          name: 'name',
          message: 'Destination to remove:',
          choices: destinations.map((destination) => ({
            title: (destination['phone'] !== undefined) ? `${destination['name']} (${destination['email']}, ${destination['phone']})` : `${destination['name']} (${destination['email']})`,
            value: destination['name'],
          })),
        });

        if (removeResponse['name'] !== undefined) {
          const removedDestination: Cli_Menu_Interactive_DestinationMenu_RemovedDestination = destinations.find((destination) => destination['name'] === removeResponse['name']);
          const removedEmailSuffix: Cli_Menu_Interactive_DestinationMenu_RemovedEmailSuffix = (removedDestination !== undefined) ? ` (${removedDestination['email']})` : '';

          removeDestination(configPath, removeResponse['name']);

          Logger.info(`Destination "${removeResponse['name']}"${removedEmailSuffix} removed. Deploy to apply.`);
        }
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_DestinationMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Modify Destination Flow.
 *
 * Lets the user pick a destination and edit its name, email, or phone number,
 * cascading any name change to referencing email and phone aliases.
 *
 * @param {Cli_Menu_Interactive_ModifyDestinationFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_ModifyDestinationFlow_Returns}
 *
 * @since 1.3.0
 */
async function modifyDestinationFlow(configPath: Cli_Menu_Interactive_ModifyDestinationFlow_ConfigPath): Cli_Menu_Interactive_ModifyDestinationFlow_Returns {
  const destinations: Cli_Menu_Interactive_ModifyDestinationFlow_Destinations = listDestinations(configPath);

  if (destinations.length === 0) {
    Logger.info('No destinations yet.');

    return;
  }

  const pickResponse: Cli_Menu_Interactive_ModifyDestinationFlow_PickResponse = await prompts({
    type: 'select',
    name: 'name',
    message: 'Destination to modify:',
    choices: destinations.map((destination) => ({
      title: (destination['phone'] !== undefined) ? `${destination['name']} (${destination['email']}, ${destination['phone']})` : `${destination['name']} (${destination['email']})`,
      value: destination['name'],
    })),
  });

  if (pickResponse['name'] === undefined) {
    return;
  }

  const selected: Cli_Menu_Interactive_ModifyDestinationFlow_Selected = destinations.find((destination) => destination['name'] === pickResponse['name']);

  if (selected === undefined) {
    return;
  }

  const editResponse: Cli_Menu_Interactive_ModifyDestinationFlow_EditResponse = await prompts([
    {
      type: 'text',
      name: 'name',
      message: 'Short name:',
      initial: selected['name'],
      validate: (value) => value.trim().length > 0 || 'Name is required',
    },
    {
      type: 'text',
      name: 'email',
      message: 'Real inbox address:',
      initial: selected['email'],
      validate: (value) => value.trim().length > 0 || 'Email is required',
    },
    {
      type: 'text',
      name: 'phone',
      message: 'Real phone number for phone aliases (leave empty to clear):',
      initial: selected['phone'] ?? '',
    },
  ]);

  if (
    editResponse['name'] === undefined
    || editResponse['email'] === undefined
    || editResponse['phone'] === undefined
  ) {
    return;
  }

  const updated: Cli_Menu_Interactive_ModifyDestinationFlow_Updated = updateDestination(configPath, selected['name'], {
    name: editResponse['name'].trim(),
    email: editResponse['email'],
    phone: (editResponse['phone'].trim() === '') ? null : editResponse['phone'].trim(),
  });

  Logger.info(`Destination "${updated['name']}" (${updated['email']}) updated. Deploy to apply.`);

  return;
}

/**
 * CLI - Menu - Interactive - Notifier Menu.
 *
 * Presents the notifier sub-menu for listing and removing all services and
 * adding the original ntfy integrations. Other services use direct commands.
 *
 * @param {Cli_Menu_Interactive_NotifierMenu_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_NotifierMenu_Returns}
 *
 * @since 1.0.0
 */
async function notifierMenu(configPath: Cli_Menu_Interactive_NotifierMenu_ConfigPath): Cli_Menu_Interactive_NotifierMenu_Returns {
  let inMenu: Cli_Menu_Interactive_NotifierMenu_InMenu = true;

  while (inMenu === true) {
    const response: Cli_Menu_Interactive_NotifierMenu_Response = await prompts({
      type: 'select',
      name: 'action',
      message: chalk.cyan('Manage Notifiers'),
      choices: [
        {
          title: 'Add ntfy topic',
          value: 'ntfy',
        },
        {
          title: 'Add Reverse Proxy for ntfy context',
          value: 'ntfy-reverse-proxy',
        },
        {
          title: 'List',
          value: 'list',
        },
        {
          title: 'Modify',
          value: 'modify',
        },
        {
          title: 'Remove',
          value: 'remove',
        },
        {
          title: 'Back',
          value: 'back',
        },
      ],
    });
    const action: Cli_Menu_Interactive_NotifierMenu_Action = response['action'];

    if (action === undefined || action === 'back') {
      inMenu = false;

      break;
    }

    try {
      const notifiers: Cli_Menu_Interactive_NotifierMenu_Notifiers = listNotifiers(configPath);

      if (action === 'list') {
        if (notifiers.length === 0) {
          Logger.info('No notifiers yet.');
        }

        for (const notifier of notifiers) {
          process.stdout.write(`  ${chalk.cyan(notifier['name'])}  ${notifier['type']}\n`);
        }
      } else if (action === 'ntfy') {
        const ntfyResponse: Cli_Menu_Interactive_NotifierMenu_NtfyResponse = await prompts([
          {
            type: 'text',
            name: 'name',
            message: 'Name:',
          },
          {
            type: 'text',
            name: 'server',
            message: 'ntfy server URL (https://...):',
          },
          {
            type: 'text',
            name: 'topic',
            message: 'Topic:',
          },
          {
            type: 'password',
            name: 'token',
            message: 'Access token (tk_...):',
          },
        ]);

        if (ntfyResponse['token'] !== undefined) {
          addNotifier(configPath, {
            type: 'ntfy',
            name: ntfyResponse['name'].trim(),
            server: ntfyResponse['server'].trim(),
            topic: ntfyResponse['topic'].trim(),
            token: ntfyResponse['token'].trim(),
          });

          Logger.info(`Notifier "${ntfyResponse['name'].trim()}" added. Deploy to apply.`);
        }
      } else if (action === 'ntfy-reverse-proxy') {
        const proxyResponse: Cli_Menu_Interactive_NotifierMenu_ProxyResponse = await prompts([
          {
            type: 'text',
            name: 'name',
            message: 'Name:',
          },
          {
            type: 'text',
            name: 'url',
            message: 'Context URL (https://...):',
          },
          {
            type: 'password',
            name: 'token',
            message: 'Context token (leave empty if none):',
          },
        ]);

        if (proxyResponse['token'] !== undefined) {
          addNotifier(configPath, {
            type: 'ntfy-reverse-proxy',
            name: proxyResponse['name'].trim(),
            url: proxyResponse['url'].trim(),
            ...((proxyResponse['token'].trim() !== '') ? { token: proxyResponse['token'].trim() } : {}),
          });

          Logger.info(`Notifier "${proxyResponse['name'].trim()}" added. Deploy to apply.`);
        }
      } else if (action === 'modify') {
        await modifyNotifierFlow(configPath);
      } else if (action === 'remove' && notifiers.length > 0) {
        const removeResponse: Cli_Menu_Interactive_NotifierMenu_RemoveResponse = await prompts({
          type: 'select',
          name: 'name',
          message: 'Notifier to remove:',
          choices: notifiers.map((notifier) => ({
            title: `${notifier['name']} (${notifier['type']})`,
            value: notifier['name'],
          })),
        });

        if (removeResponse['name'] !== undefined) {
          removeNotifier(configPath, removeResponse['name']);

          Logger.info(`Notifier "${removeResponse['name']}" removed. Deploy to apply.`);
        }
      }
    } catch (error) {
      const errorMessage: Cli_Menu_Interactive_NotifierMenu_ErrorMessage = formatErrorMessage(error);

      Logger.error(`Error: ${errorMessage}`);
    }
  }

  return;
}

/**
 * CLI - Menu - Interactive - Modify Notifier Flow.
 *
 * Lets the user pick a notifier and edit its name and adapter-specific fields
 * for its configured service type.
 *
 * @param {Cli_Menu_Interactive_ModifyNotifierFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_ModifyNotifierFlow_Returns}
 *
 * @since 1.3.0
 */
async function modifyNotifierFlow(configPath: Cli_Menu_Interactive_ModifyNotifierFlow_ConfigPath): Cli_Menu_Interactive_ModifyNotifierFlow_Returns {
  const notifiers: Cli_Menu_Interactive_ModifyNotifierFlow_Notifiers = listNotifiers(configPath);

  if (notifiers.length === 0) {
    Logger.info('No notifiers yet.');

    return;
  }

  const pickResponse: Cli_Menu_Interactive_ModifyNotifierFlow_PickResponse = await prompts({
    type: 'select',
    name: 'name',
    message: 'Notifier to modify:',
    choices: notifiers.map((notifier) => ({
      title: `${notifier['name']} (${notifier['type']})`,
      value: notifier['name'],
    })),
  });

  if (pickResponse['name'] === undefined) {
    return;
  }

  const selected: Cli_Menu_Interactive_ModifyNotifierFlow_Selected = notifiers.find((notifier) => notifier['name'] === pickResponse['name']);

  if (selected === undefined) {
    return;
  }

  const promptQuestions: Cli_Menu_Interactive_ModifyNotifierFlow_PromptQuestions = [{
    type: 'text',
    name: 'name',
    message: 'Name:',
    initial: selected['name'],
    validate: (value) => value.trim().length > 0 || 'Name is required',
  }];

  switch (selected['type']) {
    case 'apprise': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'url',
          message: 'Apprise endpoint URL (https://...):',
          initial: selected['url'],
          validate: (value) => value.trim().length > 0 || 'URL is required',
        },
        {
          type: 'password',
          name: 'urls',
          message: 'Apprise notification URLs (leave empty to keep current, or type "none" to clear):',
        },
      );
      break;
    }

    case 'discord': {
      promptQuestions.push({
        type: 'password',
        name: 'webhook_url',
        message: 'Discord webhook URL (leave empty to keep current):',
      });
      break;
    }

    case 'email': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'from',
          message: 'Sender email address:',
          initial: selected['from'],
          validate: (value) => value.trim().length > 0 || 'Sender email is required',
        },
        {
          type: 'text',
          name: 'to',
          message: 'Recipient email address:',
          initial: selected['to'],
          validate: (value) => value.trim().length > 0 || 'Recipient email is required',
        },
      );
      break;
    }

    case 'gotify': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'url',
          message: 'Gotify server URL (https://...):',
          initial: selected['url'],
          validate: (value) => value.trim().length > 0 || 'URL is required',
        },
        {
          type: 'password',
          name: 'token',
          message: 'Gotify token (leave empty to keep current):',
        },
      );
      break;
    }

    case 'matrix': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'homeserver_url',
          message: 'Matrix homeserver URL (https://...):',
          initial: selected['homeserver_url'],
          validate: (value) => value.trim().length > 0 || 'Homeserver URL is required',
        },
        {
          type: 'text',
          name: 'room_id',
          message: 'Matrix room ID (!room:server):',
          initial: selected['room_id'],
          validate: (value) => value.trim().length > 0 || 'Room ID is required',
        },
        {
          type: 'password',
          name: 'access_token',
          message: 'Matrix access token (leave empty to keep current):',
        },
      );
      break;
    }

    case 'ntfy': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'server',
          message: 'ntfy server URL (https://...):',
          initial: selected['server'],
          validate: (value) => value.trim().length > 0 || 'Server URL is required',
        },
        {
          type: 'text',
          name: 'topic',
          message: 'Topic:',
          initial: selected['topic'],
          validate: (value) => value.trim().length > 0 || 'Topic is required',
        },
        {
          type: 'password',
          name: 'token',
          message: 'Access token (leave empty to keep current):',
        },
      );
      break;
    }

    case 'ntfy-reverse-proxy': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'url',
          message: 'Context URL (https://...):',
          initial: selected['url'],
          validate: (value) => value.trim().length > 0 || 'URL is required',
        },
        {
          type: 'password',
          name: 'token',
          message: 'Context token (leave empty to keep current, or type "none" to clear):',
        },
      );
      break;
    }

    case 'pushover': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'user_key',
          message: 'Pushover user or group key:',
          initial: selected['user_key'],
          validate: (value) => value.trim().length > 0 || 'User key is required',
        },
        {
          type: 'password',
          name: 'app_token',
          message: 'Pushover application token (leave empty to keep current):',
        },
      );
      break;
    }

    case 'slack': {
      promptQuestions.push({
        type: 'password',
        name: 'webhook_url',
        message: 'Slack webhook URL (leave empty to keep current):',
      });
      break;
    }

    case 'telegram': {
      promptQuestions.push(
        {
          type: 'password',
          name: 'bot_token',
          message: 'Telegram bot token (leave empty to keep current):',
        },
        {
          type: 'text',
          name: 'chat_id',
          message: 'Telegram chat ID:',
          initial: selected['chat_id'],
          validate: (value) => value.trim().length > 0 || 'Chat ID is required',
        },
      );
      break;
    }

    case 'webhook': {
      promptQuestions.push(
        {
          type: 'text',
          name: 'url',
          message: 'Webhook URL (https://...):',
          initial: selected['url'],
          validate: (value) => value.trim().length > 0 || 'URL is required',
        },
        {
          type: 'password',
          name: 'token',
          message: 'Bearer token (leave empty to keep current, or type "none" to clear):',
        },
      );
      break;
    }

    default: {
      break;
    }
  }

  const editResponse: Cli_Menu_Interactive_ModifyNotifierFlow_EditResponse = await prompts(promptQuestions);

  if (Object.keys(editResponse).length < promptQuestions.length) {
    return;
  }

  const updates: Cli_Menu_Interactive_ModifyNotifierFlow_Updates = {
    name: String(editResponse['name']).trim(),
  };

  if (typeof editResponse['url'] === 'string') {
    Reflect.set(updates, 'url', editResponse['url'].trim());
  }

  if (typeof editResponse['urls'] === 'string' && editResponse['urls'].trim() !== '') {
    if (editResponse['urls'].trim().toLowerCase() === 'none') {
      Reflect.set(updates, 'urls', null);
    } else {
      Reflect.set(updates, 'urls', editResponse['urls'].trim());
    }
  }

  if (typeof editResponse['webhook_url'] === 'string' && editResponse['webhook_url'].trim() !== '') {
    Reflect.set(updates, 'webhook_url', editResponse['webhook_url'].trim());
  }

  if (typeof editResponse['from'] === 'string') {
    Reflect.set(updates, 'from', editResponse['from'].trim());
  }

  if (typeof editResponse['to'] === 'string') {
    Reflect.set(updates, 'to', editResponse['to'].trim());
  }

  if (typeof editResponse['homeserver_url'] === 'string') {
    Reflect.set(updates, 'homeserver_url', editResponse['homeserver_url'].trim());
  }

  if (typeof editResponse['room_id'] === 'string') {
    Reflect.set(updates, 'room_id', editResponse['room_id'].trim());
  }

  if (typeof editResponse['access_token'] === 'string' && editResponse['access_token'].trim() !== '') {
    Reflect.set(updates, 'access_token', editResponse['access_token'].trim());
  }

  if (typeof editResponse['server'] === 'string') {
    Reflect.set(updates, 'server', editResponse['server'].trim());
  }

  if (typeof editResponse['topic'] === 'string') {
    Reflect.set(updates, 'topic', editResponse['topic'].trim());
  }

  if (typeof editResponse['user_key'] === 'string') {
    Reflect.set(updates, 'user_key', editResponse['user_key'].trim());
  }

  if (typeof editResponse['app_token'] === 'string' && editResponse['app_token'].trim() !== '') {
    Reflect.set(updates, 'app_token', editResponse['app_token'].trim());
  }

  if (typeof editResponse['bot_token'] === 'string' && editResponse['bot_token'].trim() !== '') {
    Reflect.set(updates, 'bot_token', editResponse['bot_token'].trim());
  }

  if (typeof editResponse['chat_id'] === 'string') {
    Reflect.set(updates, 'chat_id', editResponse['chat_id'].trim());
  }

  if (typeof editResponse['token'] === 'string' && editResponse['token'].trim() !== '') {
    if (
      (
        selected['type'] === 'ntfy-reverse-proxy'
        || selected['type'] === 'webhook'
      )
      && editResponse['token'].trim().toLowerCase() === 'none'
    ) {
      Reflect.set(updates, 'token', null);
    } else {
      Reflect.set(updates, 'token', editResponse['token'].trim());
    }
  }

  const updated: Cli_Menu_Interactive_ModifyNotifierFlow_Updated = updateNotifier(configPath, selected['name'], updates);

  Logger.info(`Notifier "${updated['name']}" updated. Deploy to apply.`);

  return;
}

/**
 * CLI - Menu - Interactive - Settings Flow.
 *
 * Prompts for each global setting with the current value as the
 * default and saves the result to the configuration file.
 *
 * @param {Cli_Menu_Interactive_SettingsFlow_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_SettingsFlow_Returns}
 *
 * @since 1.2.0
 */
async function settingsFlow(configPath: Cli_Menu_Interactive_SettingsFlow_ConfigPath): Cli_Menu_Interactive_SettingsFlow_Returns {
  const currentSettings: Cli_Menu_Interactive_SettingsFlow_CurrentSettings = getSettings(configPath);
  const response: Cli_Menu_Interactive_SettingsFlow_Response = await prompts([
    {
      type: 'text',
      name: 'worker_name',
      message: 'Worker name:',
      initial: currentSettings['worker_name'],
    },
    {
      type: 'text',
      name: 'base_domain',
      message: 'Email domain (the part after @; leave empty if you don\'t have one, email aliases stay off):',
      initial: currentSettings['base_domain'] ?? '',
    },
    {
      type: 'confirm',
      name: 'subaddressing',
      message: 'Treat "alias+tag@" as "alias@"?',
      initial: currentSettings['subaddressing'],
    },
    {
      type: 'confirm',
      name: 'add_alias_headers',
      message: 'Add X-Mailmask-Alias headers to forwarded mail?',
      initial: currentSettings['add_alias_headers'],
    },
    {
      type: 'confirm',
      name: 'send_from_aliases',
      message: 'Send and reply from aliases?',
      initial: currentSettings['send_from_aliases'] ?? false,
    },
  ]);

  // Prompts stops early on cancel, leaving the last answer unset.
  if (response['send_from_aliases'] === undefined) {
    return;
  }

  try {
    updateSettings(configPath, {
      worker_name: response['worker_name'].trim(),
      base_domain: response['base_domain'].trim().toLowerCase(),
      subaddressing: response['subaddressing'],
      add_alias_headers: response['add_alias_headers'],
      send_from_aliases: response['send_from_aliases'],
    });

    Logger.info('Settings updated. Deploy to apply.');
  } catch (error) {
    const errorMessage: Cli_Menu_Interactive_SettingsFlow_ErrorMessage = formatErrorMessage(error);

    Logger.error(`Error: ${errorMessage}`);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Print Aliases.
 *
 * Prints every alias with its full address, destination,
 * label, and current status.
 *
 * @param {Cli_Menu_Interactive_PrintAliases_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_PrintAliases_Returns}
 *
 * @since 0.0.1
 */
function printAliases(configPath: Cli_Menu_Interactive_PrintAliases_ConfigPath): Cli_Menu_Interactive_PrintAliases_Returns {
  const aliases: Cli_Menu_Interactive_PrintAliases_Aliases = listAliases(configPath);
  const settings: Cli_Menu_Interactive_PrintAliases_Settings = getSettings(configPath);
  const now: Cli_Menu_Interactive_PrintAliases_Now = Date.now();

  if (aliases.length === 0) {
    Logger.info('No aliases yet.');

    return;
  }

  for (const alias of aliases) {
    const status: Cli_Menu_Interactive_PrintAliases_Status = describeAliasStatus(alias, now);
    const labelSuffix: Cli_Menu_Interactive_PrintAliases_LabelSuffix = (alias['label'] !== undefined) ? chalk.dim(`  ${alias['label']}`) : '';

    process.stdout.write(`  ${chalk.cyan(formatAliasAddress(alias['address'], getBaseDomain(settings)))} -> ${alias['destination']} [${status}]${labelSuffix}\n`);
  }

  if (getBaseDomain(settings) === undefined) {
    Logger.warn(NO_CUSTOM_DOMAIN_ALIAS_NOTICE);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Print Phone Aliases.
 *
 * Prints every phone alias with its number, destination, label, and current
 * status.
 *
 * @param {Cli_Menu_Interactive_PrintPhoneAliases_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Menu_Interactive_PrintPhoneAliases_Returns}
 *
 * @since 1.2.0
 */
function printPhoneAliases(configPath: Cli_Menu_Interactive_PrintPhoneAliases_ConfigPath): Cli_Menu_Interactive_PrintPhoneAliases_Returns {
  const phoneAliases: Cli_Menu_Interactive_PrintPhoneAliases_PhoneAliases = listPhoneAliases(configPath);
  const now: Cli_Menu_Interactive_PrintPhoneAliases_Now = Date.now();

  if (phoneAliases.length === 0) {
    Logger.info('No phone aliases yet.');

    return;
  }

  for (const phoneAlias of phoneAliases) {
    const status: Cli_Menu_Interactive_PrintPhoneAliases_Status = describePhoneAliasStatus(phoneAlias, now);
    const labelSuffix: Cli_Menu_Interactive_PrintPhoneAliases_LabelSuffix = (phoneAlias['label'] !== undefined) ? chalk.dim(`  ${phoneAlias['label']}`) : '';

    process.stdout.write(`  ${chalk.cyan(phoneAlias['number'])} -> ${phoneAlias['destination']} [${status}]${labelSuffix}\n`);
  }

  return;
}

/**
 * CLI - Menu - Interactive - Split List.
 *
 * Splits a comma-separated prompt answer into trimmed entries,
 * returning undefined when nothing was entered.
 *
 * @param {Cli_Menu_Interactive_SplitList_Value} value - Value.
 *
 * @returns {Cli_Menu_Interactive_SplitList_Returns}
 *
 * @since 0.0.1
 */
function splitList(value: Cli_Menu_Interactive_SplitList_Value): Cli_Menu_Interactive_SplitList_Returns {
  if (typeof value !== 'string' || value.trim() === '') {
    return undefined;
  }

  return value.split(',').map((entry) => entry.trim()).filter((entry) => entry !== '');
}

export {
  aliasMenu,
  destinationMenu,
  interactiveMenu,
  notifierMenu,
  phoneAliasMenu,
  phoneProviderMenu,
  settingsFlow,
};
