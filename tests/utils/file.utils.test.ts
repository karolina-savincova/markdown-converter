import { expect, test, describe, vi } from 'vitest';
import { rm, readFile } from 'node:fs/promises';
import { EOL } from 'node:os';

import { fileReader, saveFile } from '../../src/utils/index.ts';
import { existsSync } from 'node:fs';

describe('file utils', () => {
  const inputFilePath = './tests/test-data/test.md';
  const outputFilePath = './tests/test-data/output.html';

  describe('fileReader', () => {
    test('reads file', () => {
      const file = fileReader(inputFilePath);
      expect(file.trim().split(EOL)).toStrictEqual(['# Heading 1']);
    });

    test('throws error if the file does not exist', () => {
      expect(() => fileReader('./tests/test-data/test-file-3.md')).toThrow(
        expect.objectContaining({
          message: 'File does not exist',
        })
      );
    });
  });

  describe('saveFile', () => {
    test('saves html file', async () => {
      const outputFileData = ['<h1>Heading 1</h1>'];

      await rm(outputFilePath, { force: true });

      await vi
        .waitUntil(() => expect(existsSync(outputFilePath)).toBe(false), {
          timeout: 2000,
          interval: 100,
        })
        .then(() => saveFile(inputFilePath, outputFileData));

      await vi.waitUntil(() => expect(existsSync(outputFilePath)).toBe(true), {
        timeout: 2000,
        interval: 100,
      });

      const actualData = await readFile(outputFilePath, 'utf8');

      expect(actualData.trim().split(EOL)).toStrictEqual(outputFileData);

      await rm(outputFilePath, { force: true });
    });
  });
});
