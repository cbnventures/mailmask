import type { Lib_Schema_ConfigSchema, Lib_Schema_DestinationConfig } from '../../../lib/schema.d.ts';

/**
 * Tests - CLI - Commands - Destination.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Destination_TestConfigPath = string;

export type Tests_Cli_Commands_Destination_BaseConfig = { [Key in keyof Lib_Schema_ConfigSchema]: Lib_Schema_ConfigSchema[Key] };

/**
 * Tests - CLI - Commands - Destination - Destination Commands.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Destination_DestinationCommands_ConfigJson = string;

/**
 * Tests - CLI - Commands - Destination - Destination Commands - Clears Destination Phone When Unused And Supports Add And Remove.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Destination_DestinationCommands_ClearsDestinationPhoneWhenUnusedAndSupportsAddAndRemove_Returns = void;

/**
 * Tests - CLI - Commands - Destination - Destination Commands - Rejects Destination Phone Numbers That Collide With Any Phone Alias.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Destination_DestinationCommands_RejectsDestinationPhoneNumbersThatCollideWithAnyPhoneAlias_Returns = void;

/**
 * Tests - CLI - Commands - Destination - Destination Commands - Updates Destination And Cascades Name Changes.
 *
 * @since 1.3.0
 */
export type Tests_Cli_Commands_Destination_DestinationCommands_UpdatesDestinationAndCascadesNameChanges_Updated = { [Key in keyof Lib_Schema_DestinationConfig]: Lib_Schema_DestinationConfig[Key] };
