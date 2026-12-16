import { configSchema } from '../../lib/schema.js';
import { loadConfig, saveConfig } from './config-io.js';

import type {
  Cli_Commands_Settings_GetBaseDomain_BaseDomain,
  Cli_Commands_Settings_GetBaseDomain_Returns,
  Cli_Commands_Settings_GetBaseDomain_Settings,
  Cli_Commands_Settings_GetSettings_ConfigPath,
  Cli_Commands_Settings_GetSettings_Returns,
  Cli_Commands_Settings_UpdateSettings_Config,
  Cli_Commands_Settings_UpdateSettings_ConfigPath,
  Cli_Commands_Settings_UpdateSettings_Returns,
  Cli_Commands_Settings_UpdateSettings_UpdatedConfig,
  Cli_Commands_Settings_UpdateSettings_UpdatedSettings,
  Cli_Commands_Settings_UpdateSettings_Updates,
} from '../../types/cli/commands/settings.d.ts';

/**
 * CLI - Commands - Settings - Get Settings.
 *
 * Loads the configuration file and returns the settings object
 * so callers can inspect or display current values.
 *
 * @returns {Cli_Commands_Settings_GetSettings_Returns}
 *
 * @since 0.0.1
 */
function getSettings(configPath: Cli_Commands_Settings_GetSettings_ConfigPath): Cli_Commands_Settings_GetSettings_Returns {
  return configSchema.parse(loadConfig(configPath))['settings'];
}

/**
 * CLI - Commands - Settings - Get Base Domain.
 *
 * Returns the custom domain, or undefined when none is set, so every caller
 * treats an empty and an absent base domain the same: workers.dev mode.
 *
 * @param {Cli_Commands_Settings_GetBaseDomain_Settings} settings - Settings.
 *
 * @returns {Cli_Commands_Settings_GetBaseDomain_Returns}
 *
 * @since 1.3.0
 */
function getBaseDomain(settings: Cli_Commands_Settings_GetBaseDomain_Settings): Cli_Commands_Settings_GetBaseDomain_Returns {
  const baseDomain: Cli_Commands_Settings_GetBaseDomain_BaseDomain = settings['base_domain'];

  return (baseDomain === undefined || baseDomain === '') ? undefined : baseDomain;
}

/**
 * CLI - Commands - Settings - Update Settings.
 *
 * Merges partial setting updates into the current settings and persists the
 * result to the configuration file. An empty base domain removes the setting.
 *
 * @returns {Cli_Commands_Settings_UpdateSettings_Returns}
 *
 * @since 0.0.1
 */
function updateSettings(configPath: Cli_Commands_Settings_UpdateSettings_ConfigPath, updates: Cli_Commands_Settings_UpdateSettings_Updates): Cli_Commands_Settings_UpdateSettings_Returns {
  const config: Cli_Commands_Settings_UpdateSettings_Config = configSchema.parse(loadConfig(configPath));
  const updatedSettings: Cli_Commands_Settings_UpdateSettings_UpdatedSettings = {
    ...config['settings'],
    ...updates,
  };

  // An empty base domain clears the custom domain, so it is left out instead of saved as "".
  if (updatedSettings['base_domain'] === '') {
    Reflect.deleteProperty(updatedSettings, 'base_domain');
  }

  const updatedConfig: Cli_Commands_Settings_UpdateSettings_UpdatedConfig = configSchema.parse({
    ...config,
    settings: updatedSettings,
  });

  saveConfig(configPath, updatedConfig);

  return;
}

export {
  getBaseDomain,
  getSettings,
  updateSettings,
};
