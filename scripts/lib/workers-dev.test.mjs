import {
  describe, expect, it, vi,
} from 'vitest';

import { listAccounts, pickAccountId, readTailSettings } from './workers-dev.mjs';

/**
 * Lib - Workers Dev - Pick Account ID.
 *
 * Without a zone, the account comes from the token: a configured
 * CLOUDFLARE_ACCOUNT_ID first, else the only account it reaches.
 *
 * @since 0.0.0
 */
describe('pickAccountId', () => {
  const accountA = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
  const accountB = 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
  const accounts = [
    {
      id: accountA,
      name: 'Team A',
    },
    {
      id: accountB,
      name: 'Team \u001b[31mB',
    },
  ];

  it('uses the only account', () => {
    expect(pickAccountId(accounts.slice(0, 1), undefined)).toBe(accountA);

    return;
  });

  it('uses the configured account first, even when only one is reachable', () => {
    expect(pickAccountId(accounts, accountB.toUpperCase())).toBe(accountB);

    expect(() => pickAccountId(accounts.slice(0, 1), `${'c'.repeat(28)}ccc9`)).toThrow('CLOUDFLARE_ACCOUNT_ID ending in "ccc9" is not an account this API token can reach.');

    return;
  });

  it('explains what to set when it cannot choose', () => {
    expect(() => pickAccountId([], undefined)).toThrow('This API token can\'t reach any Cloudflare account.');

    expect(() => pickAccountId(accounts, undefined)).toThrow(`This API token can reach more than one Cloudflare account: Team A (${accountA}), Team [31mB (${accountB}). Add CLOUDFLARE_ACCOUNT_ID=<account-id> to the .env beside config.json to choose one.`);

    expect(() => pickAccountId(accounts, 'not-an-account-id')).toThrow('CLOUDFLARE_ACCOUNT_ID is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');

    return;
  });

  return;
});

/**
 * Lib - Workers Dev - List Accounts.
 *
 * Reads every page of the accounts the token reaches, stopping at the reported
 * page count or a short page, and gives up after 100 pages.
 *
 * @since 0.0.0
 */
describe('listAccounts', () => {
  it('reads every page and stops at the reported total', async () => {
    const page = Array.from({ length: 50 }, (_unused, index) => ({
      id: String(index).padStart(32, '0'),
      name: `Team ${String(index)}`,
    }));
    const fetcher = vi.fn(async (url) => Response.json({
      success: true,
      result: (String(url).includes('page=1&') === true) ? page : [page[0]],
      result_info: null,
    }));

    await expect(listAccounts('token', fetcher)).resolves.toHaveLength(51);

    expect(fetcher).toHaveBeenCalledTimes(2);

    const totalFetcher = vi.fn(async () => Response.json({
      success: true,
      result: page,
      result_info: { total_pages: 1 },
    }));

    await expect(listAccounts('token', totalFetcher)).resolves.toHaveLength(50);

    expect(totalFetcher).toHaveBeenCalledTimes(1);

    return;
  });

  it('stops on a refused request or a list that never ends', async () => {
    await expect(listAccounts('token', async () => Response.json({
      success: false,
      result: null,
    }, { status: 403 }))).rejects.toThrow('Failed to list the Cloudflare accounts this API token can reach.');

    await expect(listAccounts('token', async () => Response.json({
      success: true,
      result: Array.from({ length: 50 }, (_unused, index) => ({
        id: String(index).padStart(32, '0'),
        name: 'Team',
      })),
    }))).rejects.toThrow('Stopped listing Cloudflare accounts after 100 pages because the list did not end.');

    return;
  });

  return;
});

/**
 * Lib - Workers Dev - Read Tail Settings.
 *
 * The tail script needs a worker name; the base domain is optional, since a
 * Worker without one runs on workers.dev.
 *
 * @since 0.0.0
 */
describe('readTailSettings', () => {
  it('keeps the base domain only when it is set', () => {
    expect(readTailSettings({
      worker_name: 'mailmask',
      base_domain: 'mail.example.com',
    })).toEqual({
      workerName: 'mailmask',
      baseDomain: 'mail.example.com',
    });

    expect(readTailSettings({
      worker_name: 'mailmask',
      base_domain: '',
    })).toEqual({
      workerName: 'mailmask',
      baseDomain: undefined,
    });

    expect(readTailSettings({ worker_name: 'mailmask' })).toEqual({
      workerName: 'mailmask',
      baseDomain: undefined,
    });

    expect(readTailSettings({ base_domain: 'mail.example.com' })).toBeUndefined();

    expect(readTailSettings(undefined)).toBeUndefined();

    return;
  });

  return;
});
