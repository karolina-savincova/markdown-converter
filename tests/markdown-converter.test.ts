import { expect, test, describe, vi, afterAll } from 'vitest';
import { markdownConverter } from '../src/markdown-converter.ts';

describe('markdownConverter', () => {
  const consoleMock = vi.spyOn(console, 'log');

  afterAll(() => {
    consoleMock.mockReset();
  });

  test('logs file name when file has a lowercase .md extension', () => {
    markdownConverter('./tests/utils/test-file-1.md');
    expect(consoleMock).toHaveBeenCalledWith('./tests/utils/test-file-1.md');
  });

  test('logs file name when file has a uppercase .md extension', () => {
    markdownConverter('./tests/utils/Test-file-2.MD');
    expect(consoleMock).toHaveBeenCalledWith('./tests/utils/Test-file-2.MD');
  });

  test('throws error when a file has invalid extension', () => {
    expect(() => markdownConverter('./tests/utils/test.html')).toThrow(
      'Invalid name'
    );
  });

  test('throws error when a file name is invalid', () => {
    expect(() => markdownConverter('./tests/utils/test_&ß$.md')).toThrow(
      'Invalid name'
    );
  });

  test('throws error when a file name is undefined', () => {
    expect(() => markdownConverter(undefined)).toThrow(
      'Missing MARKDOWN_FILE value in .env file'
    );
  });
});
