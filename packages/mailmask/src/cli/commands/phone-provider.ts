import { getPhoneProviderAdapter } from '../../lib/phone-provider.js';
import { configSchema, phoneProviderSchema } from '../../lib/schema.js';
import { loadConfig, saveConfig } from './config-io.js';

import type {
  Cli_Commands_PhoneProvider_AddPhoneProvider_Config,
  Cli_Commands_PhoneProvider_AddPhoneProvider_ConfigPath,
  Cli_Commands_PhoneProvider_AddPhoneProvider_Parsed,
  Cli_Commands_PhoneProvider_AddPhoneProvider_PhoneProviders,
  Cli_Commands_PhoneProvider_AddPhoneProvider_Provider,
  Cli_Commands_PhoneProvider_AddPhoneProvider_Returns,
  Cli_Commands_PhoneProvider_CheckPhoneProvider_ConfigPath,
  Cli_Commands_PhoneProvider_CheckPhoneProvider_Name,
  Cli_Commands_PhoneProvider_CheckPhoneProvider_Provider,
  Cli_Commands_PhoneProvider_CheckPhoneProvider_Returns,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_BaseUrl,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_Config,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_ConfigPath,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_Connected,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_Numbers,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_PhoneAliases,
  Cli_Commands_PhoneProvider_ConnectPhoneProviders_Returns,
  Cli_Commands_PhoneProvider_FindPhoneProvider_ConfigPath,
  Cli_Commands_PhoneProvider_FindPhoneProvider_Name,
  Cli_Commands_PhoneProvider_FindPhoneProvider_Provider,
  Cli_Commands_PhoneProvider_FindPhoneProvider_Returns,
  Cli_Commands_PhoneProvider_ListPhoneProviders_ConfigPath,
  Cli_Commands_PhoneProvider_ListPhoneProviders_Returns,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_Config,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_ConfigPath,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_Filtered,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_Name,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_PhoneProviders,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_ReferencingNumbers,
  Cli_Commands_PhoneProvider_RemovePhoneProvider_Returns,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Candidate,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Config,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_ConfigPath,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_DestinationCountries,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_ExistingProvider,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Name,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_NextName,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Parsed,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_PhoneProviders,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_ProviderIndex,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Returns,
  Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates,
} from '../../types/cli/commands/phone-provider.d.ts';

/**
 * CLI - Commands - Phone Provider - Add Phone Provider.
 *
 * Validates and saves a Telnyx or Plivo account after checking that its name
 * is not already used. Credentials stay in the config, like notifier tokens.
 *
 * @param {Cli_Commands_PhoneProvider_AddPhoneProvider_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_AddPhoneProvider_Provider}   provider   - Provider.
 *
 * @returns {Cli_Commands_PhoneProvider_AddPhoneProvider_Returns}
 *
 * @since 1.2.0
 */
