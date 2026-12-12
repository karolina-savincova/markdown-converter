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
 * Converts a Markdown heading (1-6) line into its corresponding HTML heading element.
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
