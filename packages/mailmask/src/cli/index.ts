#!/usr/bin/env node
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Logger } from '@cbnventures/nova/toolkit';
import { Command, Option } from 'commander';

import { getPackageVersion } from '../lib/package-runtime.js';
import { normalizePhoneNumber } from '../lib/phone.js';
import {
  addAlias,
  describeAliasStatus,
  listAliases,
  removeAlias,
  setAliasEnabled,
  setAliasExpiry,
  updateAlias,
} from './commands/alias.js';
import {
  discoverConfigDirs,
  getDeployHint,
  resolveActiveConfigPath,
} from './commands/config-io.js';
import { deploy, resolveWorkerUrl } from './commands/deploy.js';
import {
  addDestination,
  listDestinations,
  removeDestination,
  setDestinationPhone,
  updateDestination,
} from './commands/destination.js';
import { generateWranglerToml, getWranglerTomlPath } from './commands/generate.js';
import {
  addNotifier,
  listNotifiers,
  removeNotifier,
  testNotifier,
  updateNotifier,
} from './commands/notifier.js';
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
} from './commands/phone-alias.js';
import {
  addPhoneProvider,
  checkPhoneProvider,
  connectPhoneProviders,
  listPhoneProviders,
  removePhoneProvider,
  updatePhoneProvider,
} from './commands/phone-provider.js';
import { getBaseDomain, getSettings, updateSettings } from './commands/settings.js';
import { validateConfig } from './commands/validate.js';
import {
  attachConfigOptions,
  registerWorkerCommand,
  resolveCommandConfig,
} from './commands/worker.js';
import { formatAliasAddress, formatAliasIdentifier, NO_CUSTOM_DOMAIN_ALIAS_NOTICE } from './menu/formatters.js';
import { interactiveMenu } from './menu/interactive.js';

import type {
  Cli_Index_CreateProgram_AddedDestinationEmail,
  Cli_Index_CreateProgram_AddedDestinationName,
  Cli_Index_CreateProgram_Alias,
  Cli_Index_CreateProgram_AliasCommand,
  Cli_Index_CreateProgram_AliasLabelSuffix,
  Cli_Index_CreateProgram_AliasStyleOption,
  Cli_Index_CreateProgram_AliasUpdates,
  Cli_Index_CreateProgram_AvailableNumbers,
  Cli_Index_CreateProgram_ConfigPath,
  Cli_Index_CreateProgram_ConnectedProviders,
  Cli_Index_CreateProgram_DestinationCommand,
  Cli_Index_CreateProgram_DestinationCountries,
  Cli_Index_CreateProgram_DestinationPhoneEmail,
  Cli_Index_CreateProgram_DestinationPhoneEmailSuffix,
  Cli_Index_CreateProgram_DestinationUpdates,
  Cli_Index_CreateProgram_ExpiresAt,
  Cli_Index_CreateProgram_ListSettings,
  Cli_Index_CreateProgram_Message,
  Cli_Index_CreateProgram_NotifierCommand,
  Cli_Index_CreateProgram_NotifierUpdates,
  Cli_Index_CreateProgram_Now,
  Cli_Index_CreateProgram_PhoneAliasUpdates,
  Cli_Index_CreateProgram_PhoneCommand,
  Cli_Index_CreateProgram_PhoneExpiresAt,
  Cli_Index_CreateProgram_PhoneLabelSuffix,
  Cli_Index_CreateProgram_PhoneNow,
  Cli_Index_CreateProgram_PhoneProviderCommand,
  Cli_Index_CreateProgram_PhoneProviderUpdates,
  Cli_Index_CreateProgram_PhoneResult,
  Cli_Index_CreateProgram_Program,
  Cli_Index_CreateProgram_ReleasedPhoneAliasLabel,
  Cli_Index_CreateProgram_RemovedAliasLabel,
  Cli_Index_CreateProgram_RemovedDestinationEmail,
  Cli_Index_CreateProgram_RemovedDestinationEmailSuffix,
  Cli_Index_CreateProgram_RemovedPhoneAliasLabel,
  Cli_Index_CreateProgram_Result,
  Cli_Index_CreateProgram_Returns,
  Cli_Index_CreateProgram_Settings,
  Cli_Index_CreateProgram_SettingsCommand,
  Cli_Index_CreateProgram_SettingsUpdates,
  Cli_Index_CreateProgram_ShownSettings,
  Cli_Index_CreateProgram_UpdatedAlias,
  Cli_Index_CreateProgram_UpdatedDestination,
  Cli_Index_CreateProgram_UpdatedNotifier,
  Cli_Index_CreateProgram_UpdatedPhoneAlias,
  Cli_Index_CreateProgram_UpdatedPhoneProvider,
  Cli_Index_FindAliasLabel_Address,
  Cli_Index_FindAliasLabel_Alias,
  Cli_Index_FindAliasLabel_ConfigPath,
  Cli_Index_FindAliasLabel_Returns,
  Cli_Index_FindDestinationEmail_ConfigPath,
  Cli_Index_FindDestinationEmail_Destination,
  Cli_Index_FindDestinationEmail_Name,
  Cli_Index_FindDestinationEmail_Returns,
  Cli_Index_FindPhoneAliasLabel_ConfigPath,
  Cli_Index_FindPhoneAliasLabel_Number,
  Cli_Index_FindPhoneAliasLabel_PhoneAlias,
  Cli_Index_FindPhoneAliasLabel_Returns,
  Cli_Index_IsDirectExecution_EntryRealPath,
  Cli_Index_IsDirectExecution_ModuleRealPath,
  Cli_Index_IsDirectExecution_Returns,
  Cli_Index_Main_Argv,
  Cli_Index_Main_ConfigDirs,
  Cli_Index_Main_Program,
  Cli_Index_Main_Returns,
  Cli_Index_ParseBooleanOption_FlagName,
  Cli_Index_ParseBooleanOption_Normalized,
  Cli_Index_ParseBooleanOption_Returns,
  Cli_Index_ParseBooleanOption_Value,
  Cli_Index_SplitSenders_Returns,
  Cli_Index_SplitSenders_Value,
} from '../types/cli/index.d.ts';

