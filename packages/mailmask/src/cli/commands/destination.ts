import { normalizePhoneNumber } from '../../lib/phone.js';
import { configSchema, destinationSchema } from '../../lib/schema.js';
import { loadConfig, saveConfig } from './config-io.js';

import type {
  Cli_Commands_Destination_AddDestination_Config,
  Cli_Commands_Destination_AddDestination_ConfigPath,
  Cli_Commands_Destination_AddDestination_Destination,
  Cli_Commands_Destination_AddDestination_Parsed,
  Cli_Commands_Destination_AddDestination_Returns,
  Cli_Commands_Destination_ListDestinations_ConfigPath,
  Cli_Commands_Destination_ListDestinations_Returns,
  Cli_Commands_Destination_RemoveDestination_Config,
  Cli_Commands_Destination_RemoveDestination_ConfigPath,
  Cli_Commands_Destination_RemoveDestination_Filtered,
  Cli_Commands_Destination_RemoveDestination_Name,
  Cli_Commands_Destination_RemoveDestination_ReferencingAliases,
  Cli_Commands_Destination_RemoveDestination_Returns,
  Cli_Commands_Destination_SetDestinationPhone_Config,
  Cli_Commands_Destination_SetDestinationPhone_ConfigPath,
  Cli_Commands_Destination_SetDestinationPhone_Destination,
  Cli_Commands_Destination_SetDestinationPhone_Name,
  Cli_Commands_Destination_SetDestinationPhone_NormalizedPhone,
  Cli_Commands_Destination_SetDestinationPhone_Phone,
  Cli_Commands_Destination_SetDestinationPhone_PhoneAliases,
  Cli_Commands_Destination_SetDestinationPhone_Returns,
  Cli_Commands_Destination_UpdateDestination_Config,
  Cli_Commands_Destination_UpdateDestination_ConfigPath,
  Cli_Commands_Destination_UpdateDestination_DestinationIndex,
  Cli_Commands_Destination_UpdateDestination_Email,
  Cli_Commands_Destination_UpdateDestination_ExistingDestination,
  Cli_Commands_Destination_UpdateDestination_Name,
  Cli_Commands_Destination_UpdateDestination_NextName,
  Cli_Commands_Destination_UpdateDestination_Parsed,
  Cli_Commands_Destination_UpdateDestination_Phone,
  Cli_Commands_Destination_UpdateDestination_PhoneAliases,
  Cli_Commands_Destination_UpdateDestination_Returns,
  Cli_Commands_Destination_UpdateDestination_Updates,
} from '../../types/cli/commands/destination.d.ts';

/**
 * CLI - Commands - Destination - Add Destination.
 *
 * Registers a new destination inbox, with an optional real phone number for
 * phone aliases, after checking that the name and email are not already used.
 *
 * @param {Cli_Commands_Destination_AddDestination_ConfigPath}  configPath  - Config path.
 * @param {Cli_Commands_Destination_AddDestination_Destination} destination - Destination.
 *
 * @returns {Cli_Commands_Destination_AddDestination_Returns}
 *
 * @since 1.2.0
 */
