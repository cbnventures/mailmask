import type { Lib_Schema_ConfigSchema, Lib_Schema_SettingsConfig } from '../../../lib/schema.d.ts';

/**
 * Tests - CLI - Commands - Generate.
 *
 * @since 0.0.1
 */
export type Tests_Cli_Commands_Generate_OutputDir = string;

export type Tests_Cli_Commands_Generate_SampleConfigPath = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Limits The Binding To Notifier Addresses Without Sending From Aliases.
 *
 * @since 1.2.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_LimitsTheBindingToNotifierAddressesWithoutSendingFromAliases_ConfigPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_LimitsTheBindingToNotifierAddressesWithoutSendingFromAliases_SampleConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_LimitsTheBindingToNotifierAddressesWithoutSendingFromAliases_Toml = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Points Main At The Bundled Entry And Disables Public Urls.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_PointsMainAtTheBundledEntryAndDisablesPublicUrls_OutputPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_PointsMainAtTheBundledEntryAndDisablesPublicUrls_Toml = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Resolves The Worker Import From A Symlinked Config Folder.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ResolvesTheWorkerImportFromASymlinkedConfigFolder_RealDir = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ResolvesTheWorkerImportFromASymlinkedConfigFolder_LinkedDir = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ResolvesTheWorkerImportFromASymlinkedConfigFolder_BundleDir = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ResolvesTheWorkerImportFromASymlinkedConfigFolder_EntryLines = string[];

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ResolvesTheWorkerImportFromASymlinkedConfigFolder_ImportPath = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Serves The Workers Dev Address Without A Custom Domain.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ServesTheWorkersDevAddressWithoutACustomDomain_ConfigPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ServesTheWorkersDevAddressWithoutACustomDomain_SampleConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ServesTheWorkersDevAddressWithoutACustomDomain_Settings = { [Key in keyof Lib_Schema_SettingsConfig]: Lib_Schema_SettingsConfig[Key] };

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_ServesTheWorkersDevAddressWithoutACustomDomain_Toml = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Writes Next To The Config File By Default.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesNextToTheConfigFileByDefault_ConfigPath = string;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Writes The Bundled Config Readable Only By Its Owner.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheBundledConfigReadableOnlyByItsOwner_BundleDir = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheBundledConfigReadableOnlyByItsOwner_BundleConfigPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheBundledConfigReadableOnlyByItsOwner_PreviousInode = number;

/**
 * Tests - CLI - Commands - Generate - Generate Wrangler Toml - Writes The Config And An Entry That Imports The Worker.
 *
 * @since 1.0.0
 */
export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_OutputPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_BundleDir = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_BundledConfig = unknown;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_ExpectedConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_Entry = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_WorkerPath = string;

export type Tests_Cli_Commands_Generate_GenerateWranglerToml_WritesTheConfigAndAnEntryThatImportsTheWorker_ExpectedImport = string;
