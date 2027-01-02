import { EOL } from 'node:os';

import {
  fileReader,
  saveFile,
  stringConverter,
  convertHeadings,
  convertHyperlinks,
  convertStrikethroughs,
  convertItalics,
  convertBolds,
  convertBoldItalics,
  convertParagraphs,
  convertImages,
} from './utils/index.ts';

/**
 * Validates the input file name, reads and converts its text content, and saves the converted output to the file.
 *
 * @param {string} fileRelativePath - Relative path to the Markdown file. Must contain only alphanumeric characters,
 *   dots (`.`), slashes (`/`), and dashes (`-`), and end with `.md` (case-insensitive). The length must be max 100 characters.
 * @throws {Error} If the file name is missing, or invalid.
 */
export function markdownConverter(fileRelativePath: string | undefined): void {
  const pattern = /[./A-Za-z0-9-]+\.(md|MD)/;

  if (!fileRelativePath) {
    throw new Error('Missing MARKDOWN_FILE value in .env file');
  }

  if (fileRelativePath.length > 100 || !pattern.test(fileRelativePath)) {
    throw new Error('Invalid value');
  }

  const fileRelativePathData = fileReader(fileRelativePath);

  /**
   * Trims trailing whitespace from the text content and splits it into lines by end-of-line (`EOL`) markers.
   */
  const inputLines = fileRelativePathData.trim().split(EOL);

  const convertedLines: string[] = [];

  /**
   * Runs convert functions on each line and push the converted lines to convertedLines array.
   */
  inputLines.map((line) =>
    convertedLines.push(
      stringConverter(line, [
        convertHeadings,
        convertHyperlinks,
        convertStrikethroughs,
        convertItalics,
        convertBolds,
        convertBoldItalics,
        convertParagraphs,
        convertImages,
      ])
    )
  );

  /**
   * Places converted lines between HTML and body opening and closing tags in a new array.
   */
  const outputLines = [
    '<html>',
    '<body>',
    ...convertedLines,
    '</body>',
    '</html>',
  ];

  saveFile(fileRelativePath, outputLines);
}