function addDestination(configPath: Cli_Commands_Destination_AddDestination_ConfigPath, destination: Cli_Commands_Destination_AddDestination_Destination): Cli_Commands_Destination_AddDestination_Returns {
  const config: Cli_Commands_Destination_AddDestination_Config = configSchema.parse(loadConfig(configPath));
  const parsed: Cli_Commands_Destination_AddDestination_Parsed = destinationSchema.parse({
    name: destination['name'],
    email: destination['email'].trim().toLowerCase(),
    ...((destination['phone'] !== undefined) ? { phone: normalizePhoneNumber(destination['phone']) } : {}),
  });

  if (config['destinations'].some((existingDestination) => existingDestination['name'] === parsed['name']) === true) {
    throw new Error(`Destination "${parsed['name']}" already exists.`);
  }

  if (config['destinations'].some((existingDestination) => existingDestination['email'] === parsed['email']) === true) {
    throw new Error(`A destination for "${parsed['email']}" already exists.`);
  }

  config['destinations'].push(parsed);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Destination - List Destinations.
 *
 * Loads the configuration file and returns every destination
 * inbox so callers can display or reference them.
 *
 * @param {Cli_Commands_Destination_ListDestinations_ConfigPath} configPath - Config path.
 *
 * @returns {Cli_Commands_Destination_ListDestinations_Returns}
 *
 * @since 0.0.1
 */
function listDestinations(configPath: Cli_Commands_Destination_ListDestinations_ConfigPath): Cli_Commands_Destination_ListDestinations_Returns {
  return configSchema.parse(loadConfig(configPath))['destinations'];
}

/**
 * CLI - Commands - Destination - Remove Destination.
 *
 * Removes a destination by name. Refuses while any email or phone alias
 * still references it, so no alias is left without somewhere to forward.
 *
 * @param {Cli_Commands_Destination_RemoveDestination_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Destination_RemoveDestination_Name}       name       - Name.
 *
 * @returns {Cli_Commands_Destination_RemoveDestination_Returns}
 *
 * @since 1.2.0
 */
function removeDestination(configPath: Cli_Commands_Destination_RemoveDestination_ConfigPath, name: Cli_Commands_Destination_RemoveDestination_Name): Cli_Commands_Destination_RemoveDestination_Returns {
  const config: Cli_Commands_Destination_RemoveDestination_Config = configSchema.parse(loadConfig(configPath));
  const filtered: Cli_Commands_Destination_RemoveDestination_Filtered = config['destinations'].filter((destination) => destination['name'] !== name);

  if (filtered.length === config['destinations'].length) {
    throw new Error(`Destination "${name}" does not exist.`);
  }

  const referencingAliases: Cli_Commands_Destination_RemoveDestination_ReferencingAliases = [
    ...config['aliases'].filter((alias) => alias['destination'] === name).map((alias) => alias['address']),
    ...(config['phone_aliases'] ?? []).filter((phoneAlias) => phoneAlias['destination'] === name).map((phoneAlias) => phoneAlias['number']),
  ];

  if (referencingAliases.length > 0) {
    throw new Error(`Destination "${name}" is still used by: ${referencingAliases.join(', ')}.`);
  }

  Reflect.set(config, 'destinations', filtered);

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Destination - Set Destination Phone.
 *
 * Sets or clears the real phone number of a destination. Phone aliases forward
 * texts to this number, so clearing it is refused while one still uses it.
 *
 * @param {Cli_Commands_Destination_SetDestinationPhone_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Destination_SetDestinationPhone_Name}       name       - Name.
 * @param {Cli_Commands_Destination_SetDestinationPhone_Phone}      phone      - Phone.
 *
 * @returns {Cli_Commands_Destination_SetDestinationPhone_Returns}
 *
 * @since 1.2.0
 */
function setDestinationPhone(configPath: Cli_Commands_Destination_SetDestinationPhone_ConfigPath, name: Cli_Commands_Destination_SetDestinationPhone_Name, phone: Cli_Commands_Destination_SetDestinationPhone_Phone): Cli_Commands_Destination_SetDestinationPhone_Returns {
  const config: Cli_Commands_Destination_SetDestinationPhone_Config = configSchema.parse(loadConfig(configPath));
  const destination: Cli_Commands_Destination_SetDestinationPhone_Destination = config['destinations'].find((configDestination) => configDestination['name'] === name);

  if (destination === undefined) {
    throw new Error(`Destination "${name}" does not exist.`);
  }

  if (phone === undefined) {
    const phoneAliases: Cli_Commands_Destination_SetDestinationPhone_PhoneAliases = (config['phone_aliases'] ?? []).filter((phoneAlias) => phoneAlias['destination'] === name).map((phoneAlias) => phoneAlias['number']);

    if (phoneAliases.length > 0) {
      throw new Error(`Destination "${name}" still receives texts from: ${phoneAliases.join(', ')}.`);
    }

    Reflect.deleteProperty(destination, 'phone');
  } else {
    const normalizedPhone: Cli_Commands_Destination_SetDestinationPhone_NormalizedPhone = destinationSchema.shape['phone'].parse(normalizePhoneNumber(phone));

    if ((config['phone_aliases'] ?? []).some((phoneAlias) => phoneAlias['number'] === normalizedPhone) === true) {
      throw new Error(`"${normalizedPhone}" is already configured as a phone alias.`);
    }

    Reflect.set(destination, 'phone', normalizedPhone);
  }

  saveConfig(configPath, config);

  return;
}

/**
 * CLI - Commands - Destination - Update Destination.
 *
 * Updates a destination's name, email, or phone number. Renaming a destination
 * cascades the new name to every email and phone alias that forwards to it.
 *
 * @param {Cli_Commands_Destination_UpdateDestination_ConfigPath} configPath - Config path.
 * @param {Cli_Commands_Destination_UpdateDestination_Name}       name       - Name.
 * @param {Cli_Commands_Destination_UpdateDestination_Updates}    updates    - Updates.
 *
 * @returns {Cli_Commands_Destination_UpdateDestination_Returns}
 *
 * @since 1.3.0
 */
function updateDestination(configPath: Cli_Commands_Destination_UpdateDestination_ConfigPath, name: Cli_Commands_Destination_UpdateDestination_Name, updates: Cli_Commands_Destination_UpdateDestination_Updates): Cli_Commands_Destination_UpdateDestination_Returns {
  const config: Cli_Commands_Destination_UpdateDestination_Config = configSchema.parse(loadConfig(configPath));
  const destinationIndex: Cli_Commands_Destination_UpdateDestination_DestinationIndex = config['destinations'].findIndex((configDestination) => configDestination['name'] === name);
  const existingDestination: Cli_Commands_Destination_UpdateDestination_ExistingDestination = config['destinations'][destinationIndex];

  if (destinationIndex === -1 || existingDestination === undefined) {
    throw new Error(`Destination "${name}" does not exist.`);
  }

  const nextName: Cli_Commands_Destination_UpdateDestination_NextName = (updates['name'] !== undefined) ? updates['name'].trim() : existingDestination['name'];
  const email: Cli_Commands_Destination_UpdateDestination_Email = (updates['email'] !== undefined) ? updates['email'].trim().toLowerCase() : existingDestination['email'];
  let phone: Cli_Commands_Destination_UpdateDestination_Phone = existingDestination['phone'];

  if (
    updates['phone'] === null
    || (
      updates['phone'] !== undefined
      && updates['phone'].trim() === ''
    )
  ) {
    const phoneAliases: Cli_Commands_Destination_UpdateDestination_PhoneAliases = (config['phone_aliases'] ?? []).filter((phoneAlias) => phoneAlias['destination'] === name).map((phoneAlias) => phoneAlias['number']);

    if (phoneAliases.length > 0) {
      throw new Error(`Destination "${name}" still receives texts from: ${phoneAliases.join(', ')}.`);
    }

    phone = undefined;
  } else if (updates['phone'] !== undefined) {
    phone = normalizePhoneNumber(updates['phone']);

    if ((config['phone_aliases'] ?? []).some((phoneAlias) => phoneAlias['number'] === phone) === true) {
      throw new Error(`"${phone}" is already configured as a phone alias.`);
    }
  }

  const parsed: Cli_Commands_Destination_UpdateDestination_Parsed = destinationSchema.parse({
    name: nextName,
    email,
    ...((phone !== undefined) ? { phone } : {}),
  });

  if (parsed['name'] !== existingDestination['name'] && config['destinations'].some((configDestination) => configDestination['name'] === parsed['name']) === true) {
    throw new Error(`Destination "${parsed['name']}" already exists.`);
  }

  if (parsed['email'] !== existingDestination['email'] && config['destinations'].some((configDestination) => configDestination['email'] === parsed['email']) === true) {
    throw new Error(`A destination for "${parsed['email']}" already exists.`);
  }

  config['destinations'].splice(destinationIndex, 1, parsed);

  if (parsed['name'] !== existingDestination['name']) {
    for (const alias of config['aliases']) {
      if (alias['destination'] === existingDestination['name']) {
        Reflect.set(alias, 'destination', parsed['name']);
      }
    }

    for (const phoneAlias of config['phone_aliases'] ?? []) {
      if (phoneAlias['destination'] === existingDestination['name']) {
        Reflect.set(phoneAlias, 'destination', parsed['name']);
      }
    }
  }

  saveConfig(configPath, config);

  return parsed;
}

export {
  addDestination,
  listDestinations,
  removeDestination,
  setDestinationPhone,
  updateDestination,
};
