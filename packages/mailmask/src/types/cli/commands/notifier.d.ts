import type { Lib_Schema_ConfigSchema, Lib_Schema_NotifierConfig } from '../../lib/schema.d.ts';
import type { Shared_NotificationRequest } from '../../shared.d.ts';

/**
 * CLI - Commands - Notifier.
 *
 * @since 1.3.0
 */
export type Cli_Commands_Notifier_MutableNotifierFields = Map<string, Set<string>>;

export type Cli_Commands_Notifier_ClearableNotifierFields = Map<string, Set<string>>;

/**
 * CLI - Commands - Notifier - Add Notifier.
 *
 * @since 1.0.0
 */
export type Cli_Commands_Notifier_AddNotifier_ConfigPath = string;

export type Cli_Commands_Notifier_AddNotifier_Notifier = Lib_Schema_NotifierConfig;

export type Cli_Commands_Notifier_AddNotifier_Returns = void;

export type Cli_Commands_Notifier_AddNotifier_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_Notifier_AddNotifier_Parsed = Lib_Schema_NotifierConfig & {};

/**
 * CLI - Commands - Notifier - List Notifiers.
 *
 * @since 0.0.1
 */
export type Cli_Commands_Notifier_ListNotifiers_ConfigPath = string;

export type Cli_Commands_Notifier_ListNotifiers_Returns = Array<Lib_Schema_NotifierConfig>;

/**
 * CLI - Commands - Notifier - Remove Notifier.
 *
 * @since 0.0.1
 */
export type Cli_Commands_Notifier_RemoveNotifier_ConfigPath = string;

export type Cli_Commands_Notifier_RemoveNotifier_Name = string;

export type Cli_Commands_Notifier_RemoveNotifier_Returns = void;

export type Cli_Commands_Notifier_RemoveNotifier_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_Notifier_RemoveNotifier_Filtered = Array<Lib_Schema_NotifierConfig>;

/**
 * CLI - Commands - Notifier - Test Notifier.
 *
 * @since 1.0.0
 */
export type Cli_Commands_Notifier_TestNotifier_ConfigPath = string;

export type Cli_Commands_Notifier_TestNotifier_Name = string;

export type Cli_Commands_Notifier_TestNotifier_Returns = Promise<void>;

export type Cli_Commands_Notifier_TestNotifier_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_Notifier_TestNotifier_Notifier = Lib_Schema_NotifierConfig | undefined;

export type Cli_Commands_Notifier_TestNotifier_Request = Shared_NotificationRequest | undefined;

export type Cli_Commands_Notifier_TestNotifier_Controller = AbortController;

export type Cli_Commands_Notifier_TestNotifier_TimeoutId = ReturnType<typeof setTimeout>;

export type Cli_Commands_Notifier_TestNotifier_Response = Response;

/**
 * CLI - Commands - Notifier - Update Notifier.
 *
 * @since 1.3.0
 */
export type Cli_Commands_Notifier_UpdateNotifier_ConfigPath = string;

export type Cli_Commands_Notifier_UpdateNotifier_Name = string;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Name = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Url = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Urls = string | null | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_WebhookUrl = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_From = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_To = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Token = string | null | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_HomeserverUrl = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_RoomId = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_AccessToken = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Server = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_Topic = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_UserKey = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_AppToken = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_BotToken = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates_ChatId = string | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Updates = {
  name?: Cli_Commands_Notifier_UpdateNotifier_Updates_Name;
  url?: Cli_Commands_Notifier_UpdateNotifier_Updates_Url;
  urls?: Cli_Commands_Notifier_UpdateNotifier_Updates_Urls;
  webhook_url?: Cli_Commands_Notifier_UpdateNotifier_Updates_WebhookUrl;
  from?: Cli_Commands_Notifier_UpdateNotifier_Updates_From;
  to?: Cli_Commands_Notifier_UpdateNotifier_Updates_To;
  token?: Cli_Commands_Notifier_UpdateNotifier_Updates_Token;
  homeserver_url?: Cli_Commands_Notifier_UpdateNotifier_Updates_HomeserverUrl;
  room_id?: Cli_Commands_Notifier_UpdateNotifier_Updates_RoomId;
  access_token?: Cli_Commands_Notifier_UpdateNotifier_Updates_AccessToken;
  server?: Cli_Commands_Notifier_UpdateNotifier_Updates_Server;
  topic?: Cli_Commands_Notifier_UpdateNotifier_Updates_Topic;
  user_key?: Cli_Commands_Notifier_UpdateNotifier_Updates_UserKey;
  app_token?: Cli_Commands_Notifier_UpdateNotifier_Updates_AppToken;
  bot_token?: Cli_Commands_Notifier_UpdateNotifier_Updates_BotToken;
  chat_id?: Cli_Commands_Notifier_UpdateNotifier_Updates_ChatId;
};

export type Cli_Commands_Notifier_UpdateNotifier_Returns = Lib_Schema_NotifierConfig & {};

export type Cli_Commands_Notifier_UpdateNotifier_Config = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

export type Cli_Commands_Notifier_UpdateNotifier_NotifierIndex = number;

export type Cli_Commands_Notifier_UpdateNotifier_ExistingNotifier = Lib_Schema_NotifierConfig | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_AllowedKeys = Set<string>;

export type Cli_Commands_Notifier_UpdateNotifier_ClearableKeys = Set<string>;

export type Cli_Commands_Notifier_UpdateNotifier_Candidate = Record<string, unknown>;

export type Cli_Commands_Notifier_UpdateNotifier_Value = string | null | undefined;

export type Cli_Commands_Notifier_UpdateNotifier_Trimmed = string;

export type Cli_Commands_Notifier_UpdateNotifier_Parsed = Lib_Schema_NotifierConfig & {};
