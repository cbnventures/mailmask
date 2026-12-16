import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import {
  formatAliasAddress,
  formatAliasChoice,
  formatAliasIdentifier,
  formatErrorMessage,
  formatPhoneAliasChoice,
  suggestChoices,
} from '../../../cli/menu/formatters.js';

import type {
  Tests_Cli_Menu_Formatters_MenuFormatters_FiltersChoicesByCaseInsensitiveSubstring_Choices,
  Tests_Cli_Menu_Formatters_MenuFormatters_FormatsAliasAndPhoneAliasPickerChoicesWithLabels_Now,
  Tests_Cli_Menu_Formatters_MenuFormatters_FormatsZodAndStandardErrorsCleanly_Parsed,
} from '../../../types/tests/cli/menu/formatters.test.d.ts';

/**
 * Tests - CLI - Menu - Formatters - Menu Formatters.
 *
 * @since 1.3.0
 */
describe('menu formatters', () => {
  it('formats alias and phone alias picker choices with labels', () => {
    const now: Tests_Cli_Menu_Formatters_MenuFormatters_FormatsAliasAndPhoneAliasPickerChoicesWithLabels_Now = Date.parse('2026-10-24T00:00:00.000Z');

    expect(formatAliasChoice({
      address: 'shop',
      destination: 'personal',
      label: 'Online Shopping',
      enabled: true,
    }, 'example.com', now)).toBe('shop@example.com -> personal [active]  Online Shopping');

    expect(formatAliasChoice({
      address: 'plain',
      destination: 'personal',
      enabled: false,
    }, 'example.com', now)).toBe('plain@example.com -> personal [disabled]');

    expect(formatAliasChoice({
      address: 'shop',
      destination: 'personal',
      enabled: true,
    }, undefined, now)).toBe('shop -> personal [active]');

    expect(formatAliasAddress('shop', 'example.com')).toBe('shop@example.com');

    expect(formatAliasAddress('shop', undefined)).toBe('shop');

    expect(formatPhoneAliasChoice({
      number: '+15550100100',
      provider: 'telnyx',
      destination: 'personal',
      label: 'Food delivery',
      enabled: true,
    }, now)).toBe('+15550100100 -> personal [active]  Food delivery');

    expect(formatPhoneAliasChoice({
      number: '+15550100101',
      provider: 'telnyx',
      destination: 'personal',
      enabled: false,
    }, now)).toBe('+15550100101 -> personal [disabled]');

    expect(formatAliasIdentifier('shop', 'Online Shopping')).toBe('"shop" (Online Shopping)');

    expect(formatAliasIdentifier('shop', undefined)).toBe('"shop"');

    return;
  });

  it('filters choices by case-insensitive substring', async () => {
    const choices: Tests_Cli_Menu_Formatters_MenuFormatters_FiltersChoicesByCaseInsensitiveSubstring_Choices = [
      {
        title: 'shop@example.com -> personal [active]  Rakuten Shopping',
        value: 'shop',
      },
      {
        title: 'app@example.com -> work [active]  App Store',
        value: 'app',
      },
    ];

    expect(await suggestChoices('rakuten', choices)).toStrictEqual([choices[0]]);

    expect(await suggestChoices('STORE', choices)).toStrictEqual([choices[1]]);

    expect(await suggestChoices('   ', choices)).toStrictEqual(choices);

    return;
  });

  it('formats zod and standard errors cleanly', () => {
    const parsed: Tests_Cli_Menu_Formatters_MenuFormatters_FormatsZodAndStandardErrorsCleanly_Parsed = z.object({
      name: z.string().min(1, { message: 'Name is required' }),
      url: z.url({ message: 'URL must be valid' }),
    }).safeParse({
      name: '',
      url: 'not-a-url',
    });

    expect(parsed['success']).toBe(false);

    if (parsed['success'] === false) {
      expect(formatErrorMessage(parsed['error'])).toBe('Name is required; URL must be valid');
    }

    expect(formatErrorMessage(new Error('Plain failure'))).toBe('Plain failure');

    expect(formatErrorMessage('string failure')).toBe('string failure');

    return;
  });

  return;
});
