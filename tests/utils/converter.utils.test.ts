import { expect, test, describe } from 'vitest';

import {
  stringConverter,
  convertHeadings,
  convertHyperlinks,
  convertStrikethroughs,
} from '../../src/utils/index.ts';

import {
  notConvertedHyperlink,
  notConvertedHeadings,
  notConvertedStrikethrough,
} from './coverter-test-data.ts';

describe('converter', () => {
  describe('stringConverter', () => {
    test('takes string and array of functions that takes string and return string', () => {
      const text = 'text';
      function testFunction(text: string): string {
        return `-${text}-`;
      }

      const result = stringConverter(text, [testFunction]);
      expect(result).toBe('-text-');
    });
  });

  describe('convertHeadings', () => {
    const headingTestCases = [
      // Valid Headings
      {
        input: '# Heading 1',
        output: '<h1>Heading 1</h1>',
        description: 'Converts heading 1',
      },
      {
        input: '## Heading 2',
        output: '<h2>Heading 2</h2>',
        description: 'Converts heading 2',
      },
      {
        input: '### Heading 3',
        output: '<h3>Heading 3</h3>',
        description: 'Converts heading 3',
      },
      {
        input: '#### Heading 4',
        output: '<h4>Heading 4</h4>',
        description: 'Converts heading 4',
      },
      {
        input: '##### Heading 5',
        output: '<h5>Heading 5</h5>',
        description: 'Converts heading 5',
      },
      {
        input: '###### Heading 6',
        output: '<h6>Heading 6</h6>',
        description: 'Converts heading 6',
      },

      // Invalid Headings
      {
        input: '#Heading 1',
        output: '#Heading 1',
        description:
          "Does not convert heading without space between '#' and text",
      },
      {
        input: '####### Heading 7',
        output: '####### Heading 7',
        description: 'Does not convert heading above 6',
      },
      {
        input: 'paragraph # Heading 1 paragraph',
        output: 'paragraph # Heading 1 paragraph',
        description: 'Does not convert heading in the middle of paragraph',
      },

      // Not converted elements
      ...notConvertedHyperlink,
      ...notConvertedStrikethrough,
    ];

    test.for(headingTestCases)('$description', ({ input, output }) => {
      expect(convertHeadings(input)).toBe(output);
    });
  });

  describe('convertHyperlinks', () => {
    const hyperlinkTestCases = [
      // Valid hyperlink
      {
        input: '[GitHub Pages](https://pages.github.com/)',
        output: '<a href="https://pages.github.com/">GitHub Pages</a>',
        description: "Converts hyperlink element if it's on line alone",
      },
      {
        input: 'paragraph [GitHub Pages](https://pages.github.com/) paragraph',
        output:
          'paragraph <a href="https://pages.github.com/">GitHub Pages</a> paragraph',
        description:
          "Converts hyperlink element if it's in the middle of paragraph",
      },

      // Invalid hyperlink
      {
        input: '[GitHub Pages] (https://pages.github.com/)',
        output: '[GitHub Pages] (https://pages.github.com/)',
        description:
          'Does not convert hyperlink element if there is space between brackets',
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedStrikethrough,
    ];

    test.for(hyperlinkTestCases)('$description', ({ input, output }) => {
      expect(convertHyperlinks(input)).toBe(output);
    });
  });

  describe.skip('convertStrikethroughs', () => {
    const strikethroughTestCases = [
      // Valid strikethrough
      {
        input: '~~Strikethrough text~~',
        output: '<s>Strikethrough text</s>',
        description: "Converts strikethrough element if it's on line alone",
      },
      {
        input:
          'paragraph ~~This is strikethrough text inside paragraph~~ paragraph',
        output:
          'paragraph <s>This is strikethrough text inside paragraph</s> paragraph',
        description:
          "Converts strikethrough element if it's in the middle of paragraph",
      },

      // Invalid strikethrough elements - missing 2 closing elements
      {
        input: '~~Strikethrough text',
        output: '~~Strikethrough text',
        description:
          "Does not convert strikethrough element with missing 2 closing elements '~' if it's on line alone",
      },
      {
        input:
          'paragraph ~~This is strikethrough text inside paragraph paragraph',
        output:
          'paragraph ~~This is strikethrough text inside paragraph paragraph',
        description:
          "Does not convert strikethrough element with missing 2 closing elements '~' if it's in the middle of paragraph",
      },

      // Invalid strikethrough elements - missing 1 closing element
      {
        input: '~~Strikethrough text~',
        output: '~~Strikethrough text~',
        description:
          "Does not convert strikethrough element with missing closing 1 element '~' if it's on line alone",
      },
      {
        input:
          'paragraph ~~This is strikethrough text inside paragraph~ paragraph',
        output:
          'paragraph ~~This is strikethrough text inside paragraph~ paragraph',
        description:
          "Does not convert strikethrough element with missing 1 closing element '~' if it's in the middle of paragraph",
      },

      // Invalid strikethrough elements - missing 2 opening elements
      {
        input: 'Strikethrough text~~',
        output: 'Strikethrough text~~',
        description:
          "Does not convert strikethrough element with missing 2 opening elements '~' if it's on line alone",
      },
      {
        input:
          'paragraph This is strikethrough text inside paragraph~~ paragraph',
        output:
          'paragraph This is strikethrough text inside paragraph~~ paragraph',
        description:
          "Does not convert strikethrough element with missing 2 opening elements '~' if it's in the middle of paragraph",
      },

      // Invalid strikethrough elements - missing 1 opening element
      {
        input: '~Strikethrough text~~',
        output: '~Strikethrough text~~',
        description:
          "Does not convert strikethrough element with missing opening 1 element '~' if it's on line alone",
      },
      {
        input:
          'paragraph ~This is strikethrough text inside paragraph~~ paragraph',
        output:
          'paragraph ~This is strikethrough text inside paragraph~~ paragraph',
        description:
          "Does not convert strikethrough element with missing 1 opening element '~' if it's in the middle of paragraph",
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedHyperlink,
    ];

    test.for(strikethroughTestCases)('$description', ({ input, output }) => {
      expect(convertStrikethroughs(input)).toBe(output);
    });
  });
});
