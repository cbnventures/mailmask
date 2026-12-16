import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { writePrivateFile } from './private-file.mjs';

/**
 * Lib - Private File - Private File.
 *
 * The bundled config.json copy holds provider keys and notifier tokens, so it is written in
 * one step and readable only by its owner.
 *
 * @since 0.0.0
 */
describe('Private file', () => {
  let tempRoot = '';

  beforeEach(() => {
    tempRoot = mkdtempSync(join(tmpdir(), 'mailmask-private-file-test-'));

    return;
  });

  afterEach(() => {
    rmSync(tempRoot, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('writes the file with 0600 and replaces a wider one', () => {
    const filePath = join(tempRoot, 'config.json');

    writeFileSync(filePath, 'old', { mode: parseInt('644', 8) });

    writePrivateFile(filePath, '{"aliases":[]}\n');

    expect(readFileSync(filePath, 'utf-8')).toBe('{"aliases":[]}\n');

    if (process.platform !== 'win32') {
      expect(statSync(filePath).mode.toString(8).slice(-3)).toBe('600');
    }

    expect(readdirSync(tempRoot)).toEqual(['config.json']);

    return;
  });

  return;
});
