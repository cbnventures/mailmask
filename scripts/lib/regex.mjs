/**
 * Lib - Regex - Pattern Cloudflare Account ID.
 *
 * Matches a Cloudflare account ID, which is 32 hexadecimal characters, so a
 * malformed CLOUDFLARE_ACCOUNT_ID is refused before any API call.
 *
 * @since 0.0.0
 */
export const PATTERN_CLOUDFLARE_ACCOUNT_ID = /^[0-9a-fA-F]{32}$/;

/**
 * Lib - Regex - Pattern Control Character.
 *
 * Matches one C0 control, DEL, or C1 control character, which a terminal may
 * act on when an account name from the API is printed.
 *
 * @since 0.0.0
 */
export const PATTERN_CONTROL_CHARACTER = /[\u0000-\u001f\u007f-\u009f]/;

/**
 * Lib - Regex - Pattern Env Line.
 *
 * Matches one trimmed KEY=value line of a .env file the way Nova's Bootstrap.loadEnv
 * does, capturing the key and the raw value. Comment lines, "export KEY=value" lines,
 * and look-alike keys such as OLD_CLOUDFLARE_API_TOKEN keep their own key or never match.
 *
 * @since 0.0.0
 */
export const PATTERN_ENV_LINE = /^([A-Z_][A-Z0-9_]*)=([\s\S]*)$/;

/**
 * Lib - Regex - Pattern Line Break.
 *
 * Matches an LF or CRLF line break so streamed wrangler output splits into
 * clean lines whichever line endings the platform writes.
 *
 * @since 0.0.0
 */
export const PATTERN_LINE_BREAK = /\r?\n/;

/**
 * Lib - Regex - Pattern Plain Command Argument.
 *
 * Matches a command argument made only of word characters and the flag, path,
 * and name punctuation that the Windows command shell reads literally.
 *
 * @since 0.0.0
 */
export const PATTERN_PLAIN_COMMAND_ARGUMENT = /^[\w./:=@-]+$/;
