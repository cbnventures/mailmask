import type { Lib_Item_LegacyRootConfigEntries } from '../types/lib/item.d.ts';

/**
 * Lib - Item - App Name.
 *
 * Application identifier used for resolving the XDG
 * config directory and environment file paths.
 *
 * @since 0.0.1
 */
const APP_NAME = 'mailmask';

/**
 * Lib - Item - Config File Name.
 *
 * Standard gitignored configuration filename stored in the working directory,
 * XDG root config folder, or named per-worker XDG subfolders.
 *
 * @since 1.3.0
 */
const CONFIG_FILE_NAME = 'config.json';

/**
 * Lib - Item - Default Worker Folder.
 *
 * Default named XDG worker subdirectory used when seeding first-run configs
 * or migrating legacy un-namespaced root files.
 *
 * @since 1.3.0
 */
const DEFAULT_WORKER_FOLDER = 'default';

/**
 * Lib - Item - Legacy Root Config Entries.
 *
 * Root-level files and directories moved into a named worker subdirectory
 * when migrating legacy un-namespaced XDG configurations.
 *
 * @since 1.3.0
 */
const legacyRootConfigEntries: Lib_Item_LegacyRootConfigEntries = [
  CONFIG_FILE_NAME,
  '.env',
  'wrangler.toml',
  '.wrangler',
];

/**
 * Lib - Item - Worker Folder Name Rule.
 *
 * The plain-words rule shown whenever a worker folder name is rejected, so every
 * command and menu explains it the same way.
 *
 * @since 1.3.0
 */
const workerFolderNameRule = 'Use 1 to 64 lowercase letters, digits, hyphens, or underscores, starting with a letter or digit. Windows reserved names such as "con" or "nul" aren\'t allowed.';

export {
  APP_NAME,
  CONFIG_FILE_NAME,
  DEFAULT_WORKER_FOLDER,
  legacyRootConfigEntries,
  workerFolderNameRule,
};
