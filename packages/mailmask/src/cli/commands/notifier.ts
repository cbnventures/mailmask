import {
  buildNotifierRequest,
  buildTestNotification,
  NOTIFICATION_TIMEOUT_MILLISECONDS,
} from '../../lib/notification.js';
import { configSchema, notifierSchema } from '../../lib/schema.js';
import { loadConfig, saveConfig } from './config-io.js';

import type {
  Cli_Commands_Notifier_AddNotifier_Config,
  Cli_Commands_Notifier_AddNotifier_ConfigPath,
  Cli_Commands_Notifier_AddNotifier_Notifier,
  Cli_Commands_Notifier_AddNotifier_Parsed,
  Cli_Commands_Notifier_AddNotifier_Returns,
  Cli_Commands_Notifier_ClearableNotifierFields,
  Cli_Commands_Notifier_ListNotifiers_ConfigPath,
  Cli_Commands_Notifier_ListNotifiers_Returns,
  Cli_Commands_Notifier_MutableNotifierFields,
  Cli_Commands_Notifier_RemoveNotifier_Config,
  Cli_Commands_Notifier_RemoveNotifier_ConfigPath,
  Cli_Commands_Notifier_RemoveNotifier_Filtered,
  Cli_Commands_Notifier_RemoveNotifier_Name,
  Cli_Commands_Notifier_RemoveNotifier_Returns,
  Cli_Commands_Notifier_TestNotifier_Config,
  Cli_Commands_Notifier_TestNotifier_ConfigPath,
  Cli_Commands_Notifier_TestNotifier_Controller,
  Cli_Commands_Notifier_TestNotifier_Name,
  Cli_Commands_Notifier_TestNotifier_Notifier,
  Cli_Commands_Notifier_TestNotifier_Request,
  Cli_Commands_Notifier_TestNotifier_Response,
  Cli_Commands_Notifier_TestNotifier_Returns,
  Cli_Commands_Notifier_TestNotifier_TimeoutId,
  Cli_Commands_Notifier_UpdateNotifier_AllowedKeys,
  Cli_Commands_Notifier_UpdateNotifier_Candidate,
  Cli_Commands_Notifier_UpdateNotifier_ClearableKeys,
  Cli_Commands_Notifier_UpdateNotifier_Config,
  Cli_Commands_Notifier_UpdateNotifier_ConfigPath,
  Cli_Commands_Notifier_UpdateNotifier_ExistingNotifier,
  Cli_Commands_Notifier_UpdateNotifier_Name,
  Cli_Commands_Notifier_UpdateNotifier_NotifierIndex,
  Cli_Commands_Notifier_UpdateNotifier_Parsed,
  Cli_Commands_Notifier_UpdateNotifier_Returns,
  Cli_Commands_Notifier_UpdateNotifier_Trimmed,
  Cli_Commands_Notifier_UpdateNotifier_Updates,
  Cli_Commands_Notifier_UpdateNotifier_Value,
} from '../../types/cli/commands/notifier.d.ts';

/**
 * CLI - Commands - Notifier - Mutable Notifier Fields.
 *
 * Maps each notifier type to the configuration keys that may be updated
 * after creation, blocking type mutation and prototype keys.
 *
 * @since 1.3.0
 */
const mutableNotifierFields: Cli_Commands_Notifier_MutableNotifierFields = new Map([
  [
    'apprise',
    new Set([
      'name',
      'url',
      'urls',
    ]),
  ],
  [
    'discord',
    new Set([
      'name',
      'webhook_url',
    ]),
  ],
  [
    'email',
    new Set([
      'name',
      'from',
      'to',
    ]),
  ],
  [
    'gotify',
    new Set([
      'name',
      'url',
      'token',
    ]),
  ],
  [
    'matrix',
    new Set([
      'name',
      'homeserver_url',
      'room_id',
      'access_token',
    ]),
  ],
  [
    'ntfy',
    new Set([
      'name',
      'server',
      'topic',
      'token',
    ]),
  ],
  [
    'ntfy-reverse-proxy',
    new Set([
      'name',
      'url',
      'token',
    ]),
  ],
  [
    'pushover',
    new Set([
      'name',
      'user_key',
      'app_token',
    ]),
  ],
  [
    'slack',
    new Set([
      'name',
      'webhook_url',
    ]),
  ],
  [
    'telegram',
    new Set([
      'name',
      'bot_token',
      'chat_id',
    ]),
  ],
  [
    'webhook',
    new Set([
      'name',
      'url',
      'token',
    ]),
  ],
]);

