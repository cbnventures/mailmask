import { createHmac } from 'node:crypto';

import {
  afterEach, describe, expect, it, vi,
} from 'vitest';

import { Runner as PlivoAdapter } from '../../lib/plivo.js';

import type {
  Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_FetchSpy,
  Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_RequestBody,
  Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_FetchSpy,
  Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_RequestBody,
  Tests_Lib_Plivo_CheckCredentials_ReadsTheAccountAndReportsARejectedAuthPair_FetchSpy,
  Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_ApplicationBody,
  Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_Connected,
  Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_FetchSpy,
  Tests_Lib_Plivo_ConnectNumbers_ReportsApplicationAndNumberLinkFailures_FetchSpy,
  Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_Connected,
  Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_FetchSpy,
  Tests_Lib_Plivo_InboundBody,
  Tests_Lib_Plivo_Nonce,
  Tests_Lib_Plivo_ParseInboundMessage_DefaultsToSMSAndSkipsMissingTextAndEmptyMedia_Message,
  Tests_Lib_Plivo_ParseInboundMessage_ReadsFormFieldsAndOrdersMediaByNumber_Message,
  Tests_Lib_Plivo_Provider,
  Tests_Lib_Plivo_ReleaseNumber_ChecksAndReleasesNumbersWithoutThePlus_FetchSpy,
  Tests_Lib_Plivo_ReleaseNumber_ReportsFailedLookupsAndFailedReleases_FetchSpy,
  Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_FetchSpy,
  Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_Numbers,
  Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_RequestUrl,
  Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_FetchSpy,
  Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_RequestUrl,
  Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_FetchSpy,
  Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestBody,
  Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestInit,
  Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_FetchSpy,
  Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_RequestBody,
  Tests_Lib_Plivo_SendMessage_ReportsATextThatPlivoRefuses_Message,
  Tests_Lib_Plivo_SignString_Returns,
  Tests_Lib_Plivo_SignString_Value,
  Tests_Lib_Plivo_VerifyWebhook_AcceptsAnyOfSeveralCommaSeparatedSignatures_Signature,
  Tests_Lib_Plivo_VerifyWebhook_AcceptsTheV3SignatureOverTheURLSortedFieldsAndNonce_SignedString,
  Tests_Lib_Plivo_VerifyWebhook_RefusesProvidersThatAreNotPlivoAccounts_TelnyxProvider,
  Tests_Lib_Plivo_VerifyWebhook_RefusesTheWebhookWhenTheSigningKeyCannotBeImported_ImportKeySpy,
  Tests_Lib_Plivo_VerifyWebhook_RefusesWrongTokensTamperedFieldsAndMissingHeaders_Signature,
  Tests_Lib_Plivo_VerifyWebhook_SignsRepeatedQueryAndFormFieldsInSortedOrder_Signature,
  Tests_Lib_Plivo_VerifyWebhook_SignsTheBareURLWhenTheWebhookHasNoFields_Signature,
  Tests_Lib_Plivo_WebhookUrl,
} from '../../types/tests/lib/plivo.test.d.ts';

afterEach(() => {
  vi.restoreAllMocks();

  return;
});

const provider: Tests_Lib_Plivo_Provider = {
  type: 'plivo',
  name: 'plivo',
  auth_id: 'MATESTONLY0000000000',
  auth_token: 'test-auth-token-only',
};

const webhookUrl: Tests_Lib_Plivo_WebhookUrl = 'https://mail.example.com/phone/plivo/messages';

const nonce: Tests_Lib_Plivo_Nonce = '05429567804466091622';

const inboundBody: Tests_Lib_Plivo_InboundBody = 'From=15550100200&To=15550100100&Text=Your+code+is+123456&Type=mms&MessageUUID=message-1&Media10=https%3A%2F%2Fmedia.example.com%2F11.jpg&Media2=https%3A%2F%2Fmedia.example.com%2F3.jpg&Media0=https%3A%2F%2Fmedia.example.com%2F1.jpg';

