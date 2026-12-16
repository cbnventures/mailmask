import { PATTERN_CLOUDFLARE_ACCOUNT_ID, PATTERN_CONTROL_CHARACTER } from './regex.mjs';

/**
 * Lib - Workers Dev - Account.
 *
 * One Cloudflare account the API token reaches, as the accounts list returns
 * it, with its ID and display name.
 *
 * @typedef {{ id: string, name: string }} Account
 *
 * @since 0.0.0
 */

/**
 * Lib - Workers Dev - Tail Settings.
 *
 * The worker name and optional base domain the tail script reads from a
 * config.json; no base domain means the Worker runs on workers.dev.
 *
 * @typedef {{ workerName: string, baseDomain: string | undefined }} TailSettings
 *
 * @since 0.0.0
 */

/**
 * Lib - Workers Dev - Cloudflare API Base.
 *
 * Base URL of the Cloudflare v4 API the account list is read from when a Worker
 * runs on workers.dev and has no zone to name its account.
 *
 * @since 0.0.0
 */
const CLOUDFLARE_API_BASE = 'https://api.cloudflare.com/client/v4';

/**
 * Lib - Workers Dev - Accounts Page Size.
 *
 * Accounts asked for on each page, so a short page tells the list has ended
 * when Cloudflare doesn't report the page count.
 *
 * @since 0.0.0
 */
const ACCOUNTS_PAGE_SIZE = 50;

/**
 * Lib - Workers Dev - Accounts Max Pages.
 *
 * Most pages read, so a list that never reports its end stops with an error
 * instead of running forever.
 *
 * @since 0.0.0
 */
const ACCOUNTS_MAX_PAGES = 100;

/**
 * Lib - Workers Dev - Describe Accounts.
 *
 * Lists accounts as "Name (id)" with control characters removed, so an error can
 * say which accounts the token reaches and which ID to set.
 *
 * @param {Account[]} accounts - Accounts.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
function describeAccounts(accounts) {
  return accounts.map((account) => `${Array.from(account['name']).filter((character) => PATTERN_CONTROL_CHARACTER.test(character) === false).join('')} (${account['id']})`).join(', ');
}

/**
 * Lib - Workers Dev - List Accounts.
 *
 * Reads every page of the Cloudflare accounts the token reaches, stopping at the
 * reported page count or a short page, and gives up after 100 pages.
 *
 * @param {string}       token   - Token.
 * @param {typeof fetch} fetcher - Fetcher.
 *
 * @returns {Promise<Account[]>}
 *
 * @since 0.0.0
 */
export async function listAccounts(token, fetcher = fetch) {
  const accounts = /** @type {Account[]} */ ([]);

  let page = 1;
  let hasMore = true;

  while (hasMore === true) {
    if (page > ACCOUNTS_MAX_PAGES) {
      throw new Error(`Stopped listing Cloudflare accounts after ${String(ACCOUNTS_MAX_PAGES)} pages because the list did not end.`);
    }

    const response = await fetcher(`${CLOUDFLARE_API_BASE}/accounts?page=${String(page)}&per_page=${String(ACCOUNTS_PAGE_SIZE)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = /** @type {{ success: boolean, result: unknown, result_info?: { total_pages?: number } | null }} */ (await response.json());

    if (data['success'] !== true || Array.isArray(data['result']) === false) {
      throw new Error('Failed to list the Cloudflare accounts this API token can reach.');
    }

    const pageAccounts = /** @type {Account[]} */ (data['result']);
    const totalPages = (data['result_info'] !== undefined && data['result_info'] !== null) ? data['result_info']['total_pages'] : undefined;

    accounts.push(...pageAccounts);

    hasMore = (totalPages !== undefined) ? page < totalPages : pageAccounts.length >= ACCOUNTS_PAGE_SIZE;
    page += 1;
  }

  return accounts;
}

/**
 * Lib - Workers Dev - Pick Account ID.
 *
 * Chooses the account when there is no zone to read it from: a configured
 * CLOUDFLARE_ACCOUNT_ID the token reaches, else the only account it reaches.
 *
 * @param {Account[]}          accounts    - Accounts.
 * @param {string | undefined} preferredId - Preferred id.
 *
 * @returns {string}
 *
 * @since 0.0.0
 */
export function pickAccountId(accounts, preferredId) {
  if (accounts.length === 0) {
    throw new Error('This API token can\'t reach any Cloudflare account.');
  }

  // A configured account wins, even when the token reaches only one account. Never echo a malformed value.
  if (preferredId !== undefined) {
    if (PATTERN_CLOUDFLARE_ACCOUNT_ID.test(preferredId) === false) {
      throw new Error('CLOUDFLARE_ACCOUNT_ID is not a valid account ID. An account ID is 32 characters long and uses only 0-9 and a-f.');
    }

    const preferredAccount = accounts.find((account) => account['id'].toLowerCase() === preferredId.toLowerCase());

    if (preferredAccount === undefined) {
      throw new Error(`CLOUDFLARE_ACCOUNT_ID ending in "${preferredId.slice(-4)}" is not an account this API token can reach.`);
    }

    return preferredAccount['id'];
  }

  const onlyAccount = (accounts.length === 1) ? accounts[0] : undefined;

  if (onlyAccount !== undefined) {
    return onlyAccount['id'];
  }

  throw new Error(`This API token can reach more than one Cloudflare account: ${describeAccounts(accounts)}. Add CLOUDFLARE_ACCOUNT_ID=<account-id> to the .env beside config.json to choose one.`);
}

/**
 * Lib - Workers Dev - Read Tail Settings.
 *
 * Reads the worker name the tail script needs and the optional base domain, which
 * is undefined when empty or absent because that Worker runs on workers.dev.
 *
 * @param {unknown} settings - Settings.
 *
 * @returns {TailSettings | undefined}
 *
 * @since 0.0.0
 */
export function readTailSettings(settings) {
  if (typeof settings !== 'object' || settings === null) {
    return undefined;
  }

  const workerName = Reflect.get(settings, 'worker_name');
  const baseDomain = Reflect.get(settings, 'base_domain');

  if (typeof workerName !== 'string' || workerName === '') {
    return undefined;
  }

  return {
    workerName,
    baseDomain: (typeof baseDomain === 'string' && baseDomain !== '') ? baseDomain : undefined,
  };
}