/**
 * CLI - Find Alias Label.
 *
 * Looks up the optional label of an email alias so CLI confirmations can
 * identify the alias by name alongside its address.
 *
 * @param {Cli_Index_FindAliasLabel_ConfigPath} configPath - Config path.
 * @param {Cli_Index_FindAliasLabel_Address}    address    - Address.
 *
 * @returns {Cli_Index_FindAliasLabel_Returns}
 *
 * @since 1.3.0
 */
function findAliasLabel(configPath: Cli_Index_FindAliasLabel_ConfigPath, address: Cli_Index_FindAliasLabel_Address): Cli_Index_FindAliasLabel_Returns {
  const alias: Cli_Index_FindAliasLabel_Alias = listAliases(configPath).find((configAlias) => configAlias['address'] === address);

  return (alias !== undefined) ? alias['label'] : undefined;
}

/**
 * CLI - Find Phone Alias Label.
 *
 * Looks up the optional label of a phone alias so CLI confirmations can
 * identify the alias by name alongside its number.
 *
 * @param {Cli_Index_FindPhoneAliasLabel_ConfigPath} configPath - Config path.
 * @param {Cli_Index_FindPhoneAliasLabel_Number}     number     - Number.
 *
 * @returns {Cli_Index_FindPhoneAliasLabel_Returns}
 *
 * @since 1.3.0
 */
function findPhoneAliasLabel(configPath: Cli_Index_FindPhoneAliasLabel_ConfigPath, number: Cli_Index_FindPhoneAliasLabel_Number): Cli_Index_FindPhoneAliasLabel_Returns {
  const phoneAlias: Cli_Index_FindPhoneAliasLabel_PhoneAlias = listPhoneAliases(configPath).find((configPhoneAlias) => configPhoneAlias['number'] === normalizePhoneNumber(number));

  return (phoneAlias !== undefined) ? phoneAlias['label'] : undefined;
}

/**
 * CLI - Find Destination Email.
 *
 * Looks up the email address of a destination by name so CLI confirmations
 * can show both the destination name and real inbox address.
 *
 * @param {Cli_Index_FindDestinationEmail_ConfigPath} configPath - Config path.
 * @param {Cli_Index_FindDestinationEmail_Name}       name       - Name.
 *
 * @returns {Cli_Index_FindDestinationEmail_Returns}
 *
 * @since 1.3.0
 */
function findDestinationEmail(configPath: Cli_Index_FindDestinationEmail_ConfigPath, name: Cli_Index_FindDestinationEmail_Name): Cli_Index_FindDestinationEmail_Returns {
  const destination: Cli_Index_FindDestinationEmail_Destination = listDestinations(configPath).find((configDestination) => configDestination['name'] === name);

  return (destination !== undefined) ? destination['email'] : undefined;
}

/**
 * CLI - Parse Boolean Option.
 *
 * Parses a CLI boolean option accepting true, false, on, or off so settings
 * flags can explicitly enable or disable toggles without ambiguity.
 *
 * @param {Cli_Index_ParseBooleanOption_Value}    value    - Value.
 * @param {Cli_Index_ParseBooleanOption_FlagName} flagName - Flag name.
 *
 * @returns {Cli_Index_ParseBooleanOption_Returns}
 *
 * @since 1.3.0
 */
function parseBooleanOption(value: Cli_Index_ParseBooleanOption_Value, flagName: Cli_Index_ParseBooleanOption_FlagName): Cli_Index_ParseBooleanOption_Returns {
  const normalized: Cli_Index_ParseBooleanOption_Normalized = value.trim().toLowerCase();

  if (normalized === 'true' || normalized === 'on') {
    return true;
  }

  if (normalized === 'false' || normalized === 'off') {
    return false;
  }

  throw new Error(`Invalid value "${value}" for ${flagName}. Use "on", "off", "true", or "false".`);
}

/**
 * CLI - Split Senders.
 *
 * Splits a comma-separated sender option into trimmed rules,
 * returning undefined when the option was not given.
 *
 * @param {Cli_Index_SplitSenders_Value} value - Value.
 *
 * @returns {Cli_Index_SplitSenders_Returns}
 *
 * @since 0.0.1
 */
function splitSenders(value: Cli_Index_SplitSenders_Value): Cli_Index_SplitSenders_Returns {
  if (value === undefined || value.trim() === '') {
    return undefined;
  }

  return value.split(',').map((sender) => sender.trim()).filter((sender) => sender !== '');
}

/**
 * CLI - Create Program.
 *
 * Builds the top-level Commander program for "mailmask" and "mm" with
 * multi-worker folder management and all domain subcommands.
 *
 * @returns {Cli_Index_CreateProgram_Returns}
 *
 * @since 1.3.0
 */