/**
 * CLI - Commands - Notifier - Clearable Notifier Fields.
 *
 * Maps notifier types with optional fields to the keys that may be cleared
 * by passing null or an empty string.
 *
 * @since 1.3.0
 */
const clearableNotifierFields: Cli_Commands_Notifier_ClearableNotifierFields = new Map([
  [
    'apprise',
    new Set(['urls']),
  ],
  [
    'ntfy-reverse-proxy',
    new Set(['token']),
  ],
  [
    'webhook',
    new Set(['token']),
  ],
]);

/**
 * CLI - Commands - Notifier - Add Notifier.
 *
 * Validates and saves one of the supported notifier shapes after checking
 * that its name is not already used.
 *
 * @param {Cli_Commands_Notifier_AddNotifier_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Notifier_AddNotifier_Notifier}   notifier   - Notifier.
 *
 * @returns {Cli_Commands_Notifier_AddNotifier_Returns}
 *
 * @since 1.0.0
 */
function addNotifier(configPath: Cli_Commands_Notifier_AddNotifier_ConfigPath, notifier: Cli_Commands_Notifier_AddNotifier_Notifier): Cli_Commands_Notifier_AddNotifier_Returns {
  const config: Cli_Commands_Notifier_AddNotifier_Config = configSchema.parse(loadConfig(configPath));
  const parsed: Cli_Commands_Notifier_AddNotifier_Parsed = notifierSchema.parse(notifier);

  if (config['notifiers'].some((existingNotifier) => existingNotifier['name'] === parsed['name']) === true) {
    throw new Error(`Notifier "${parsed['name']}" already exists.`);
  }

  config['notifiers'].push(parsed);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Notifier - List Notifiers.
 *
 * Loads the configuration file and returns every notifier so callers
 * can display or reference them.
 *
 * @param {Cli_Commands_Notifier_ListNotifiers_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_Notifier_ListNotifiers_Returns}
 *
 * @since 0.0.1
 */
function listNotifiers(configPath: Cli_Commands_Notifier_ListNotifiers_ConfigPath): Cli_Commands_Notifier_ListNotifiers_Returns {
  return configSchema.parse(loadConfig(configPath))['notifiers'];
}

/**
 * CLI - Commands - Notifier - Remove Notifier.
 *
 * Removes a notifier by name and throws when no notifier with that
 * name exists.
 *
 * @param {Cli_Commands_Notifier_RemoveNotifier_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Notifier_RemoveNotifier_Name}       name       - Name.
 *
 * @returns {Cli_Commands_Notifier_RemoveNotifier_Returns}
 *
 * @since 0.0.1
 */
function removeNotifier(configPath: Cli_Commands_Notifier_RemoveNotifier_ConfigPath, name: Cli_Commands_Notifier_RemoveNotifier_Name): Cli_Commands_Notifier_RemoveNotifier_Returns {
  const config: Cli_Commands_Notifier_RemoveNotifier_Config = configSchema.parse(loadConfig(configPath));
  const filtered: Cli_Commands_Notifier_RemoveNotifier_Filtered = config['notifiers'].filter((notifier) => notifier['name'] !== name);

  if (filtered.length === config['notifiers'].length) {
    throw new Error(`Notifier "${name}" does not exist.`);
  }

  Reflect.set(config, 'notifiers', filtered);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Notifier - Test Notifier.
 *
 * Sends the standard test payload to one HTTP notifier. Email notifications
 * require a deployed Worker's send_email binding and cannot be sent by Node.
 *
 * @param {Cli_Commands_Notifier_TestNotifier_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Notifier_TestNotifier_Name}       name       - Name.
 *
 * @returns {Cli_Commands_Notifier_TestNotifier_Returns}
 *
 * @since 1.0.0
 */
async function testNotifier(configPath: Cli_Commands_Notifier_TestNotifier_ConfigPath, name: Cli_Commands_Notifier_TestNotifier_Name): Cli_Commands_Notifier_TestNotifier_Returns {
  const config: Cli_Commands_Notifier_TestNotifier_Config = configSchema.parse(loadConfig(configPath));
  const notifier: Cli_Commands_Notifier_TestNotifier_Notifier = config['notifiers'].find((configNotifier) => configNotifier['name'] === name);

  if (notifier === undefined) {
    throw new Error(`Notifier "${name}" does not exist.`);
  }

  if (notifier['type'] === 'email') {
    throw new Error('Email notifier tests must run inside the deployed Worker because only a Cloudflare send_email binding can send them.');
  }

  const request: Cli_Commands_Notifier_TestNotifier_Request = buildNotifierRequest(notifier, buildTestNotification());

  if (request === undefined) {
    throw new Error(`Notifier "${name}" does not have an HTTP request.`);
  }

  const controller: Cli_Commands_Notifier_TestNotifier_Controller = new AbortController();
  const timeoutId: Cli_Commands_Notifier_TestNotifier_TimeoutId = setTimeout(() => {
    controller.abort();

    return;
  }, NOTIFICATION_TIMEOUT_MILLISECONDS);

  try {
    const response: Cli_Commands_Notifier_TestNotifier_Response = await fetch(request['url'], {
      method: request['method'],
      headers: request['headers'],
      body: request['body'],
      signal: controller.signal,
    });

    if (response.ok === false) {
      throw new Error(`Notifier "${name}" returned HTTP ${String(response.status)}.`);
    }
  } finally {
    clearTimeout(timeoutId);
  }

  return;
}

/**
 * CLI - Commands - Notifier - Update Notifier.
 *
 * Updates a notifier's name or adapter-specific settings, validating the
 * resulting shape against the strict adapter schema before saving.
 *
 * @param {Cli_Commands_Notifier_UpdateNotifier_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Notifier_UpdateNotifier_Name}       name       - Name.
 * @param {Cli_Commands_Notifier_UpdateNotifier_Updates}    updates    - Updates.
 *
 * @returns {Cli_Commands_Notifier_UpdateNotifier_Returns}
 *
 * @since 1.3.0
 */
function updateNotifier(configPath: Cli_Commands_Notifier_UpdateNotifier_ConfigPath, name: Cli_Commands_Notifier_UpdateNotifier_Name, updates: Cli_Commands_Notifier_UpdateNotifier_Updates): Cli_Commands_Notifier_UpdateNotifier_Returns {
  const config: Cli_Commands_Notifier_UpdateNotifier_Config = configSchema.parse(loadConfig(configPath));
  const notifierIndex: Cli_Commands_Notifier_UpdateNotifier_NotifierIndex = config['notifiers'].findIndex((configNotifier) => configNotifier['name'] === name);
  const existingNotifier: Cli_Commands_Notifier_UpdateNotifier_ExistingNotifier = config['notifiers'][notifierIndex];

  if (notifierIndex === -1 || existingNotifier === undefined) {
    throw new Error(`Notifier "${name}" does not exist.`);
  }

  const allowedKeys: Cli_Commands_Notifier_UpdateNotifier_AllowedKeys = mutableNotifierFields.get(existingNotifier['type']) ?? new Set();
  const clearableKeys: Cli_Commands_Notifier_UpdateNotifier_ClearableKeys = clearableNotifierFields.get(existingNotifier['type']) ?? new Set();
  const candidate: Cli_Commands_Notifier_UpdateNotifier_Candidate = {
    ...existingNotifier,
  };

  for (const key of Object.keys(updates)) {
    const value: Cli_Commands_Notifier_UpdateNotifier_Value = Reflect.get(updates, key) as Cli_Commands_Notifier_UpdateNotifier_Value;

    if (value === undefined) {
      continue;
    }

    if (
      key === 'type'
      || key === '__proto__'
      || key === 'constructor'
      || key === 'prototype'
      || allowedKeys.has(key) === false
    ) {
      throw new Error(`Field "${key}" cannot be updated on "${existingNotifier['type']}" notifiers.`);
    }

    if (value === null) {
      if (clearableKeys.has(key) === false) {
        throw new Error(`Field "${key}" cannot be cleared on "${existingNotifier['type']}" notifiers.`);
      }

      Reflect.deleteProperty(candidate, key);
    } else {
      const trimmed: Cli_Commands_Notifier_UpdateNotifier_Trimmed = value.trim();

      if (trimmed === '' && clearableKeys.has(key) === true) {
        Reflect.deleteProperty(candidate, key);
      } else {
        Reflect.set(candidate, key, trimmed);
      }
    }
  }

  const parsed: Cli_Commands_Notifier_UpdateNotifier_Parsed = notifierSchema.parse(candidate);

  if (parsed['type'] !== existingNotifier['type']) {
    throw new Error('Notifier type cannot be changed.');
  }

  if (parsed['name'] !== existingNotifier['name'] && config['notifiers'].some((configNotifier) => configNotifier['name'] === parsed['name']) === true) {
    throw new Error(`Notifier "${parsed['name']}" already exists.`);
  }

  config['notifiers'].splice(notifierIndex, 1, parsed);

  saveConfig(configPath, config);

  return parsed;
}

export {
  addNotifier,
  listNotifiers,
  removeNotifier,
  testNotifier,
  updateNotifier,
};
