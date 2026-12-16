/**
 * Lib - Regex - Alias Address.
 *
 * Validates the local part of an alias address. Lowercase alphanumeric
 * characters, dots, hyphens, and underscores are allowed, but the address
 * cannot start or end with a separator.
 *
 * @since 0.0.1
 */
const LIB_REGEX_ALIAS_ADDRESS = /^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$/;

/**
 * Lib - Regex - Angle Address.
 *
 * Captures the address inside the angle brackets of a mail header such as
 * "Shop News <news@shop.example>", the part a reply should go to.
 *
 * @since 1.2.0
 */
const LIB_REGEX_ANGLE_ADDRESS = /<([^<>\s]+@[^<>\s]+)>/;

/**
 * Lib - Regex - Base Domain.
 *
 * Validates a fully qualified domain name with at least two labels,
 * each composed of lowercase alphanumeric characters and inner hyphens.
 *
 * @since 0.0.1
 */
const LIB_REGEX_BASE_DOMAIN = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;

/**
 * Lib - Regex - Cloudflare Account ID.
 *
 * Matches a Cloudflare account ID, which is 32 hexadecimal characters. Used to
 * check account IDs from the API and from CLOUDFLARE_ACCOUNT_ID before use.
 *
 * @since 1.3.0
 */
const LIB_REGEX_CLOUDFLARE_ACCOUNT_ID = /^[0-9a-fA-F]{32}$/;

/**
 * Lib - Regex - Control Character.
 *
 * Matches one C0 control (U+0000 to U+001F), DEL (U+007F), or C1 control
 * (U+0080 to U+009F) character, which a terminal may act on when printed.
 *
 * @since 1.3.0
 */
const LIB_REGEX_CONTROL_CHARACTER = /[\u0000-\u001f\u007f-\u009f]/;

/**
 * Lib - Regex - Country Code.
 *
 * Validates a two-letter ISO 3166-1 country code in capitals, the form Telnyx
 * takes for the countries a messaging profile may text.
 *
 * @since 1.2.0
 */
const LIB_REGEX_COUNTRY_CODE = /^[A-Z]{2}$/;

/**
 * Lib - Regex - Destination Name.
 *
 * Validates the short name used to reference a destination inbox
 * from aliases and settings (lowercase alphanumeric and hyphens).
 *
 * @since 0.0.1
 */
const LIB_REGEX_DESTINATION_NAME = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

/**
 * Lib - Regex - DNS Label.
 *
 * Matches one DNS label (1 to 63 letters, digits, or inner hyphens). Used to
 * check the workers.dev subdomain before it goes into a URL or a message.
 *
 * @since 1.3.0
 */
const LIB_REGEX_DNS_LABEL = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

/**
 * Lib - Regex - Duration.
 *
 * Matches a relative duration such as "30m", "12h", "7d", or "4w"
 * used when setting an alias expiry from the command line.
 *
 * @since 0.0.1
 */
const LIB_REGEX_DURATION = /^(\d+)([mhdw])$/;

/**
 * Lib - Regex - Email Address.
 *
 * Loose structural check for a single email address. Mailbox
 * verification is left to Cloudflare Email Routing.
 *
 * @since 0.0.1
 */
const LIB_REGEX_EMAIL_ADDRESS = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Lib - Regex - Env Key Line.
 *
 * Matches one trimmed KEY=value line of a .env file the way Nova's Bootstrap.loadEnv
 * does, capturing the key and the raw value. Comment lines, "export KEY=value" lines,
 * and lowercase keys never match.
 *
 * @since 1.3.0
 */
const LIB_REGEX_ENV_KEY_LINE = /^([A-Z_][A-Z0-9_]*)=([\s\S]*)$/;

/**
 * Lib - Regex - Env Temp File.
 *
 * Matches only the temporary file names that writeFileAtomically gives config.json
 * and .env, plus the older "..env" name, so a sweep of leftovers never removes a file
 * someone else made.
 *
 * @since 1.3.0
 */
const LIB_REGEX_ENV_TEMP_FILE = /^(?:\.config\.json|\.env|\.\.env)\.[0-9a-f]{12}\.tmp$/;

/**
 * Lib - Regex - Line Break.
 *
 * Splits file content on LF or CRLF line endings, so a .env saved on
 * Windows reads the same as one saved anywhere else.
 *
 * @since 1.3.0
 */
const LIB_REGEX_LINE_BREAK = /\r?\n/;

