import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { EOL } from 'node:os';

/**
 * Reads and returns the text content based the given relative path.
 *
 * @param {string} fileRelativePath - Relative path to the file.
 * @returns {string} The text content of the file.
 * @throws {Error} If the file does not exist or an error occurs while reading it.
 */
export function fileReader(fileRelativePath: string): string {
  if (!existsSync(fileRelativePath)) {
    throw new Error('File does not exist');
  }

  try {
    return readFileSync(fileRelativePath, 'utf8');
  } catch {
    throw new Error('Error during reading file');
  }
}

/**
 * Creates a file next to the given relative file path and writes the provided text lines to it.
 *
 * @param {string} fileRelativePath - Relative path to the input file used for the output location.
 * @param {string[]} outputLines - text lines to write into the newly created file.
 * @throws {Error} If creating or writing the file fails.
 */
export function saveFile(
  fileRelativePath: string,
  outputLines: string[]
): void {
  const __dirname = dirname(fileRelativePath);

  try {
    writeFileSync(
      `${__dirname}/output.html`,
      outputLines.join(EOL) + EOL,
      'utf-8'
    );
    console.log(`File has been created ${__dirname}/output.html`);
  } catch (err) {
    console.error(err);
  }
}