/**
 * Tests - Lib - Plivo - Sign String.
 *
 * Signs a string the way Plivo does, with Node's own HMAC, so the adapter is
 * checked against an independent implementation.
 *
 * @param {Tests_Lib_Plivo_SignString_Value} value - Value.
 *
 * @returns {Tests_Lib_Plivo_SignString_Returns}
 *
 * @since 1.2.0
 */
function signString(value: Tests_Lib_Plivo_SignString_Value): Tests_Lib_Plivo_SignString_Returns {
  return createHmac('sha256', provider['auth_token']).update(value).digest('base64');
}

/**
 * Tests - Lib - Plivo - Verify Webhook.
 *
 * @since 1.2.0
 */
describe('verifyWebhook', () => {
  it('accepts the V3 signature over the URL sorted fields and nonce', async () => {
    const signedString: Tests_Lib_Plivo_VerifyWebhook_AcceptsTheV3SignatureOverTheURLSortedFieldsAndNonce_SignedString = [
      `${webhookUrl}?`,
      'From15550100200',
      'Media0https://media.example.com/1.jpg',
      'Media10https://media.example.com/11.jpg',
      'Media2https://media.example.com/3.jpg',
      'MessageUUIDmessage-1',
      'TextYour code is 123456',
      'To15550100100',
      'Typemms',
      `.${nonce}`,
    ].join('');

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': signString(signedString),
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: inboundBody,
    })).resolves.toBe(true);

    return;
  });

  it('accepts any of several comma separated signatures', async () => {
    const signature: Tests_Lib_Plivo_VerifyWebhook_AcceptsAnyOfSeveralCommaSeparatedSignatures_Signature = signString(`${webhookUrl}?a=1&b=2.FromX.${nonce}`);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: `${webhookUrl}?b=2&a=1`,
      headers: new Headers({
        'x-plivo-signature-v3': `old-signature,${signature}`,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=X',
    })).resolves.toBe(true);

    return;
  });

  it('refuses wrong tokens tampered fields and missing headers', async () => {
    const signature: Tests_Lib_Plivo_VerifyWebhook_RefusesWrongTokensTamperedFieldsAndMissingHeaders_Signature = signString(`${webhookUrl}?FromX.${nonce}`);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': signature,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=X',
    })).resolves.toBe(true);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': signature,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=Y',
    })).resolves.toBe(false);

    await expect(PlivoAdapter.verifyWebhook({
      ...provider,
      auth_token: 'another-token',
    }, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': signature,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=X',
    })).resolves.toBe(false);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({ 'x-plivo-signature-v3': signature }),
      body: 'From=X',
    })).resolves.toBe(false);

    return;
  });

  it('signs repeated query and form fields in sorted order', async () => {
    const signature: Tests_Lib_Plivo_VerifyWebhook_SignsRepeatedQueryAndFormFieldsInSortedOrder_Signature = signString(`${webhookUrl}?a=1&a=1&a=2&b=0.FromXFromY.${nonce}`);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: `${webhookUrl}?b=0&a=2&a=1&a=1`,
      headers: new Headers({
        'x-plivo-signature-v3': signature,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=Y&From=X',
    })).resolves.toBe(true);

    return;
  });

  it('signs the bare URL when the webhook has no fields', async () => {
    const signature: Tests_Lib_Plivo_VerifyWebhook_SignsTheBareURLWhenTheWebhookHasNoFields_Signature = signString(`${webhookUrl}.${nonce}`);

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': signature,
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: '',
    })).resolves.toBe(true);

    return;
  });

  it('refuses the webhook when the signing key cannot be imported', async () => {
    // eslint-disable-next-line n/no-unsupported-features/node-builtins -- Web Crypto is a stable global in Node.js 22 and in Workers.
    const importKeySpy: Tests_Lib_Plivo_VerifyWebhook_RefusesTheWebhookWhenTheSigningKeyCannotBeImported_ImportKeySpy = vi.spyOn(crypto.subtle, 'importKey').mockRejectedValue(new Error('Key import failed.'));

    await expect(PlivoAdapter.verifyWebhook(provider, {
      url: webhookUrl,
      headers: new Headers({
        'x-plivo-signature-v3': 'signature',
        'x-plivo-signature-v3-nonce': nonce,
      }),
      body: 'From=X',
    })).resolves.toBe(false);

    expect(importKeySpy).toHaveBeenCalledOnce();

    return;
  });

  it('refuses providers that are not Plivo accounts', async () => {
    const telnyxProvider: Tests_Lib_Plivo_VerifyWebhook_RefusesProvidersThatAreNotPlivoAccounts_TelnyxProvider = {
      type: 'telnyx',
      name: 'telnyx',
      api_key: 'KEYTESTONLY',
      public_key: 'cHVibGljLWtleQ==',
    };

    await expect(PlivoAdapter.verifyWebhook(telnyxProvider, {
      url: webhookUrl,
      headers: new Headers(),
      body: '',
    })).rejects.toThrow('Phone provider "telnyx" is not a Plivo account.');

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Parse Inbound Message.
 *
 * @since 1.2.0
 */
describe('parseInboundMessage', () => {
  it('reads form fields and orders media by number', () => {
    const message: Tests_Lib_Plivo_ParseInboundMessage_ReadsFormFieldsAndOrdersMediaByNumber_Message = PlivoAdapter.parseInboundMessage({
      url: webhookUrl,
      headers: new Headers(),
      body: inboundBody,
    });

    expect(message).toEqual({
      messageId: 'message-1',
      from: '+15550100200',
      to: ['+15550100100'],
      text: 'Your code is 123456',
      mediaUrls: [
        'https://media.example.com/1.jpg',
        'https://media.example.com/3.jpg',
        'https://media.example.com/11.jpg',
      ],
    });

    expect(PlivoAdapter.parseInboundMessage({
      url: webhookUrl,
      headers: new Headers(),
      body: 'From=15550100200&To=15550100100&Type=whatsapp&MessageUUID=message-2',
    })).toBeUndefined();

    expect(PlivoAdapter.parseInboundMessage({
      url: webhookUrl,
      headers: new Headers(),
      body: 'To=15550100100',
    })).toBeUndefined();

    return;
  });

  it('defaults to SMS and skips missing text and empty media', () => {
    const message: Tests_Lib_Plivo_ParseInboundMessage_DefaultsToSMSAndSkipsMissingTextAndEmptyMedia_Message = PlivoAdapter.parseInboundMessage({
      url: webhookUrl,
      headers: new Headers(),
      body: 'From=15550100200&To=15550100100&MessageUUID=message-3&Media0=',
    });

    expect(message).toEqual({
      messageId: 'message-3',
      from: '+15550100200',
      to: ['+15550100100'],
      text: '',
      mediaUrls: [],
    });

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Send Message.
 *
 * @since 1.2.0
 */
describe('sendMessage', () => {
  it('posts an MMS with basic auth', async () => {
    const fetchSpy: Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"message_uuid":["sent-1"]}', { status: 202 }));

    await PlivoAdapter.sendMessage(provider, {
      from: '+15550100100',
      to: '+15550100300',
      text: 'From +15550100200: hello',
      mediaUrls: ['https://media.example.com/1.jpg'],
    });

    const requestInit: Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestInit = fetchSpy.mock.calls[0]![1];
    const requestBody: Tests_Lib_Plivo_SendMessage_PostsAnMMSWithBasicAuth_RequestBody = JSON.parse(String(requestInit!['body']));

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/Message/');

    expect(new Headers(requestInit!['headers']).get('Authorization')).toBe(`Basic ${Buffer.from('MATESTONLY0000000000:test-auth-token-only').toString('base64')}`);

    expect(requestBody).toEqual({
      src: '15550100100',
      dst: '15550100300',
      text: 'From +15550100200: hello',
      log: false,
      type: 'mms',
      media_urls: ['https://media.example.com/1.jpg'],
    });

    return;
  });

  it('posts a plain SMS without media fields', async () => {
    const fetchSpy: Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"message_uuid":["sent-2"]}', { status: 202 }));

    await PlivoAdapter.sendMessage(provider, {
      from: '+15550100100',
      to: '+15550100300',
      text: 'hello',
      mediaUrls: [],
    });

    const requestBody: Tests_Lib_Plivo_SendMessage_PostsAPlainSMSWithoutMediaFields_RequestBody = JSON.parse(String(fetchSpy.mock.calls[0]![1]!['body']));

    expect(requestBody).toEqual({
      src: '15550100100',
      dst: '15550100300',
      text: 'hello',
      log: false,
    });

    return;
  });

  it('reports a text that Plivo refuses', async () => {
    const message: Tests_Lib_Plivo_SendMessage_ReportsATextThatPlivoRefuses_Message = {
      from: '+15550100100',
      to: '+15550100300',
      text: 'hello',
      mediaUrls: [],
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"error":"invalid dst"}', { status: 400 }));

    await expect(PlivoAdapter.sendMessage(provider, message)).rejects.toThrow('Plivo refused the text (HTTP 400).');

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Check Credentials.
 *
 * @since 1.2.0
 */
describe('checkCredentials', () => {
  it('reads the account and reports a rejected auth pair', async () => {
    const fetchSpy: Tests_Lib_Plivo_CheckCredentials_ReadsTheAccountAndReportsARejectedAuthPair_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"auth_id":"MATESTONLY0000000000"}', { status: 200 }));

    await expect(PlivoAdapter.checkCredentials(provider)).resolves.toBeUndefined();

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/');

    expect(fetchSpy.mock.calls[0]![1]!['method']).toBe('GET');

    fetchSpy.mockImplementation(async () => new Response('{"error":"authentication failed"}', { status: 401 }));

    await expect(PlivoAdapter.checkCredentials(provider)).rejects.toThrow('Plivo rejected the auth ID and auth token for "plivo" (HTTP 401).');

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Search Numbers.
 *
 * @since 1.2.0
 */
describe('searchNumbers', () => {
  it('searches SMS numbers in an area code and lists their features', async () => {
    const fetchSpy: Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({
      objects: [
        {
          number: '15550100400',
          sms_enabled: true,
          mms_enabled: false,
          voice_enabled: true,
        },
        { number: '15550100500' },
      ],
    }), { status: 200 }));
    const numbers: Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_Numbers = await PlivoAdapter.searchNumbers(provider, {
      countryCode: 'US',
      areaCode: '555',
      limit: 50,
    });
    const requestUrl: Tests_Lib_Plivo_SearchNumbers_SearchesSMSNumbersInAnAreaCodeAndListsTheirFeatures_RequestUrl = new URL(String(fetchSpy.mock.calls[0]![0]));

    expect(numbers).toEqual([
      {
        number: '+15550100400',
        features: [
          'sms',
          'voice',
        ],
      },
      {
        number: '+15550100500',
        features: [],
      },
    ]);

    expect(requestUrl.pathname).toBe('/v1/Account/MATESTONLY0000000000/PhoneNumber/');

    expect(requestUrl.searchParams.get('country_iso')).toBe('US');

    expect(requestUrl.searchParams.get('services')).toBe('sms');

    expect(requestUrl.searchParams.get('pattern')).toBe('555');

    // Plivo returns at most 20 numbers per search.
    expect(requestUrl.searchParams.get('limit')).toBe('20');

    return;
  });

  it('searches without an area code and reports a failed search', async () => {
    const fetchSpy: Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"objects":[]}', { status: 200 }));

    await expect(PlivoAdapter.searchNumbers(provider, {
      countryCode: 'CA',
      areaCode: undefined,
      limit: 5,
    })).resolves.toEqual([]);

    const requestUrl: Tests_Lib_Plivo_SearchNumbers_SearchesWithoutAnAreaCodeAndReportsAFailedSearch_RequestUrl = new URL(String(fetchSpy.mock.calls[0]![0]));

    expect(requestUrl.searchParams.has('pattern')).toBe(false);

    expect(requestUrl.searchParams.get('limit')).toBe('5');

    fetchSpy.mockImplementation(async () => new Response('{"error":"server error"}', { status: 500 }));

    await expect(PlivoAdapter.searchNumbers(provider, {
      countryCode: 'CA',
      areaCode: undefined,
      limit: 5,
    })).rejects.toThrow('Plivo number search failed (HTTP 500).');

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Buy Number.
 *
 * @since 1.2.0
 */
describe('buyNumber', () => {
  it('rents the number on the saved application and returns its status', async () => {
    const fetchSpy: Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_FetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({
      numbers: [{
        number: '15550100400',
        status: 'pending',
      }],
      status: 'pending',
    }), { status: 201 }));

    await expect(PlivoAdapter.buyNumber({
      ...provider,
      application_id: 'application-1',
    }, '+15550100400')).resolves.toBe('pending');

    const requestBody: Tests_Lib_Plivo_BuyNumber_RentsTheNumberOnTheSavedApplicationAndReturnsItsStatus_RequestBody = JSON.parse(String(fetchSpy.mock.calls[0]![1]!['body']));

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/PhoneNumber/15550100400/');

    expect(requestBody).toEqual({ app_id: 'application-1' });

    return;
  });

  it('treats a rental without a status as fulfilled and reports a failed rental', async () => {
    const fetchSpy: Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{}', { status: 201 }));

    await expect(PlivoAdapter.buyNumber(provider, '+15550100400')).resolves.toBe('fulfilled');

    const requestBody: Tests_Lib_Plivo_BuyNumber_TreatsARentalWithoutAStatusAsFulfilledAndReportsAFailedRental_RequestBody = JSON.parse(String(fetchSpy.mock.calls[0]![1]!['body']));

    expect(requestBody).toEqual({});

    fetchSpy.mockImplementation(async () => new Response('{"error":"number not available"}', { status: 400 }));

    await expect(PlivoAdapter.buyNumber(provider, '+15550100400')).rejects.toThrow('Plivo could not rent "+15550100400" (HTTP 400).');

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Release Number.
 *
 * @since 1.2.0
 */
describe('releaseNumber', () => {
  it('checks and releases numbers without the plus', async () => {
    const fetchSpy: Tests_Lib_Plivo_ReleaseNumber_ChecksAndReleasesNumbersWithoutThePlus_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      if (init !== undefined && init['method'] === 'DELETE') {
        return new Response(null, { status: 204 });
      }

      if (String(input).includes('15550100999') === true) {
        return new Response('{"error":"not found"}', { status: 404 });
      }

      return new Response('{"number":"15550100100"}', { status: 200 });
    });

    await expect(PlivoAdapter.ownsNumber(provider, '+15550100100')).resolves.toBe(true);

    await expect(PlivoAdapter.ownsNumber(provider, '+15550100999')).resolves.toBe(false);

    await PlivoAdapter.releaseNumber(provider, '+15550100100');

    expect(fetchSpy.mock.calls.at(-1)![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/Number/15550100100/');

    expect(fetchSpy.mock.calls.at(-1)![1]!['method']).toBe('DELETE');

    return;
  });

  it('reports failed lookups and failed releases', async () => {
    const fetchSpy: Tests_Lib_Plivo_ReleaseNumber_ReportsFailedLookupsAndFailedReleases_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"error":"server error"}', { status: 500 }));

    // Only a 404 means the number is not on the account. Other failures must not read as "not owned".
    await expect(PlivoAdapter.ownsNumber(provider, '+15550100100')).rejects.toThrow('Plivo could not look up "+15550100100" (HTTP 500).');

    await expect(PlivoAdapter.releaseNumber(provider, '+15550100100')).rejects.toThrow('Plivo could not release "+15550100100" (HTTP 500).');

    expect(fetchSpy.mock.calls.map((call) => call[1]!['method'])).toEqual([
      'GET',
      'DELETE',
    ]);

    return;
  });

  return;
});

/**
 * Tests - Lib - Plivo - Connect Numbers.
 *
 * @since 1.2.0
 */
describe('connectNumbers', () => {
  it('creates the application and links every number', async () => {
    const fetchSpy: Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"app_id":"application-1"}', { status: 201 }));
    const connected: Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_Connected = await PlivoAdapter.connectNumbers(provider, ['+15550100100'], 'https://mail.example.com');
    const applicationBody: Tests_Lib_Plivo_ConnectNumbers_CreatesTheApplicationAndLinksEveryNumber_ApplicationBody = JSON.parse(String(fetchSpy.mock.calls[0]![1]!['body']));

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/Application/');

    expect(applicationBody['message_url']).toBe('https://mail.example.com/phone/plivo/messages');

    expect(applicationBody['answer_url']).toBe('https://mail.example.com/phone/plivo/messages');

    expect(applicationBody['log_incoming_messages']).toBe(false);

    expect(fetchSpy.mock.calls[1]![0]).toBe('https://api.plivo.com/v1/Account/MATESTONLY0000000000/Number/15550100100/');

    expect(connected).toEqual({
      ...provider,
      application_id: 'application-1',
    });

    return;
  });

  it('updates the saved application instead of creating another', async () => {
    const fetchSpy: Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"message":"changed"}', { status: 202 }));
    const connected: Tests_Lib_Plivo_ConnectNumbers_UpdatesTheSavedApplicationInsteadOfCreatingAnother_Connected = await PlivoAdapter.connectNumbers({
      ...provider,
      application_id: 'application-1',
    }, [
      '+15550100100',
      '+15550100200',
    ], 'https://mail.example.com');

    expect(fetchSpy.mock.calls.map((call) => String(call[0]))).toEqual([
      'https://api.plivo.com/v1/Account/MATESTONLY0000000000/Application/application-1/',
      'https://api.plivo.com/v1/Account/MATESTONLY0000000000/Number/15550100100/',
      'https://api.plivo.com/v1/Account/MATESTONLY0000000000/Number/15550100200/',
    ]);

    expect(connected).toEqual({
      ...provider,
      application_id: 'application-1',
    });

    return;
  });

  it('reports application and number link failures', async () => {
    const fetchSpy: Tests_Lib_Plivo_ConnectNumbers_ReportsApplicationAndNumberLinkFailures_FetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('{"error":"invalid"}', { status: 400 }));

    await expect(PlivoAdapter.connectNumbers(provider, ['+15550100100'], 'https://mail.example.com')).rejects.toThrow('Plivo could not create the application for "plivo" (HTTP 400).');

    await expect(PlivoAdapter.connectNumbers({
      ...provider,
      application_id: 'application-1',
    }, ['+15550100100'], 'https://mail.example.com')).rejects.toThrow('Plivo could not update the application for "plivo" (HTTP 400).');

    fetchSpy.mockImplementation(async (input) => {
      if (String(input).endsWith('/Number/15550100200/') === true) {
        return new Response('{"error":"not found"}', { status: 404 });
      }

      return new Response('{}', { status: 202 });
    });

    await expect(PlivoAdapter.connectNumbers({
      ...provider,
      application_id: 'application-1',
    }, [
      '+15550100100',
      '+15550100200',
    ], 'https://mail.example.com')).rejects.toThrow('Plivo could not link "+15550100200" to the application (HTTP 404).');

    return;
  });

  return;
});
