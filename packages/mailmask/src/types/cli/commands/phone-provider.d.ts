import type {
  Lib_Schema_ConfigSchema,
  Lib_Schema_PhoneAliasConfig,
  Lib_Schema_PhoneProviderConfig,
} from '../../lib/schema.d.ts';

/**
 * CLI - Commands - Phone Provider - Add Phone Provider.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_AddPhoneProvider_ConfigPath = string;

export type Cli_Commands_PhoneProvider_AddPhoneProvider_Provider = Lib_Schema_PhoneProviderConfig;

export type Cli_Commands_PhoneProvider_AddPhoneProvider_Returns = void;

export type Cli_Commands_PhoneProvider_AddPhoneProvider_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_PhoneProvider_AddPhoneProvider_Parsed = Lib_Schema_PhoneProviderConfig & {};

export type Cli_Commands_PhoneProvider_AddPhoneProvider_PhoneProviders = Array<Lib_Schema_PhoneProviderConfig>;

/**
 * CLI - Commands - Phone Provider - Check Phone Provider.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_CheckPhoneProvider_ConfigPath = string;

export type Cli_Commands_PhoneProvider_CheckPhoneProvider_Name = string;

export type Cli_Commands_PhoneProvider_CheckPhoneProvider_Returns = Promise<void>;

export type Cli_Commands_PhoneProvider_CheckPhoneProvider_Provider = Lib_Schema_PhoneProviderConfig & {};

/**
 * CLI - Commands - Phone Provider - Connect Phone Providers.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_ConfigPath = string;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_BaseUrl = string;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_Returns = Promise<string[]>;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_PhoneAliases = Array<Lib_Schema_PhoneAliasConfig>;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_Connected = Array<Lib_Schema_PhoneProviderConfig>;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_Number = string;

export type Cli_Commands_PhoneProvider_ConnectPhoneProviders_Numbers = Cli_Commands_PhoneProvider_ConnectPhoneProviders_Number[];

/**
 * CLI - Commands - Phone Provider - Find Phone Provider.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_FindPhoneProvider_ConfigPath = string;

export type Cli_Commands_PhoneProvider_FindPhoneProvider_Name = string;

export type Cli_Commands_PhoneProvider_FindPhoneProvider_Returns = Lib_Schema_PhoneProviderConfig & {};

export type Cli_Commands_PhoneProvider_FindPhoneProvider_Provider = Lib_Schema_PhoneProviderConfig | undefined;

/**
 * CLI - Commands - Phone Provider - List Phone Providers.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_ListPhoneProviders_ConfigPath = string;

export type Cli_Commands_PhoneProvider_ListPhoneProviders_Returns = Array<Lib_Schema_PhoneProviderConfig>;

/**
 * CLI - Commands - Phone Provider - Remove Phone Provider.
 *
 * @since 1.2.0
 */
export type Cli_Commands_PhoneProvider_RemovePhoneProvider_ConfigPath = string;

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_Name = string;

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_Returns = void;

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_PhoneProviders = Array<Lib_Schema_PhoneProviderConfig>;

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_Filtered = Array<Lib_Schema_PhoneProviderConfig>;

export type Cli_Commands_PhoneProvider_RemovePhoneProvider_ReferencingNumbers = string[];

/**
 * CLI - Commands - Phone Provider - Update Phone Provider.
 *
 * @since 1.3.0
 */
export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_ConfigPath = string;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Name = string;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_Name = string | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_ApiKey = string | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_PublicKey = string | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_DestinationCountry = string;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_DestinationCountries = Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_DestinationCountry[] | null | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_AuthId = string | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_AuthToken = string | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates = {
  name?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_Name;
  api_key?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_ApiKey;
  public_key?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_PublicKey;
  destination_countries?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_DestinationCountries;
  auth_id?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_AuthId;
  auth_token?: Cli_Commands_PhoneProvider_UpdatePhoneProvider_Updates_AuthToken;
};

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Returns = Lib_Schema_PhoneProviderConfig & {};

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_PhoneProviders = Array<Lib_Schema_PhoneProviderConfig>;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_ProviderIndex = number;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_ExistingProvider = Lib_Schema_PhoneProviderConfig | undefined;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_NextName = string;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Candidate = Record<string, unknown>;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_DestinationCountry = string;

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_DestinationCountries = Cli_Commands_PhoneProvider_UpdatePhoneProvider_DestinationCountry[];

export type Cli_Commands_PhoneProvider_UpdatePhoneProvider_Parsed = Lib_Schema_PhoneProviderConfig & {};