function addPhoneProvider(configPath: Cli_Commands_PhoneProvider_AddPhoneProvider_ConfigPath, provider: Cli_Commands_PhoneProvider_AddPhoneProvider_Provider): Cli_Commands_PhoneProvider_AddPhoneProvider_Returns {
  const config: Cli_Commands_PhoneProvider_AddPhoneProvider_Config = configSchema.parse(loadConfig(configPath));
  const parsed: Cli_Commands_PhoneProvider_AddPhoneProvider_Parsed = phoneProviderSchema.parse(provider);
  const phoneProviders: Cli_Commands_PhoneProvider_AddPhoneProvider_PhoneProviders = config['phone_providers'] ?? [];

  if (phoneProviders.some((existingProvider) => existingProvider['name'] === parsed['name']) === true) {
    throw new Error(`Phone provider "${parsed['name']}" already exists.`);
  }

  Reflect.set(config, 'phone_providers', [
    ...phoneProviders,
    parsed,
  ]);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Phone Provider - List Phone Providers.
 *
 * Loads the configuration file and returns every phone provider so callers
 * can display them or pick one for a phone alias.
 *
 * @param {Cli_Commands_PhoneProvider_ListPhoneProviders_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_PhoneProvider_ListPhoneProviders_Returns}
 *
 * @since 1.2.0
 */
function listPhoneProviders(configPath: Cli_Commands_PhoneProvider_ListPhoneProviders_ConfigPath): Cli_Commands_PhoneProvider_ListPhoneProviders_Returns {
  return configSchema.parse(loadConfig(configPath))['phone_providers'] ?? [];
}

/**
 * CLI - Commands - Phone Provider - Remove Phone Provider.
 *
 * Removes a phone provider by name. Refuses while a phone alias still uses
 * it, so no number is left without credentials to forward its texts.
 *
 * @param {Cli_Commands_PhoneProvider_RemovePhoneProvider_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_RemovePhoneProvider_Name}       name       - Name.
 *
 * @returns {Cli_Commands_PhoneProvider_RemovePhoneProvider_Returns}
 *
 * @since 1.2.0
 */
function removePhoneProvider(configPath: Cli_Commands_PhoneProvider_RemovePhoneProvider_ConfigPath, name: Cli_Commands_PhoneProvider_RemovePhoneProvider_Name): Cli_Commands_PhoneProvider_RemovePhoneProvider_Returns {
  const config: Cli_Commands_PhoneProvider_RemovePhoneProvider_Config = configSchema.parse(loadConfig(configPath));
  const phoneProviders: Cli_Commands_PhoneProvider_RemovePhoneProvider_PhoneProviders = config['phone_providers'] ?? [];
  const filtered: Cli_Commands_PhoneProvider_RemovePhoneProvider_Filtered = phoneProviders.filter((phoneProvider) => phoneProvider['name'] !== name);

  if (filtered.length === phoneProviders.length) {
    throw new Error(`Phone provider "${name}" does not exist.`);
  }

  const referencingNumbers: Cli_Commands_PhoneProvider_RemovePhoneProvider_ReferencingNumbers = (config['phone_aliases'] ?? []).filter((phoneAlias) => phoneAlias['provider'] === name).map((phoneAlias) => phoneAlias['number']);

  if (referencingNumbers.length > 0) {
    throw new Error(`Phone provider "${name}" is still used by: ${referencingNumbers.join(', ')}.`);
  }

  Reflect.set(config, 'phone_providers', filtered);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Phone Provider - Check Phone Provider.
 *
 * Calls the provider with the saved credentials so a wrong key or token shows
 * up before deploy. It reads account details only and changes nothing.
 *
 * @param {Cli_Commands_PhoneProvider_CheckPhoneProvider_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_CheckPhoneProvider_Name}       name       - Name.
 *
 * @returns {Cli_Commands_PhoneProvider_CheckPhoneProvider_Returns}
 *
 * @since 1.2.0
 */
async function checkPhoneProvider(configPath: Cli_Commands_PhoneProvider_CheckPhoneProvider_ConfigPath, name: Cli_Commands_PhoneProvider_CheckPhoneProvider_Name): Cli_Commands_PhoneProvider_CheckPhoneProvider_Returns {
  const provider: Cli_Commands_PhoneProvider_CheckPhoneProvider_Provider = findPhoneProvider(configPath, name);

  await getPhoneProviderAdapter(provider['type']).checkCredentials(provider);

  return;
}

/**
 * CLI - Commands - Phone Provider - Connect Phone Providers.
 *
 * Points every phone alias number at the Worker's webhook routes, one provider
 * at a time, and saves the messaging profile or application each one made.
 *
 * @param {Cli_Commands_PhoneProvider_ConnectPhoneProviders_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_ConnectPhoneProviders_BaseUrl}    baseUrl    - Base url.
 *
 * @returns {Cli_Commands_PhoneProvider_ConnectPhoneProviders_Returns}
 *
 * @since 1.2.0
 */
async function connectPhoneProviders(configPath: Cli_Commands_PhoneProvider_ConnectPhoneProviders_ConfigPath, baseUrl: Cli_Commands_PhoneProvider_ConnectPhoneProviders_BaseUrl): Cli_Commands_PhoneProvider_ConnectPhoneProviders_Returns {
  const config: Cli_Commands_PhoneProvider_ConnectPhoneProviders_Config = configSchema.parse(loadConfig(configPath));
  const phoneAliases: Cli_Commands_PhoneProvider_ConnectPhoneProviders_PhoneAliases = config['phone_aliases'] ?? [];
  const connected: Cli_Commands_PhoneProvider_ConnectPhoneProviders_Connected = await Promise.all((config['phone_providers'] ?? []).map(async (phoneProvider) => {
    const numbers: Cli_Commands_PhoneProvider_ConnectPhoneProviders_Numbers = phoneAliases.filter((phoneAlias) => phoneAlias['provider'] === phoneProvider['name']).map((phoneAlias) => phoneAlias['number']);

    if (numbers.length === 0) {
      return phoneProvider;
    }

    return getPhoneProviderAdapter(phoneProvider['type']).connectNumbers(phoneProvider, numbers, baseUrl);
  }));

  Reflect.set(config, 'phone_providers', connected);

  saveConfig(configPath, config);

  return connected.filter((phoneProvider) => phoneAliases.some((phoneAlias) => phoneAlias['provider'] === phoneProvider['name']) === true).map((phoneProvider) => phoneProvider['name']);
}

/**
 * CLI - Commands - Phone Provider - Find Phone Provider.
 *
 * Looks up a phone provider by name and throws when it does not exist, so
 * every phone command reports a missing provider the same way.
 *
 * @param {Cli_Commands_PhoneProvider_FindPhoneProvider_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_FindPhoneProvider_Name}       name       - Name.
 *
 * @returns {Cli_Commands_PhoneProvider_FindPhoneProvider_Returns}
 *
 * @since 1.2.0
 */
function findPhoneProvider(configPath: Cli_Commands_PhoneProvider_FindPhoneProvider_ConfigPath, name: Cli_Commands_PhoneProvider_FindPhoneProvider_Name): Cli_Commands_PhoneProvider_FindPhoneProvider_Returns {
  const provider: Cli_Commands_PhoneProvider_FindPhoneProvider_Provider = listPhoneProviders(configPath).find((phoneProvider) => phoneProvider['name'] === name);

  if (provider === undefined) {
    throw new Error(`Phone provider "${name}" does not exist.`);
  }

  return provider;
}

/**
 * CLI - Commands - Phone Provider - Update Phone Provider.
 *
 * Updates a phone provider's name or credentials. Renaming a provider cascades
 * the new name to every phone alias referencing it, while preserving provider IDs.
 *
 * @param {Cli_Commands_PhoneProvider_UpdatePhoneProvider_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_PhoneProvider_UpdatePhoneProvider_Name}       name       - Name.
 * @param {Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates}    updates    - Updates.
 *
 * @returns {Cli_Commands_PhoneProvider_UpdatePhoneProvider_Returns}
 *
 * @since 1.3.0
 */
function updatePhoneProvider(configPath: Cli_Commands_PhoneProvider_UpdatePhoneProvider_ConfigPath, name: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Name, updates: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates): Cli_Commands_PhoneProvider_UpdatePhoneProvider_Returns {
  const config: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Config = configSchema.parse(loadConfig(configPath));
  const phoneProviders: Cli_Commands_PhoneProvider_UpdatePhoneProvider_PhoneProviders = config['phone_providers'] ?? [];
  const providerIndex: Cli_Commands_PhoneProvider_UpdatePhoneProvider_ProviderIndex = phoneProviders.findIndex((phoneProvider) => phoneProvider['name'] === name);
  const existingProvider: Cli_Commands_PhoneProvider_UpdatePhoneProvider_ExistingProvider = phoneProviders[providerIndex];

  if (providerIndex === -1 || existingProvider === undefined) {
    throw new Error(`Phone provider "${name}" does not exist.`);
  }

  const nextName: Cli_Commands_PhoneProvider_UpdatePhoneProvider_NextName = (updates['name'] !== undefined) ? updates['name'].trim() : existingProvider['name'];
  const candidate: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Candidate = {
    ...existingProvider,
    name: nextName,
  };

  if (existingProvider['type'] === 'telnyx') {
    if (updates['api_key'] !== undefined) {
      Reflect.set(candidate, 'api_key', updates['api_key'].trim());
    }

    if (updates['public_key'] !== undefined) {
      Reflect.set(candidate, 'public_key', updates['public_key'].trim());
    }

    if (updates['destination_countries'] === null) {
      Reflect.deleteProperty(candidate, 'destination_countries');
    } else if (updates['destination_countries'] !== undefined) {
      const destinationCountries: Cli_Commands_PhoneProvider_UpdatePhoneProvider_DestinationCountries = updates['destination_countries'].map((country) => country.trim().toUpperCase()).filter((country) => country !== '');

      if (destinationCountries.length === 0) {
        Reflect.deleteProperty(candidate, 'destination_countries');
      } else {
        Reflect.set(candidate, 'destination_countries', destinationCountries);
      }
    }

    if (updates['auth_id'] !== undefined) {
      Reflect.set(candidate, 'auth_id', updates['auth_id']);
    }

    if (updates['auth_token'] !== undefined) {
      Reflect.set(candidate, 'auth_token', updates['auth_token']);
    }
  } else {
    if (updates['auth_id'] !== undefined) {
      Reflect.set(candidate, 'auth_id', updates['auth_id'].trim());
    }

    if (updates['auth_token'] !== undefined) {
      Reflect.set(candidate, 'auth_token', updates['auth_token'].trim());
    }

    if (updates['api_key'] !== undefined) {
      Reflect.set(candidate, 'api_key', updates['api_key']);
    }

    if (updates['public_key'] !== undefined) {
      Reflect.set(candidate, 'public_key', updates['public_key']);
    }

    if (updates['destination_countries'] !== undefined) {
      Reflect.set(candidate, 'destination_countries', updates['destination_countries']);
    }
  }

  const parsed: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Parsed = phoneProviderSchema.parse(candidate);

  if (parsed['name'] !== existingProvider['name'] && phoneProviders.some((phoneProvider) => phoneProvider['name'] === parsed['name']) === true) {
    throw new Error(`Phone provider "${parsed['name']}" already exists.`);
  }

  phoneProviders.splice(providerIndex, 1, parsed);

  Reflect.set(config, 'phone_providers', phoneProviders);

  if (parsed['name'] !== existingProvider['name']) {
    for (const phoneAlias of config['phone_aliases'] ?? []) {
      if (phoneAlias['provider'] === existingProvider['name']) {
        Reflect.set(phoneAlias, 'provider', parsed['name']);
      }
    }
  }

  saveConfig(configPath, config);

  return parsed;
}

export {
  addPhoneProvider,
  checkPhoneProvider,
  connectPhoneProviders,
  findPhoneProvider,
  listPhoneProviders,
  removePhoneProvider,
  updatePhoneProvider,
};