function createProgram(): Cli_Index_CreateProgram_Returns {
  const program: Cli_Index_CreateProgram_Program = new Command();
  let configPath: Cli_Index_CreateProgram_ConfigPath = '';

  program
    .name('mailmask')
    .alias('mm')
    .description('CLI management tool')
    .version(getPackageVersion())
    .enablePositionalOptions()
    .option('-c, --config <path>', 'Path to config.json')
    .option('-w, --worker <name>', 'Worker folder name');

  registerWorkerCommand(program);

  const aliasCommand: Cli_Index_CreateProgram_AliasCommand = new Command('alias').description('Manage aliases');
  const aliasStyleOption: Cli_Index_CreateProgram_AliasStyleOption = new Option('-s, --style <style>', 'Generated address style: words or random').choices([
    'words',
    'random',
  ]).default('words');

  attachConfigOptions(
    aliasCommand
      .command('add')
      .description('Create an alias')
      .requiredOption('-d, --destination <name>', 'Destination to forward to')
      .option('-a, --address <address>', 'Custom address (otherwise one is generated)')
      .addOption(aliasStyleOption)
      .option('-l, --label <label>', 'Where you used this alias')
      .option('-e, --expires <when>', 'Expiry: 30m, 12h, 7d, 4w, an ISO date, or never')
      .option('--allow <senders>', 'Comma-separated senders allowed to write (e.g. *@shop.com)')
      .option('--block <senders>', 'Comma-separated senders to refuse'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const alias: Cli_Index_CreateProgram_Alias = addAlias(configPath, {
      address: options['address'],
      style: options['style'],
      destination: options['destination'],
      label: options['label'],
      expires: options['expires'],
      allowedSenders: splitSenders(options['allow']),
      blockedSenders: splitSenders(options['block']),
    });
    const settings: Cli_Index_CreateProgram_Settings = getSettings(configPath);
    const aliasLabelSuffix: Cli_Index_CreateProgram_AliasLabelSuffix = (alias['label'] !== undefined) ? ` (${alias['label']})` : '';

    Logger.info(`Created ${formatAliasAddress(alias['address'], getBaseDomain(settings))}${aliasLabelSuffix}. ${getDeployHint(configPath)}`);

    if (getBaseDomain(settings) === undefined) {
      Logger.warn(NO_CUSTOM_DOMAIN_ALIAS_NOTICE);
    }

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('list')
      .description('List aliases'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const listSettings: Cli_Index_CreateProgram_ListSettings = getSettings(configPath);
    const now: Cli_Index_CreateProgram_Now = Date.now();

    for (const alias of listAliases(configPath)) {
      process.stdout.write(`${formatAliasAddress(alias['address'], getBaseDomain(listSettings))}\t${alias['destination']}\t${describeAliasStatus(alias, now)}\t${alias['label'] ?? ''}\n`);
    }

    if (listAliases(configPath).length > 0 && getBaseDomain(listSettings) === undefined) {
      Logger.warn(NO_CUSTOM_DOMAIN_ALIAS_NOTICE);
    }

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('edit <address>')
      .description('Edit an alias')
      .option('-a, --address <new-address>', 'New alias local part')
      .option('-d, --destination <name>', 'New destination to forward to')
      .option('-l, --label <label>', 'Set label (use "" to clear)')
      .option('--clear-label', 'Clear the label', false)
      .option('--enable', 'Enable the alias', false)
      .option('--disable', 'Disable the alias', false)
      .option('-e, --expires <when>', 'Expiry: 30m, 12h, 7d, 4w, an ISO date, or never')
      .option('--allow <senders>', 'Comma-separated senders allowed to write')
      .option('--clear-allow', 'Clear allowed senders', false)
      .option('--block <senders>', 'Comma-separated senders to refuse')
      .option('--clear-block', 'Clear blocked senders', false),
  ).action((address, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    if (options['enable'] === true && options['disable'] === true) {
      throw new Error('Cannot use --enable and --disable together.');
    }

    const aliasUpdates: Cli_Index_CreateProgram_AliasUpdates = {
      ...((options['address'] !== undefined) ? { address: options['address'] } : {}),
      ...((options['destination'] !== undefined) ? { destination: options['destination'] } : {}),
      ...((options['expires'] !== undefined) ? { expires: options['expires'] } : {}),
    };

    if (options['clearLabel'] === true) {
      Reflect.set(aliasUpdates, 'label', null);
    } else if (options['label'] !== undefined) {
      Reflect.set(aliasUpdates, 'label', options['label']);
    }

    if (options['enable'] === true) {
      Reflect.set(aliasUpdates, 'enabled', true);
    } else if (options['disable'] === true) {
      Reflect.set(aliasUpdates, 'enabled', false);
    }

    if (options['clearAllow'] === true) {
      Reflect.set(aliasUpdates, 'allowedSenders', null);
    } else if (options['allow'] !== undefined) {
      Reflect.set(aliasUpdates, 'allowedSenders', splitSenders(options['allow']) ?? null);
    }

    if (options['clearBlock'] === true) {
      Reflect.set(aliasUpdates, 'blockedSenders', null);
    } else if (options['block'] !== undefined) {
      Reflect.set(aliasUpdates, 'blockedSenders', splitSenders(options['block']) ?? null);
    }

    if (Object.keys(aliasUpdates).length === 0) {
      throw new Error('Provide at least one field to update (e.g. --label, --address, --destination, --expires, --allow, --block).');
    }

    const updatedAlias: Cli_Index_CreateProgram_UpdatedAlias = updateAlias(configPath, address, aliasUpdates);

    Logger.info(`Alias ${formatAliasIdentifier(updatedAlias['address'], updatedAlias['label'])} updated. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('enable <address>')
      .description('Enable an alias'),
  ).action((address, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    setAliasEnabled(configPath, address, true);

    Logger.info(`Alias ${formatAliasIdentifier(address, findAliasLabel(configPath, address))} enabled. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('disable <address>')
      .description('Disable an alias'),
  ).action((address, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    setAliasEnabled(configPath, address, false);

    Logger.info(`Alias ${formatAliasIdentifier(address, findAliasLabel(configPath, address))} disabled. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('expire <address> <when>')
      .description('Set when an alias expires (30m, 12h, 7d, 4w, an ISO date, or never)'),
  ).action((address, when, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const expiresAt: Cli_Index_CreateProgram_ExpiresAt = setAliasExpiry(configPath, address, when);

    Logger.info(`Alias ${formatAliasIdentifier(address, findAliasLabel(configPath, address))} now expires: ${expiresAt ?? 'never'}. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    aliasCommand
      .command('remove <address>')
      .description('Remove an alias'),
  ).action((address, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const removedAliasLabel: Cli_Index_CreateProgram_RemovedAliasLabel = findAliasLabel(configPath, address);

    removeAlias(configPath, address);

    Logger.info(`Alias ${formatAliasIdentifier(address, removedAliasLabel)} removed. ${getDeployHint(configPath)}`);

    return;
  });

  const destinationCommand: Cli_Index_CreateProgram_DestinationCommand = new Command('destination').description('Manage destination inboxes');

  attachConfigOptions(
    destinationCommand
      .command('add <name> <email>')
      .description('Add a destination inbox')
      .option('--phone <number>', 'Real phone number that phone aliases text (E.164, e.g. +15550100100)'),
  ).action((name, email, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const addedDestinationName: Cli_Index_CreateProgram_AddedDestinationName = String(name).trim();
    const addedDestinationEmail: Cli_Index_CreateProgram_AddedDestinationEmail = String(email).trim().toLowerCase();

    addDestination(configPath, {
      name: addedDestinationName,
      email: addedDestinationEmail,
      ...((options['phone'] !== undefined) ? { phone: options['phone'] } : {}),
    });

    Logger.info(`Destination "${addedDestinationName}" (${addedDestinationEmail}) added. Cloudflare will email it a verification link on the next deploy.`);

    return;
  });

  attachConfigOptions(
    destinationCommand
      .command('edit <name>')
      .description('Edit a destination inbox')
      .option('-n, --name <new-name>', 'New destination name (updates referencing aliases)')
      .option('-e, --email <email>', 'New real inbox email address')
      .option('-p, --phone <number>', 'New real phone number, or "none" to clear it')
      .option('--clear-phone', 'Clear the destination phone number', false),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const destinationUpdates: Cli_Index_CreateProgram_DestinationUpdates = {
      ...((options['name'] !== undefined) ? { name: options['name'] } : {}),
      ...((options['email'] !== undefined) ? { email: options['email'] } : {}),
    };

    if (options['clearPhone'] === true || options['phone'] === 'none') {
      Reflect.set(destinationUpdates, 'phone', null);
    } else if (options['phone'] !== undefined) {
      Reflect.set(destinationUpdates, 'phone', options['phone']);
    }

    if (Object.keys(destinationUpdates).length === 0) {
      throw new Error('Provide at least one field to update (--name, --email, --phone, or --clear-phone).');
    }

    const updatedDestination: Cli_Index_CreateProgram_UpdatedDestination = updateDestination(configPath, name, destinationUpdates);

    Logger.info(`Destination "${updatedDestination['name']}" (${updatedDestination['email']}) updated. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    destinationCommand
      .command('phone <name> <number>')
      .description('Set the real phone number phone aliases text, or "none" to clear it'),
  ).action((name, number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    setDestinationPhone(configPath, name, (number === 'none') ? undefined : number);

    const destinationPhoneEmail: Cli_Index_CreateProgram_DestinationPhoneEmail = findDestinationEmail(configPath, name);
    const destinationPhoneEmailSuffix: Cli_Index_CreateProgram_DestinationPhoneEmailSuffix = (destinationPhoneEmail !== undefined) ? ` (${destinationPhoneEmail})` : '';

    Logger.info(`Destination "${name}"${destinationPhoneEmailSuffix} phone updated. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    destinationCommand
      .command('list')
      .description('List destination inboxes'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());

    for (const destination of listDestinations(configPath)) {
      process.stdout.write(`${destination['name']}\t${destination['email']}\t${destination['phone'] ?? ''}\n`);
    }

    return;
  });

  attachConfigOptions(
    destinationCommand
      .command('remove <name>')
      .description('Remove a destination inbox'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const removedDestinationEmail: Cli_Index_CreateProgram_RemovedDestinationEmail = findDestinationEmail(configPath, name);
    const removedDestinationEmailSuffix: Cli_Index_CreateProgram_RemovedDestinationEmailSuffix = (removedDestinationEmail !== undefined) ? ` (${removedDestinationEmail})` : '';

    removeDestination(configPath, name);

    Logger.info(`Destination "${name}"${removedDestinationEmailSuffix} removed. ${getDeployHint(configPath)}`);

    return;
  });

  const notifierCommand: Cli_Index_CreateProgram_NotifierCommand = new Command('notifier').description('Manage notifiers for refused mail');

  attachConfigOptions(
    notifierCommand
      .command('add-apprise <name>')
      .description('Notify through an Apprise API endpoint')
      .requiredOption('--url <url>', 'Apprise endpoint URL (https://...)')
      .option('--urls <urls>', 'Optional Apprise notification URLs'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'apprise',
      name,
      url: options['url'],
      ...((options['urls'] === undefined) ? {} : { urls: options['urls'] }),
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-discord <name>')
      .description('Notify a Discord channel through an incoming webhook')
      .requiredOption('--webhook-url <url>', 'Discord webhook URL'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'discord',
      name,
      webhook_url: options['webhookUrl'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-email <name>')
      .description('Notify by email through a Cloudflare send_email binding')
      .requiredOption('--from <email>', 'Sender on a Cloudflare Email Sending domain')
      .requiredOption('--to <email>', 'Verified destination address'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'email',
      name,
      from: options['from'],
      to: options['to'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-gotify <name>')
      .description('Notify a Gotify application')
      .requiredOption('--url <url>', 'Gotify server URL (https://...)')
      .requiredOption('--token <token>', 'Gotify application token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'gotify',
      name,
      url: options['url'],
      token: options['token'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-matrix <name>')
      .description('Notify a Matrix room')
      .requiredOption('--homeserver-url <url>', 'Matrix homeserver URL (https://...)')
      .requiredOption('--room-id <id>', 'Matrix room ID (!room:server)')
      .requiredOption('--access-token <token>', 'Matrix access token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'matrix',
      name,
      homeserver_url: options['homeserverUrl'],
      room_id: options['roomId'],
      access_token: options['accessToken'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-ntfy <name>')
      .description('Notify an ntfy topic directly')
      .requiredOption('--server <url>', 'ntfy server URL (https://...)')
      .requiredOption('--topic <topic>', 'Topic to publish to')
      .requiredOption('--token <token>', 'ntfy access token (tk_...)'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'ntfy',
      name,
      server: options['server'],
      topic: options['topic'],
      token: options['token'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-reverse-proxy <name>')
      .description('Notify a Reverse Proxy for ntfy context')
      .requiredOption('--url <url>', 'Context URL (https://...)')
      .option('--token <token>', 'Context token, if the context requires one'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'ntfy-reverse-proxy',
      name,
      url: options['url'],
      ...((options['token'] !== undefined) ? { token: options['token'] } : {}),
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-pushover <name>')
      .description('Notify through Pushover')
      .requiredOption('--user-key <key>', 'Pushover user or group key')
      .requiredOption('--app-token <token>', 'Pushover application API token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'pushover',
      name,
      user_key: options['userKey'],
      app_token: options['appToken'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-slack <name>')
      .description('Notify a Slack channel through an incoming webhook')
      .requiredOption('--webhook-url <url>', 'Slack webhook URL'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'slack',
      name,
      webhook_url: options['webhookUrl'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-telegram <name>')
      .description('Notify a Telegram chat through a bot')
      .requiredOption('--bot-token <token>', 'Telegram bot token')
      .requiredOption('--chat-id <id>', 'Telegram chat ID'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'telegram',
      name,
      bot_token: options['botToken'],
      chat_id: options['chatId'],
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('add-webhook <name>')
      .description('Post the Mailmask JSON payload to a webhook')
      .requiredOption('--url <url>', 'Webhook URL (https://...)')
      .option('--token <token>', 'Optional bearer token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addNotifier(configPath, {
      type: 'webhook',
      name,
      url: options['url'],
      ...((options['token'] === undefined) ? {} : { token: options['token'] }),
    });

    Logger.info(`Notifier "${name}" added. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('edit <name>')
      .description('Edit a notifier')
      .option('-n, --name <new-name>', 'New notifier name')
      .option('--url <url>', 'Endpoint, server, or webhook URL')
      .option('--urls <urls>', 'Apprise notification URLs')
      .option('--clear-urls', 'Clear Apprise notification URLs', false)
      .option('--webhook-url <url>', 'Discord or Slack webhook URL')
      .option('--from <email>', 'Email notifier sender address')
      .option('--to <email>', 'Email notifier recipient address')
      .option('--token <token>', 'Access, context, or bearer token')
      .option('--clear-token', 'Clear optional token', false)
      .option('--homeserver-url <url>', 'Matrix homeserver URL')
      .option('--room-id <id>', 'Matrix room ID')
      .option('--access-token <token>', 'Matrix access token')
      .option('--server <url>', 'ntfy server URL')
      .option('--topic <topic>', 'ntfy topic')
      .option('--user-key <key>', 'Pushover user or group key')
      .option('--app-token <token>', 'Pushover application token')
      .option('--bot-token <token>', 'Telegram bot token')
      .option('--chat-id <id>', 'Telegram chat ID'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const notifierUpdates: Cli_Index_CreateProgram_NotifierUpdates = {
      ...((options['name'] !== undefined) ? { name: options['name'] } : {}),
      ...((options['url'] !== undefined) ? { url: options['url'] } : {}),
      ...((options['webhookUrl'] !== undefined) ? { webhook_url: options['webhookUrl'] } : {}),
      ...((options['from'] !== undefined) ? { from: options['from'] } : {}),
      ...((options['to'] !== undefined) ? { to: options['to'] } : {}),
      ...((options['homeserverUrl'] !== undefined) ? { homeserver_url: options['homeserverUrl'] } : {}),
      ...((options['roomId'] !== undefined) ? { room_id: options['roomId'] } : {}),
      ...((options['accessToken'] !== undefined) ? { access_token: options['accessToken'] } : {}),
      ...((options['server'] !== undefined) ? { server: options['server'] } : {}),
      ...((options['topic'] !== undefined) ? { topic: options['topic'] } : {}),
      ...((options['userKey'] !== undefined) ? { user_key: options['userKey'] } : {}),
      ...((options['appToken'] !== undefined) ? { app_token: options['appToken'] } : {}),
      ...((options['botToken'] !== undefined) ? { bot_token: options['botToken'] } : {}),
      ...((options['chatId'] !== undefined) ? { chat_id: options['chatId'] } : {}),
    };

    if (options['clearUrls'] === true) {
      Reflect.set(notifierUpdates, 'urls', null);
    } else if (options['urls'] !== undefined) {
      Reflect.set(notifierUpdates, 'urls', options['urls']);
    }

    if (options['clearToken'] === true) {
      Reflect.set(notifierUpdates, 'token', null);
    } else if (options['token'] !== undefined) {
      Reflect.set(notifierUpdates, 'token', options['token']);
    }

    if (Object.keys(notifierUpdates).length === 0) {
      throw new Error('Provide at least one field to update.');
    }

    const updatedNotifier: Cli_Index_CreateProgram_UpdatedNotifier = updateNotifier(configPath, name, notifierUpdates);

    Logger.info(`Notifier "${updatedNotifier['name']}" updated. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('list')
      .description('List notifiers'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());

    for (const notifier of listNotifiers(configPath)) {
      process.stdout.write(`${notifier['name']}\t${notifier['type']}\n`);
    }

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('remove <name>')
      .description('Remove a notifier'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    removeNotifier(configPath, name);

    Logger.info(`Notifier "${name}" removed. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    notifierCommand
      .command('test <name>')
      .description('Send a test notification'),
  ).action(async (name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    await testNotifier(configPath, name);

    Logger.info(`Notifier "${name}" accepted the test notification.`);

    return;
  });

  const phoneCommand: Cli_Index_CreateProgram_PhoneCommand = new Command('phone').description('Manage phone aliases');
  const phoneProviderCommand: Cli_Index_CreateProgram_PhoneProviderCommand = new Command('provider').description('Manage Telnyx and Plivo accounts');

  attachConfigOptions(
    phoneProviderCommand
      .command('add-telnyx <name>')
      .description('Add a Telnyx account')
      .requiredOption('--api-key <key>', 'Telnyx API key')
      .requiredOption('--public-key <key>', 'Telnyx public key for webhook signatures (base64)')
      .option('--countries <codes>', 'Comma-separated country codes the numbers may text (default: every country)'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const destinationCountries: Cli_Index_CreateProgram_DestinationCountries = splitSenders(options['countries']);

    addPhoneProvider(configPath, {
      type: 'telnyx',
      name,
      api_key: options['apiKey'],
      public_key: options['publicKey'],
      ...((destinationCountries !== undefined && destinationCountries.length > 0) ? { destination_countries: destinationCountries.map((destinationCountry) => destinationCountry.toUpperCase()) } : {}),
    });

    Logger.info(`Phone provider "${name}" added. Run "npx mailmask phone provider check ${name}" to test the keys.`);

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('add-plivo <name>')
      .description('Add a Plivo account')
      .requiredOption('--auth-id <id>', 'Plivo auth ID')
      .requiredOption('--auth-token <token>', 'Plivo auth token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    addPhoneProvider(configPath, {
      type: 'plivo',
      name,
      auth_id: options['authId'],
      auth_token: options['authToken'],
    });

    Logger.info(`Phone provider "${name}" added. Run "npx mailmask phone provider check ${name}" to test the credentials.`);

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('edit <name>')
      .description('Edit a phone provider')
      .option('-n, --name <new-name>', 'New provider name (updates referencing phone aliases)')
      .option('--api-key <key>', 'Telnyx API key')
      .option('--public-key <key>', 'Telnyx public key for webhook signatures (base64)')
      .option('--countries <codes>', 'Telnyx comma-separated country codes')
      .option('--clear-countries', 'Clear Telnyx country restrictions', false)
      .option('--auth-id <id>', 'Plivo auth ID')
      .option('--auth-token <token>', 'Plivo auth token'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const phoneProviderUpdates: Cli_Index_CreateProgram_PhoneProviderUpdates = {
      ...((options['name'] !== undefined) ? { name: options['name'] } : {}),
      ...((options['apiKey'] !== undefined) ? { api_key: options['apiKey'] } : {}),
      ...((options['publicKey'] !== undefined) ? { public_key: options['publicKey'] } : {}),
      ...((options['authId'] !== undefined) ? { auth_id: options['authId'] } : {}),
      ...((options['authToken'] !== undefined) ? { auth_token: options['authToken'] } : {}),
    };

    if (options['clearCountries'] === true) {
      Reflect.set(phoneProviderUpdates, 'destination_countries', null);
    } else if (options['countries'] !== undefined) {
      Reflect.set(phoneProviderUpdates, 'destination_countries', splitSenders(options['countries']) ?? null);
    }

    if (Object.keys(phoneProviderUpdates).length === 0) {
      throw new Error('Provide at least one field to update.');
    }

    const updatedPhoneProvider: Cli_Index_CreateProgram_UpdatedPhoneProvider = updatePhoneProvider(configPath, name, phoneProviderUpdates);

    Logger.info(`Phone provider "${updatedPhoneProvider['name']}" updated. Run "npx mailmask phone provider check ${updatedPhoneProvider['name']}" to test the credentials.`);

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('list')
      .description('List phone providers'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());

    for (const phoneProvider of listPhoneProviders(configPath)) {
      process.stdout.write(`${phoneProvider['name']}\t${phoneProvider['type']}\n`);
    }

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('check <name>')
      .description('Check a phone provider\'s credentials'),
  ).action(async (name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    await checkPhoneProvider(configPath, name);

    Logger.info(`Phone provider "${name}" accepted the credentials.`);

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('connect')
      .description('Point every phone alias number at the deployed Worker'),
  ).action(async (options) => {
    configPath = resolveCommandConfig(options, program.opts());

    // Only look up the Worker's address when there is a number to point at it, since a workers.dev address needs the API token.
    if (listPhoneAliases(configPath).length === 0) {
      Logger.info('No phone aliases to connect.');

      return;
    }

    const connectedProviders: Cli_Index_CreateProgram_ConnectedProviders = await connectPhoneProviders(configPath, await resolveWorkerUrl(configPath, false));

    Logger.info((connectedProviders.length === 0) ? 'No phone aliases to connect.' : `Connected phone numbers on ${connectedProviders.join(', ')}.`);

    return;
  });

  attachConfigOptions(
    phoneProviderCommand
      .command('remove <name>')
      .description('Remove a phone provider'),
  ).action((name, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    removePhoneProvider(configPath, name);

    Logger.info(`Phone provider "${name}" removed.`);

    return;
  });

  phoneCommand.addCommand(phoneProviderCommand);

  attachConfigOptions(
    phoneCommand
      .command('search <provider>')
      .description('List numbers a provider can sell (buys nothing)')
      .option('-c, --country <code>', 'Two-letter country code', 'US')
      .option('-a, --area-code <code>', 'Area code to search in')
      .option('-n, --limit <count>', 'Most numbers to list', '10'),
    false,
  ).action(async (provider, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const availableNumbers: Cli_Index_CreateProgram_AvailableNumbers = await searchPhoneNumbers(configPath, provider, {
      countryCode: String(options['country']).toUpperCase(),
      areaCode: options['areaCode'],
      limit: parseInt(options['limit'], 10),
    });

    for (const availableNumber of availableNumbers) {
      process.stdout.write(`${availableNumber['number']}\t${availableNumber['features'].join(',')}\n`);
    }

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('add <number>')
      .description('Create a phone alias from a number on the provider account')
      .requiredOption('-p, --provider <name>', 'Phone provider that owns the number')
      .requiredOption('-d, --destination <name>', 'Destination whose phone receives the texts')
      .option('--buy', 'Buy the number first (charges the provider account)', false)
      .option('-l, --label <label>', 'Where you used this number')
      .option('-e, --expires <when>', 'Expiry: 30m, 12h, 7d, 4w, an ISO date, or never')
      .option('--allow <senders>', 'Comma-separated numbers or sender names allowed to text (e.g. +1555*, ACME)')
      .option('--block <senders>', 'Comma-separated numbers or sender names to drop')
      .option('--yes', 'Confirm the purchase that --buy makes', false),
  ).action(async (number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    if (options['buy'] === true && options['yes'] !== true) {
      Logger.error(`Buying "${number}" charges the "${options['provider']}" account. Run again with --buy --yes to buy it.`);

      process.exitCode = 1;

      return;
    }

    const phoneResult: Cli_Index_CreateProgram_PhoneResult = await addPhoneAlias(configPath, {
      number,
      buy: options['buy'] === true,
      provider: options['provider'],
      destination: options['destination'],
      label: options['label'],
      expires: options['expires'],
      allowedSenders: splitSenders(options['allow']),
      blockedSenders: splitSenders(options['block']),
    });

    const phoneLabelSuffix: Cli_Index_CreateProgram_PhoneLabelSuffix = (phoneResult['phoneAlias']['label'] !== undefined) ? ` (${phoneResult['phoneAlias']['label']})` : '';

    Logger.info(`Created phone alias ${phoneResult['phoneAlias']['number']}${phoneLabelSuffix} (${phoneResult['status']}). ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('list')
      .description('List phone aliases'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const phoneNow: Cli_Index_CreateProgram_PhoneNow = Date.now();

    for (const phoneAlias of listPhoneAliases(configPath)) {
      process.stdout.write(`${phoneAlias['number']}\t${phoneAlias['provider']}\t${phoneAlias['destination']}\t${describePhoneAliasStatus(phoneAlias, phoneNow)}\t${phoneAlias['label'] ?? ''}\n`);
    }

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('edit <number>')
      .description('Edit a phone alias')
      .option('-d, --destination <name>', 'New destination whose phone receives the texts')
      .option('-l, --label <label>', 'Set label (use "" to clear)')
      .option('--clear-label', 'Clear the label', false)
      .option('--enable', 'Enable the phone alias', false)
      .option('--disable', 'Disable the phone alias', false)
      .option('-e, --expires <when>', 'Expiry: 30m, 12h, 7d, 4w, an ISO date, or never')
      .option('--allow <senders>', 'Comma-separated numbers or sender names allowed to text')
      .option('--clear-allow', 'Clear allowed senders', false)
      .option('--block <senders>', 'Comma-separated numbers or sender names to drop')
      .option('--clear-block', 'Clear blocked senders', false),
  ).action((number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    if (options['enable'] === true && options['disable'] === true) {
      throw new Error('Cannot use --enable and --disable together.');
    }

    const phoneAliasUpdates: Cli_Index_CreateProgram_PhoneAliasUpdates = {
      ...((options['destination'] !== undefined) ? { destination: options['destination'] } : {}),
      ...((options['expires'] !== undefined) ? { expires: options['expires'] } : {}),
    };

    if (options['clearLabel'] === true) {
      Reflect.set(phoneAliasUpdates, 'label', null);
    } else if (options['label'] !== undefined) {
      Reflect.set(phoneAliasUpdates, 'label', options['label']);
    }

    if (options['enable'] === true) {
      Reflect.set(phoneAliasUpdates, 'enabled', true);
    } else if (options['disable'] === true) {
      Reflect.set(phoneAliasUpdates, 'enabled', false);
    }

    if (options['clearAllow'] === true) {
      Reflect.set(phoneAliasUpdates, 'allowedSenders', null);
    } else if (options['allow'] !== undefined) {
      Reflect.set(phoneAliasUpdates, 'allowedSenders', splitSenders(options['allow']) ?? null);
    }

    if (options['clearBlock'] === true) {
      Reflect.set(phoneAliasUpdates, 'blockedSenders', null);
    } else if (options['block'] !== undefined) {
      Reflect.set(phoneAliasUpdates, 'blockedSenders', splitSenders(options['block']) ?? null);
    }

    if (Object.keys(phoneAliasUpdates).length === 0) {
      throw new Error('Provide at least one field to update (e.g. --label, --destination, --expires, --allow, --block).');
    }

    const updatedPhoneAlias: Cli_Index_CreateProgram_UpdatedPhoneAlias = updatePhoneAlias(configPath, number, phoneAliasUpdates);

    Logger.info(`Phone alias ${formatAliasIdentifier(updatedPhoneAlias['number'], updatedPhoneAlias['label'])} updated. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('enable <number>')
      .description('Enable a phone alias'),
  ).action((number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    setPhoneAliasEnabled(configPath, number, true);

    Logger.info(`Phone alias ${formatAliasIdentifier(number, findPhoneAliasLabel(configPath, number))} enabled. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('disable <number>')
      .description('Disable a phone alias (the number stays on the account)'),
  ).action((number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    setPhoneAliasEnabled(configPath, number, false);

    Logger.info(`Phone alias ${formatAliasIdentifier(number, findPhoneAliasLabel(configPath, number))} disabled. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('expire <number> <when>')
      .description('Set when a phone alias expires (30m, 12h, 7d, 4w, an ISO date, or never)'),
  ).action((number, when, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const phoneExpiresAt: Cli_Index_CreateProgram_PhoneExpiresAt = setPhoneAliasExpiry(configPath, number, when);

    Logger.info(`Phone alias ${formatAliasIdentifier(number, findPhoneAliasLabel(configPath, number))} now expires: ${phoneExpiresAt ?? 'never'}. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('remove <number>')
      .description('Remove a phone alias but keep the number on the provider account'),
  ).action((number, options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const removedPhoneAliasLabel: Cli_Index_CreateProgram_RemovedPhoneAliasLabel = findPhoneAliasLabel(configPath, number);

    removePhoneAlias(configPath, number);

    Logger.info(`Phone alias ${formatAliasIdentifier(number, removedPhoneAliasLabel)} removed. The number is still on the provider account. ${getDeployHint(configPath)}`);

    return;
  });

  attachConfigOptions(
    phoneCommand
      .command('release <number>')
      .description('Give the number back to the provider and remove the phone alias')
      .option('--yes', 'Confirm the release, which cannot be undone', false),
  ).action(async (number, options) => {
    configPath = resolveCommandConfig(options, program.opts());

    if (options['yes'] !== true) {
      Logger.error(`Releasing ${formatAliasIdentifier(number, findPhoneAliasLabel(configPath, number))} gives it back to the provider and cannot be undone. Run again with --yes to release it.`);

      process.exitCode = 1;

      return;
    }

    const releasedPhoneAliasLabel: Cli_Index_CreateProgram_ReleasedPhoneAliasLabel = findPhoneAliasLabel(configPath, number);

    await releasePhoneAlias(configPath, number);

    Logger.info(`Released ${formatAliasIdentifier(number, releasedPhoneAliasLabel)} and removed its phone alias. ${getDeployHint(configPath)}`);

    return;
  });

  const settingsCommand: Cli_Index_CreateProgram_SettingsCommand = new Command('settings').description('Manage global settings');

  attachConfigOptions(
    settingsCommand
      .command('show')
      .description('Show current global settings'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const shownSettings: Cli_Index_CreateProgram_ShownSettings = getSettings(configPath);

    process.stdout.write(`worker_name\t${shownSettings['worker_name']}\n`);
    process.stdout.write(`base_domain\t${getBaseDomain(shownSettings) ?? '(none, workers.dev)'}\n`);
    process.stdout.write(`subaddressing\t${String(shownSettings['subaddressing'])}\n`);
    process.stdout.write(`add_alias_headers\t${String(shownSettings['add_alias_headers'])}\n`);
    process.stdout.write(`send_from_aliases\t${String(shownSettings['send_from_aliases'] ?? false)}\n`);

    return;
  });

  attachConfigOptions(
    settingsCommand
      .command('edit')
      .description('Edit global settings')
      .option('--worker-name <name>', 'Cloudflare Worker name')
      .option('--base-domain <domain>', 'Email domain (the part after @); "" removes it, so deploy uses workers.dev')
      .option('--subaddressing <state>', 'Treat "alias+tag@" as "alias@" (on/off)')
      .option('--add-alias-headers <state>', 'Add X-Mailmask-Alias headers (on/off)')
      .option('--send-from-aliases <state>', 'Send and reply from aliases (on/off)'),
  ).action((options) => {
    configPath = resolveCommandConfig(options, program.opts());
    const settingsUpdates: Cli_Index_CreateProgram_SettingsUpdates = {
      ...((options['workerName'] !== undefined) ? { worker_name: String(options['workerName']).trim() } : {}),
      ...((options['baseDomain'] !== undefined) ? { base_domain: String(options['baseDomain']).trim().toLowerCase() } : {}),
      ...((options['subaddressing'] !== undefined) ? { subaddressing: parseBooleanOption(String(options['subaddressing']), '--subaddressing') } : {}),
      ...((options['addAliasHeaders'] !== undefined) ? { add_alias_headers: parseBooleanOption(String(options['addAliasHeaders']), '--add-alias-headers') } : {}),
      ...((options['sendFromAliases'] !== undefined) ? { send_from_aliases: parseBooleanOption(String(options['sendFromAliases']), '--send-from-aliases') } : {}),
    };

    if (Object.keys(settingsUpdates).length === 0) {
      throw new Error('Provide at least one setting to update (--worker-name, --base-domain, --subaddressing, --add-alias-headers, or --send-from-aliases).');
    }

    updateSettings(configPath, settingsUpdates);

    Logger.info(`Settings updated. ${getDeployHint(configPath)}`);

    return;
  });

  program.addCommand(aliasCommand);
  program.addCommand(destinationCommand);
  program.addCommand(notifierCommand);
  program.addCommand(phoneCommand);
  program.addCommand(settingsCommand);

  attachConfigOptions(
    program
      .command('validate')
      .description('Validate config'),
  ).action((options) => {
    try {
      configPath = resolveCommandConfig(options, program.opts());
      const result: Cli_Index_CreateProgram_Result = validateConfig(configPath);

      if (result['valid'] === true) {
        Logger.info('Config is valid.');
      } else {
        Logger.error('Config is invalid:');

        for (const error of result['errors']) {
          const message: Cli_Index_CreateProgram_Message = error;

          Logger.error(`  - ${message}`);
        }

        process.exitCode = 1;
      }
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));
      process.exitCode = 1;
    }

    return;
  });

  attachConfigOptions(
    program
      .command('generate')
      .description('Generate wrangler.toml'),
  ).action((options) => {
    try {
      configPath = resolveCommandConfig(options, program.opts());

      generateWranglerToml(configPath);

      Logger.info(`Generated "wrangler.toml" at "${getWranglerTomlPath(configPath)}".`);
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));
      process.exitCode = 1;
    }

    return;
  });

  attachConfigOptions(
    program
      .command('deploy')
      .description('Deploy to Cloudflare Workers'),
  ).action(async (options) => {
    try {
      configPath = resolveCommandConfig(options, program.opts());

      await deploy(configPath);
    } catch (error) {
      Logger.error((error instanceof Error) ? error['message'] : String(error));

      process.exitCode = 1;
    }

    return;
  });

  return program;
}

/**
 * CLI - Main.
 *
 * Launches the interactive menu when invoked with no arguments, or dispatches
 * the requested CLI subcommand through Commander.
 *
 * @param {Cli_Index_Main_Argv} [argv] - Argv.
 *
 * @returns {Cli_Index_Main_Returns}
 *
 * @since 0.0.1
 */
async function main(argv: Cli_Index_Main_Argv = process.argv): Cli_Index_Main_Returns {
  if (argv['length'] <= 2) {
    resolveActiveConfigPath();

    const configDirs: Cli_Index_Main_ConfigDirs = discoverConfigDirs();

    await interactiveMenu({ configDirs });

    return;
  }

  const program: Cli_Index_Main_Program = createProgram();

  await program.parseAsync(argv);

  return;
}

/**
 * CLI - Is Direct Execution.
 *
 * Compares symlink-resolved real paths for import.meta.url and process.argv[1]
 * so main() runs reliably when invoked through npm bin symlinks (mailmask and mm).
 *
 * @returns {Cli_Index_IsDirectExecution_Returns}
 *
 * @since 1.3.0
 */
function isDirectExecution(): Cli_Index_IsDirectExecution_Returns {
  if (process.argv[1] === undefined) {
    return false;
  }

  try {
    const moduleRealPath: Cli_Index_IsDirectExecution_ModuleRealPath = realpathSync(fileURLToPath(import.meta.url));
    const entryRealPath: Cli_Index_IsDirectExecution_EntryRealPath = realpathSync(resolve(process.argv[1]));

    return moduleRealPath === entryRealPath;
  } catch {
    return fileURLToPath(import.meta.url) === resolve(process.argv[1]);
  }
}

if (isDirectExecution() === true) {
  main().catch((error) => {
    Logger.error((error instanceof Error) ? error['message'] : String(error));

    process.exitCode = 1;

    return;
  });
}

export {
  createProgram,
  main,
};
