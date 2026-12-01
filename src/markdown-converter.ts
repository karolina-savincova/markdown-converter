/**
 * Validates the input file name and logs it.
 *
 * @param {string | undefined} inputFile - The file name to process.
 * @throws {Error} Thrown if the file name is invalid or undefined.
 */
export function markdownConverter(inputFile: string | undefined): void {
  const pattern = /[./A-Za-z0-9-]+\.(md|MD)/;

  if (!inputFile) {
    throw new Error('Missing MARKDOWN_FILE value in .env file');
  }

  if (!pattern.test(inputFile)) {
    throw new Error('Invalid name');
  }

  console.log(inputFile);
}
