import { randomUUID } from 'node:crypto';
import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach, beforeEach, describe, expect, it,
} from 'vitest';

import { listAliases } from '../../../cli/commands/alias.js';
import {
  addDestination,
  listDestinations,
  removeDestination,
  setDestinationPhone,
  updateDestination,
} from '../../../cli/commands/destination.js';
import { listPhoneAliases } from '../../../cli/commands/phone-alias.js';

import type {
  Tests_Cli_Commands_Destination_BaseConfig,
  Tests_Cli_Commands_Destination_DestinationCommands_ConfigJson,
  Tests_Cli_Commands_Destination_DestinationCommands_UpdatesDestinationAndCascadesNameChanges_Updated,
  Tests_Cli_Commands_Destination_TestConfigPath,
} from '../../../types/tests/cli/commands/destination.test.d.ts';

const testConfigPath: Tests_Cli_Commands_Destination_TestConfigPath = join(tmpdir(), `mailmask-test-destination-${randomUUID()}.json`);

const baseConfig: Tests_Cli_Commands_Destination_BaseConfig = {
  destinations: [
    {
      name: 'personal',
      email: 'me@inbox.test',
      phone: '+15550100300',
    },
    {
      name: 'work',
      email: 'work@inbox.test',
    },
  ],
  aliases: [{
    address: 'shop',
    destination: 'personal',
    label: 'Shop',
    enabled: true,
  }],
  phone_providers: [{
    type: 'telnyx',
    name: 'telnyx',
    api_key: 'KEY_TEST_ONLY',
    public_key: 'cHVibGljLWtleS1wbGFjZWhvbGRlci0zMi1ieXRlcyE=',
  }],
  phone_aliases: [{
    number: '+15550100100',
    provider: 'telnyx',
    destination: 'personal',
    label: 'Delivery',
    enabled: true,
  }],
  notifiers: [],
  settings: {
    worker_name: 'mailmask',
    base_domain: 'mail.example.com',
    subaddressing: true,
    add_alias_headers: true,
  },
};

/**
 * Tests - CLI - Commands - Destination - Destination Commands.
 *
 * @since 1.3.0
 */
describe('destination commands', () => {
  beforeEach(() => {
    const configJson: Tests_Cli_Commands_Destination_DestinationCommands_ConfigJson = JSON.stringify(baseConfig, null, 2);

    writeFileSync(testConfigPath, configJson);

    return;
  });

  afterEach(() => {
    if (existsSync(testConfigPath) === true) {
      unlinkSync(testConfigPath);
    }

    return;
  });

  it('updates destination and cascades name changes', () => {
    const updated: Tests_Cli_Commands_Destination_DestinationCommands_UpdatesDestinationAndCascadesNameChanges_Updated = updateDestination(testConfigPath, 'personal', {
      name: 'primary',
      email: 'Primary@Inbox.Test',
      phone: '+1 (555) 010-0399',
    });

    expect(updated).toStrictEqual({
      name: 'primary',
      email: 'primary@inbox.test',
      phone: '+15550100399',
    });

    expect(listDestinations(testConfigPath)[0]).toStrictEqual(updated);

    expect(listAliases(testConfigPath)[0]!['destination']).toBe('primary');

    expect(listPhoneAliases(testConfigPath)[0]!['destination']).toBe('primary');

    expect(() => updateDestination(testConfigPath, 'primary', { phone: null })).toThrow('still receives texts from: +15550100100');

    expect(() => updateDestination(testConfigPath, 'primary', { phone: '+15550100100' })).toThrow('phone alias');

    expect(() => updateDestination(testConfigPath, 'primary', { name: 'work' })).toThrow('already exists');

    expect(() => updateDestination(testConfigPath, 'primary', { email: 'work@inbox.test' })).toThrow('already exists');

    expect(() => updateDestination(testConfigPath, 'missing', { name: 'other' })).toThrow('does not exist');

    return;
  });

  it('clears destination phone when unused and supports add and remove', () => {
    addDestination(testConfigPath, {
      name: 'spare',
      email: 'spare@inbox.test',
      phone: '+15550100400',
    });

    updateDestination(testConfigPath, 'spare', { phone: null });

    expect(listDestinations(testConfigPath).find((destination) => destination['name'] === 'spare')!['phone']).toBeUndefined();

    setDestinationPhone(testConfigPath, 'spare', '+15550100401');

    expect(listDestinations(testConfigPath).find((destination) => destination['name'] === 'spare')!['phone']).toBe('+15550100401');

    removeDestination(testConfigPath, 'spare');

    expect(listDestinations(testConfigPath).some((destination) => destination['name'] === 'spare')).toBe(false);

    return;
  });

  it('rejects destination phone numbers that collide with any phone alias', () => {
    expect(() => updateDestination(testConfigPath, 'work', { phone: '+15550100100' })).toThrow('phone alias');

    expect(() => setDestinationPhone(testConfigPath, 'work', '+15550100100')).toThrow('phone alias');

    return;
  });

  return;
});