/**
 * Lib - Regex - Node Env Key.
 *
 * Matches Node.js settings such as NODE_OPTIONS, which a worker .env is
 * not allowed to set because they change how every Node.js process runs.
 *
 * @since 1.3.0
 */
const LIB_REGEX_NODE_ENV_KEY = /^NODE_/;

/**
 * Lib - Regex - Phone Digits.
 *
 * Matches a value made only of digits, so a number Plivo sends without
 * a "+" can be told apart from a sender name.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_DIGITS = /^[0-9]+$/;

/**
 * Lib - Regex - Phone Media Key.
 *
 * Matches the numbered media fields ("Media0", "Media1") that Plivo adds to an
 * inbound MMS webhook, capturing the index so media keep their order.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_MEDIA_KEY = /^Media([0-9]+)$/;

/**
 * Lib - Regex - Phone Number.
 *
 * Validates a phone number in E.164 form: a plus sign, a country code that
 * does not start with zero, and up to fifteen digits in total.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_NUMBER = /^\+[1-9][0-9]{6,14}$/;

/**
 * Lib - Regex - Phone Number Separators.
 *
 * Matches the spaces, dots, dashes, and parentheses people type inside phone
 * numbers, so "+1 (555) 010-0100" can be read as "+15550100100".
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_NUMBER_SEPARATORS = /[\s().-]/;

/**
 * Lib - Regex - Phone Sender Pattern.
 *
 * Validates a sender rule for a phone alias: a number, a short code, or a sender
 * name such as "ACME", optionally ending in "*" to match everything it starts.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_SENDER_PATTERN = /^[^\s*]([^*]*[^\s*])?\*?$/;

/**
 * Lib - Regex - Phone Outbound Text.
 *
 * Matches a text sent from a destination phone to its phone alias that starts
 * with the number to text and a colon, capturing the number and the message.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_OUTBOUND_TEXT = /^\s*(\+?[0-9][0-9\s().-]{1,20}[0-9])\s*:\s*([\s\S]*)$/;

/**
 * Lib - Regex - Phone Webhook Path.
 *
 * Matches the Worker path that phone providers post texts to, capturing the
 * provider name.
 *
 * @since 1.2.0
 */
const LIB_REGEX_PHONE_WEBHOOK_PATH = /^\/phone\/([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\/messages$/;

/**
 * Lib - Regex - Sender Pattern.
 *
 * Validates a sender rule, either a full address ("news@shop.com")
 * or a whole-domain wildcard ("*@shop.com").
 *
 * @since 0.0.1
 */
const LIB_REGEX_SENDER_PATTERN = /^(\*|[^\s@*]+)@[^\s@*]+\.[^\s@*]+$/;

/**
 * Lib - Regex - Worker Name.
 *
 * Validates a Cloudflare Worker script name: lowercase alphanumeric
 * characters and hyphens, not starting or ending with a hyphen.
 *
 * @since 0.0.1
 */
const LIB_REGEX_WORKER_NAME = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;

export {
  LIB_REGEX_ALIAS_ADDRESS,
  LIB_REGEX_ANGLE_ADDRESS,
  LIB_REGEX_BASE_DOMAIN,
  LIB_REGEX_CLOUDFLARE_ACCOUNT_ID,
  LIB_REGEX_CONTROL_CHARACTER,
  LIB_REGEX_COUNTRY_CODE,
  LIB_REGEX_DESTINATION_NAME,
  LIB_REGEX_DNS_LABEL,
  LIB_REGEX_DURATION,
  LIB_REGEX_EMAIL_ADDRESS,
  LIB_REGEX_ENV_KEY_LINE,
  LIB_REGEX_ENV_TEMP_FILE,
  LIB_REGEX_LINE_BREAK,
  LIB_REGEX_NODE_ENV_KEY,
  LIB_REGEX_PHONE_DIGITS,
  LIB_REGEX_PHONE_MEDIA_KEY,
  LIB_REGEX_PHONE_NUMBER,
  LIB_REGEX_PHONE_NUMBER_SEPARATORS,
  LIB_REGEX_PHONE_OUTBOUND_TEXT,
  LIB_REGEX_PHONE_SENDER_PATTERN,
  LIB_REGEX_PHONE_WEBHOOK_PATH,
  LIB_REGEX_SENDER_PATTERN,
  LIB_REGEX_WORKER_NAME,
};
