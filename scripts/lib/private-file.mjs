import { randomBytes } from 'node:crypto';
import {
  chmodSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join } from 'node:path';

/**
 * Lib - Private File - Write Private File.
 *
 * Replaces a file in one step: the content goes to a temporary file readable only by its
 * owner, which is then renamed over the target, so a file holding tokens is never half
 * written or readable by others.
 *
 * @param {string} filePath - File path.
 * @param {string} content  - Content.
 *
 * @returns {void}
 *
 * @since 0.0.0
 */
export function writePrivateFile(filePath, content) {
  const temporaryPath = join(dirname(filePath), `.${basename(filePath)}.${randomBytes(6).toString('hex')}.tmp`);

  try {
    writeFileSync(temporaryPath, content, {
      mode: parseInt('600', 8),
      flag: 'wx',
    });

    // The mode above is narrowed by the umask only, never widened, but chmod makes it exact.
    chmodSync(temporaryPath, parseInt('600', 8));

    renameSync(temporaryPath, filePath);
  } catch (error) {
    rmSync(temporaryPath, { force: true });

    throw error;
  }

  return;
}
