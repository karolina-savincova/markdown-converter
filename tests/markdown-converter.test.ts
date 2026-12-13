import { expect, test, describe, vi } from 'vitest';
import { EOL } from 'node:os';
import { rm, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

import { markdownConverter } from '../src/markdown-converter.ts';

describe('markdownConverter', () => {
  const testFilePath = './tests/test-data/test.html';
  const outputFilePath = './tests/test-data/output.html';

  test('file with a lowercase .md extension is covented and html file is created', async () => {
    const inputFilePath = './tests/test-data/test-file-1.md';

    await rm(outputFilePath, { force: true });

    await vi
      .waitUntil(() => expect(existsSync(outputFilePath)).toBe(false), {
        timeout: 2000,
        interval: 100,
      })
      .then(() => markdownConverter(inputFilePath));

    await vi.waitUntil(() => expect(existsSync(outputFilePath)).toBe(true), {
      timeout: 2000,
      interval: 100,
    });

    const actualData = await readFile(outputFilePath, 'utf8');
    const expectedData = await readFile(testFilePath, 'utf8');

    expect(actualData.trim().split(EOL)).toStrictEqual(
      expectedData.trim().split(EOL)
    );

    await rm(outputFilePath, { force: true });
  });

  test('file with a uppercase .md extension is covented and html file is created', async () => {
    const inputFilePath = './tests/test-data/Test-file-2.MD';

    await rm(outputFilePath, { force: true });

    await vi
      .waitUntil(() => expect(existsSync(outputFilePath)).toBe(false), {
        timeout: 2000,
        interval: 100,
      })
      .then(() => markdownConverter(inputFilePath));

    await vi.waitUntil(() => expect(existsSync(outputFilePath)).toBe(true), {
      timeout: 2000,
      interval: 100,
    });

    const actualData = readFile(outputFilePath, 'utf8');
    const expectedData = readFile(testFilePath, 'utf8');

    expect((await actualData).trim().split(EOL)).toStrictEqual(
      (await expectedData).trim().split(EOL)
    );

    await rm(outputFilePath, { force: true });
  });

  test('throws error when a file has invalid extension', () => {
    expect(() => markdownConverter('./tests/utils/test.html')).toThrow(
      'Invalid value'
    );
  });

  test('throws error when a file name is invalid', () => {
    expect(() => markdownConverter('./tests/utils/test_&ß$.md')).toThrow(
      'Invalid value'
    );
  });

  test('throws error when a relative path is too long', () => {
    expect(() =>
      markdownConverter(
        './tests/utils/test-looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong.md'
      )
    ).toThrow('Invalid value');
  });

  test('throws error when a file name is undefined', () => {
    expect(() => markdownConverter(undefined)).toThrow(
      'Missing MARKDOWN_FILE value in .env file'
    );
  });
});
