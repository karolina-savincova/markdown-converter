/**
 * Function takes a string value and returns string.
 */
type convertFunction = (value: string) => string;

/**
 * Converts a string value by applying each conversion function one by one.
 *
 * @param {string} initialValue - The string value to convert.
 * @param {function[]} functionsArray - Array of functions that transform the string.
 * @returns {string} The string after all conversion functions are applied.
 */
export function stringConverter(
  initialValue: string,
  functionsArray: convertFunction[]
): string {
  return functionsArray.reduce(
    (accumulator, func) => func(accumulator),
    initialValue
  );
}

/**
 * Converts a Markdown headings (1-6) into its corresponding HTML heading element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertHeadings(line: string): string {
  return line.replaceAll(
    /^(#{1,6})\s+(.+?)\s*$/g,
    (_match, hashes: string, title: string) => {
      const level = hashes.length;
      return `<h${level}>${title}</h${level}>`;
    }
  );
}

/**
 * Converts a Markdown hyperlink into its corresponding HTML hyperlink element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertHyperlinks(line: string): string {
  return line.replaceAll(
    /(?<![!\\])(\[)(.+?)(\])(\()(.+?)(\))/g,
    '<a href="$5">$2</a>'
  );
}

/**
 * Converts a Markdown strikethrough into its corresponding HTML strikethrough element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertStrikethroughs(line: string): string {
  return line.replaceAll(/(?<![\\])(~~)(.+?)(~~)/g, '<s>$2</s>');
}

/**
 * Converts a Markdown italic into its corresponding HTML italic element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertItalics(line: string): string {
  return line.replaceAll(
    /(?<![\\*_])([*_])([^\\*_\r\n]+?)(?<![*_])\1(?![*_])/g,
    '<i>$2</i>'
  );
}

/**
 * Converts a Markdown bold into its corresponding HTML bold element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertBolds(line: string): string {
  return line.replaceAll(
    /(?<![\\*_])([*_]{2})([^\\*_\r\n]+?)(?<![*_])\1(?![*_]{2})/g,
    '<b>$2</b>'
  );
}

/**
 * Converts a Markdown bold and italic into its corresponding HTML bold and italic element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertBoldItalics(line: string): string {
  return line.replaceAll(
    /(?<![\\*_])([*_]{3})([^\\*_\r\n]+?)(?<![*_])\1(?![*_]{3})/g,
    '<b><i>$2</i></b>'
  );
}

/**
 * Converts a Markdown image into its corresponding HTML image element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertImages(line: string): string {
  return line.replaceAll(
    /(?<![\\])(?:!\[)(.+?)(?:\]\()([^"]+?)(?:(?:\s")(.+?)(?:"))?(?:\))/g,
    (_match, alt: string, src: string, title?: string) => {
      return title
        ? `<img src="${src}" alt="${alt}" title="${title}">`
        : `<img src="${src}" alt="${alt}">`;
    }
  );
}

/**
 * Converts a Markdown paragraph into its corresponding HTML paragraph element.
 *
 * @param {string} line - The string value to convert.
 * @returns {string} The updated string if matched, or the original string if not.
 */
export function convertParagraphs(line: string): string {
  return line.replaceAll(/^([^(<[!~*_\r\n].+)/g, '<p>$1</p>');
}
