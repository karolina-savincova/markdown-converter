import { expect, test, describe } from 'vitest';

import {
  stringConverter,
  convertHeadings,
  convertHyperlinks,
  convertStrikethroughs,
  convertItalics,
  convertBolds,
  convertBoldItalics,
  convertParagraphs,
  convertImages,
} from '../../src/utils/index.ts';

import {
  notConvertedHyperlink,
  notConvertedHeadings,
  notConvertedStrikethrough,
  notConvertedBold,
  notConvertedItalic,
  notConvertedBoldItalic,
  notConvertedEscapedElements,
  notConvertedImage,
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
      ...notConvertedItalic,
      ...notConvertedBold,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
      ...notConvertedImage,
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
      ...notConvertedItalic,
      ...notConvertedBold,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
      ...notConvertedImage,
    ];

    test.for(hyperlinkTestCases)('$description', ({ input, output }) => {
      expect(convertHyperlinks(input)).toBe(output);
    });
  });

  describe('convertStrikethroughs', () => {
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
      ...notConvertedItalic,
      ...notConvertedBold,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
      ...notConvertedImage,
    ];

    test.for(strikethroughTestCases)('$description', ({ input, output }) => {
      expect(convertStrikethroughs(input)).toBe(output);
    });
  });

  describe('convertItalics', () => {
    const italicTestCases = [
      // Valid italic
      {
        input: '*This is italic text*',
        output: '<i>This is italic text</i>',
        description: "Converts italic element with '*' if it's on line alone",
      },
      {
        input: '_This is italic text_',
        output: '<i>This is italic text</i>',
        description: "Converts italic element with '_' if it's on line alone",
      },
      {
        input: 'paragraph *This is italic text inside paragraph* paragraph',
        output:
          'paragraph <i>This is italic text inside paragraph</i> paragraph',
        description:
          "Converts italic element with '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph _This is italic text inside paragraph_ paragraph',
        output:
          'paragraph <i>This is italic text inside paragraph</i> paragraph',
        description:
          "Converts italic element with '_' if it's in the middle of paragraph",
      },

      // Invalid italic elements - 1 extra opening element
      {
        input: '**This is italic text*',
        output: '**This is italic text*',
        description:
          "Does not convert italic element with extra opening element '*' if it's on line alone",
      },
      {
        input: '__This is italic text_',
        output: '__This is italic text_',
        description:
          "Does not convert italic element with extra opening element '_' if it's on line alone",
      },
      {
        input: 'paragraph **This is italic text inside paragraph* paragraph',
        output: 'paragraph **This is italic text inside paragraph* paragraph',
        description:
          "Does not convert italic element with extra opening element '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph __This is italic text inside paragraph_ paragraph',
        output: 'paragraph __This is italic text inside paragraph_ paragraph',
        description:
          "Does not convert italic element with extra opening element '_' if it's in the middle of paragraph",
      },

      // Invalid italic elements - 1 extra closing element
      {
        input: '*This is italic text**',
        output: '*This is italic text**',
        description:
          "Does not convert italic element with extra closing element '*' if it's on line alone",
      },
      {
        input: '_This is italic text__',
        output: '_This is italic text__',
        description:
          "Does not convert italic element with extra closing element '_' if it's on line alone",
      },
      {
        input: 'paragraph *This is italic text inside paragraph** paragraph',
        output: 'paragraph *This is italic text inside paragraph** paragraph',
        description:
          "Does not convert italic element with extra closing element '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph _This is italic text inside paragraph__ paragraph',
        output: 'paragraph _This is italic text inside paragraph__ paragraph',
        description:
          "Does not convert italic element with extra closing element '_' if it's in the middle of paragraph",
      },

      // Invalid italic elements - missing opening element
      {
        input: 'This is italic text*',
        output: 'This is italic text*',
        description:
          "Does not convert italic element with missing closing element '*' if it's on line alone",
      },
      {
        input: 'This is italic text_',
        output: 'This is italic text_',
        description:
          "Does not convert italic element with missing closing element '_' if it's on line alone",
      },
      {
        input: 'paragraph This is italic text inside paragraph* paragraph',
        output: 'paragraph This is italic text inside paragraph* paragraph',
        description:
          "Does not convert italic element with missing closing elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph This is italic text inside paragraph_ paragraph',
        output: 'paragraph This is italic text inside paragraph_ paragraph',
        description:
          "Does not convert italic element with missing closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid italic elements - missing closing element
      {
        input: '*This is italic text',
        output: '*This is italic text',
        description:
          "Does not convert italic element with missing closing element '*' if it's on line alone",
      },
      {
        input: '_This is italic text',
        output: '_This is italic text',
        description:
          "Does not convert italic element with missing closing element '_' if it's on line alone",
      },
      {
        input: 'paragraph *This is italic text inside paragraph paragraph',
        output: 'paragraph *This is italic text inside paragraph paragraph',
        description:
          "Does not convert italic element with missing 1 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph _This is italic text inside paragraph paragraph',
        output: 'paragraph _This is italic text inside paragraph paragraph',
        description:
          "Does not convert italic element with missing 1 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid italic elements - mixed elements
      {
        input: '_This is italic text*',
        output: '_This is italic text*',
        description:
          'Does not convert italic element with mixed opening and closing elements',
      },
      {
        input: '*This is italic text_',
        output: '*This is italic text_',
        description:
          'Does not convert italic element with mixed closing and opening elements',
      },
      {
        input: 'paragraph _This is italic text* inside paragraph paragraph',
        output: 'paragraph _This is italic text* inside paragraph paragraph',
        description:
          "Does not convert italic element with mixed opening and closing elements if it's in the middle of paragraph",
      },
      {
        input: 'paragraph *This is italic text_ inside paragraph paragraph',
        output: 'paragraph *This is italic text_ inside paragraph paragraph',
        description:
          "Does not convert italic element with mixed closing and opening elements if it's in the middle of paragraph",
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedHyperlink,
      ...notConvertedStrikethrough,
      ...notConvertedBold,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
      ...notConvertedImage,
    ];

    test.for(italicTestCases)('$description', ({ input, output }) => {
      expect(convertItalics(input)).toBe(output);
    });
  });

  describe('convertBolds', () => {
    const boldTestCases = [
      // Valid bold elements
      {
        input: '**This is bold text**',
        output: '<b>This is bold text</b>',
        description: "Converts bold element with '**' if it's on line alone",
      },
      {
        input: '__This is bold text__',
        output: '<b>This is bold text</b>',
        description: "Converts bold element with '__' if it's on line alone",
      },
      {
        input: 'paragraph **This is bold text inside paragraph** paragraph',
        output: 'paragraph <b>This is bold text inside paragraph</b> paragraph',
        description:
          "Converts bold element with '**' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph __This is bold text inside paragraph__ paragraph',
        output: 'paragraph <b>This is bold text inside paragraph</b> paragraph',
        description:
          "Converts bold element with '__' if it's in the middle of paragraph",
      },

      // Invalid bold elements - missing 2 closing elements
      {
        input: '**This is bold text',
        output: '**This is bold text',
        description:
          "Does not convert bold element with missing 2 closing elements '*' if it's on line alone",
      },
      {
        input: '__This is bold text',
        output: '__This is bold text',
        description:
          "Does not convert bold element with missing closing 2 elements '_' if it's on line alone",
      },
      {
        input: 'paragraph **This is bold text inside paragraph paragraph',
        output: 'paragraph **This is bold text inside paragraph paragraph',
        description:
          "Does not convert bold element with missing 2 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph __This is bold text inside paragraph paragraph',
        output: 'paragraph __This is bold text inside paragraph paragraph',
        description:
          "Does not convert bold element with missing 2 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold elements - missing 1 closing element
      {
        input: '**This is bold text*',
        output: '**This is bold text*',
        description:
          "Does not convert bold element with missing 1 closing element '*' if it's on line alone",
      },
      {
        input: '__This is bold text_',
        output: '__This is bold text_',
        description:
          "Does not convert bold element with missing 1 closing element '_' if it's on line alone",
      },
      {
        input: 'paragraph **This is bold text inside paragraph* paragraph',
        output: 'paragraph **This is bold text inside paragraph* paragraph',
        description:
          "Does not convert bold element with missing 1 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph __This is bold text inside paragraph_ paragraph',
        output: 'paragraph __This is bold text inside paragraph_ paragraph',
        description:
          "Does not convert bold element with missing 1 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold elements - missing 2 opening elements
      {
        input: 'This is bold text**',
        output: 'This is bold text**',
        description:
          "Does not convert bold element with missing 2 opening elements '*' if it's on line alone",
      },
      {
        input: 'This is bold text__',
        output: 'This is bold text__',
        description:
          "Does not convert bold element with missing 2 opening elements '_' if it's on line alone",
      },
      {
        input: 'paragraph This is bold text inside paragraph** paragraph',
        output: 'paragraph This is bold text inside paragraph** paragraph',
        description:
          "Does not convert bold element with missing 2 opening elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph This is bold text inside paragraph__ paragraph',
        output: 'paragraph This is bold text inside paragraph__ paragraph',
        description:
          "Does not convert bold element with missing 2 opening elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold elements - missing 1 opening element
      {
        input: '*This is bold text**',
        output: '*This is bold text**',
        description:
          "Does not convert bold element with missing 1 opening element '*' if it's on line alone",
      },
      {
        input: '_This is bold text__',
        output: '_This is bold text__',
        description:
          "Does not convert bold element with missing 1 opening element '_' if it's on line alone",
      },
      {
        input: 'paragraph *This is bold text inside paragraph** paragraph',
        output: 'paragraph *This is bold text inside paragraph** paragraph',
        description:
          "Does not convert bold element with missing 1 opening elements '*' if it's in the middle of paragraph",
      },
      {
        input: 'paragraph _This is bold text inside paragraph__ paragraph',
        output: 'paragraph _This is bold text inside paragraph__ paragraph',
        description:
          "Does not convert bold element with missing 1 opening elements '_' if it's in the middle of paragraph",
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedHyperlink,
      ...notConvertedStrikethrough,
      ...notConvertedItalic,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
    ];

    test.for(boldTestCases)('$description', ({ input, output }) => {
      expect(convertBolds(input)).toBe(output);
    });
  });

  describe('convertBoldItalics', () => {
    const boldItalicTestCases = [
      // Valid bold italic elements
      {
        input: '***This is bold and italic text***',
        output: '<b><i>This is bold and italic text</i></b>',
        description:
          "Converts bold italic element with '***' if it's on line alone",
      },
      {
        input: '___This is bold and italic text___',
        output: '<b><i>This is bold and italic text</i></b>',
        description:
          "Converts bold italic element with '___' if it's on line alone",
      },
      {
        input:
          'paragraph ***This is bold and italic text inside paragraph*** paragraph',
        output:
          'paragraph <b><i>This is bold and italic text inside paragraph</i></b> paragraph',
        description:
          "Converts bold italic element with '***' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph ___This is bold and italic text inside paragraph___ paragraph',
        output:
          'paragraph <b><i>This is bold and italic text inside paragraph</i></b> paragraph',
        description:
          "Converts bold italic element with '___' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 3 closing elements
      {
        input: '***This is bold and italic text',
        output: '***This is bold and italic text',
        description:
          "Does not convert bold italic element with missing 3 closing elements '*' if it's on line alone",
      },
      {
        input: '___This is bold and italic text',
        output: '___This is bold and italic text',
        description:
          "Does not convert bold italic element with missing closing 3 elements '_' if it's on line alone",
      },
      {
        input:
          'paragraph ***This is bold and italic text inside paragraph paragraph',
        output:
          'paragraph ***This is bold and italic text inside paragraph paragraph',
        description:
          "Does not convert bold italic element with missing 3 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph ___This is bold and italic text inside paragraph paragraph',
        output:
          'paragraph ___This is bold and italic text inside paragraph paragraph',
        description:
          "Does not convert bold italic element with missing 3 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 2 closing element
      {
        input: '***This is bold and italic text*',
        output: '***This is bold and italic text*',
        description:
          "Does not convert bold italic element with missing 2 closing element '*' if it's on line alone",
      },
      {
        input: '___This is bold and italic text_',
        output: '___This is bold and italic text_',
        description:
          "Does not convert bold italic element with missing 2 closing element '_' if it's on line alone",
      },
      {
        input:
          'paragraph ***This is bold and italic text inside paragraph* paragraph',
        output:
          'paragraph ***This is bold and italic text inside paragraph* paragraph',
        description:
          "Does not convert bold italic element with missing 2 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph ___This is bold and italic text inside paragraph_ paragraph',
        output:
          'paragraph ___This is bold and italic text inside paragraph_ paragraph',
        description:
          "Does not convert bold italic element with missing 2 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 1 closing element
      {
        input: '***This is bold and italic text**',
        output: '***This is bold and italic text**',
        description:
          "Does not convert bold italic element with missing 1 closing element '*' if it's on line alone",
      },
      {
        input: '___This is bold and italic text__',
        output: '___This is bold and italic text__',
        description:
          "Does not convert bold italic element with missing 1 closing element '_' if it's on line alone",
      },
      {
        input:
          'paragraph ***This is bold and italic text inside paragraph** paragraph',
        output:
          'paragraph ***This is bold and italic text inside paragraph** paragraph',
        description:
          "Does not convert bold italic element with missing 1 closing elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph ___This is bold and italic text inside paragraph__ paragraph',
        output:
          'paragraph ___This is bold and italic text inside paragraph__ paragraph',
        description:
          "Does not convert bold italic element with missing 1 closing elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 3 opening elements
      {
        input: 'This is bold and italic text***',
        output: 'This is bold and italic text***',
        description:
          "Does not convert bold italic element with missing 3 opening elements '*' if it's on line alone",
      },
      {
        input: 'This is bold and italic text___',
        output: 'This is bold and italic text___',
        description:
          "Does not convert bold italic element with missing 3 opening elements '_' if it's on line alone",
      },
      {
        input:
          'paragraph This is bold and italic text inside paragraph*** paragraph',
        output:
          'paragraph This is bold and italic text inside paragraph*** paragraph',
        description:
          "Does not convert bold italic element with missing 3 opening elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph This is bold and italic text inside paragraph___ paragraph',
        output:
          'paragraph This is bold and italic text inside paragraph___ paragraph',
        description:
          "Does not convert bold italic element with missing 3 opening elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 2 opening element
      {
        input: '*This is bold and italic text***',
        output: '*This is bold and italic text***',
        description:
          "Does not convert bold italic element with missing 1 opening element '*' if it's on line alone",
      },
      {
        input: '_This is bold and italic text___',
        output: '_This is bold and italic text___',
        description:
          "Does not convert bold italic element with missing 1 opening element '_' if it's on line alone",
      },
      {
        input: 'paragraph *This is bold and italic text*** paragraph',
        output: 'paragraph *This is bold and italic text*** paragraph',
        description:
          "Does not convert bold italic element with missing 1 opening elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph _This is bold and italic text inside paragraph___ paragraph',
        output:
          'paragraph _This is bold and italic text inside paragraph___ paragraph',
        description:
          "Does not convert bold italic element with missing 1 opening elements '_' if it's in the middle of paragraph",
      },

      // Invalid bold italic elements - missing 1 opening element
      {
        input: '**This is bold and italic text***',
        output: '**This is bold and italic text***',
        description:
          "Does not convert bold italic element with missing 2 opening element '*' if it's on line alone",
      },
      {
        input: '__This is bold and italic text___',
        output: '__This is bold and italic text___',
        description:
          "Does not convert bold italic element with missing 2 opening element '_' if it's on line alone",
      },
      {
        input: 'paragraph **This is bold and italic text*** paragraph',
        output: 'paragraph **This is bold and italic text*** paragraph',
        description:
          "Does not convert bold italic element with missing 2 opening elements '*' if it's in the middle of paragraph",
      },
      {
        input:
          'paragraph __This is bold and italic text inside paragraph___ paragraph',
        output:
          'paragraph __This is bold and italic text inside paragraph___ paragraph',
        description:
          "Does not convert bold italic element with missing 2 opening elements '_' if it's in the middle of paragraph",
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedHyperlink,
      ...notConvertedStrikethrough,
      ...notConvertedItalic,
      ...notConvertedBold,
      ...notConvertedEscapedElements,
      ...notConvertedImage,
    ];

    test.for(boldItalicTestCases)('$description', ({ input, output }) => {
      expect(convertBoldItalics(input)).toBe(output);
    });
  });

  describe('convertParagraphs', () => {
    const paragraphTestCases = [
      // Valid paragraph elements
      {
        input:
          'paragraph ***This is bold and italic text inside paragraph*** paragraph',
        output:
          '<p>paragraph ***This is bold and italic text inside paragraph*** paragraph</p>',
        description:
          'Converts paragraph element with element in the middle of paragraph',
      },

      // Not converted elements
      {
        input: '***This is bold and italic text***',
        output: '***This is bold and italic text***',
        description:
          "Converts bold italic element with '***' if it's on line alone",
      },
      {
        input:
          'paragraph \\*\\*This is escaped bold text inside paragraph\\*\\* paragraph',
        output:
          '<p>paragraph \\*\\*This is escaped bold text inside paragraph\\*\\* paragraph</p>',
        description:
          "Converts escaped bold element with '**' if it's in the middle of paragraph",
      },
    ];

    test.for(paragraphTestCases)('$description', ({ input, output }) => {
      expect(convertParagraphs(input)).toBe(output);
    });
  });

  describe('convertImages', () => {
    const imageTestCases = [
      // Valid image with title
      {
        input:
          '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat")',
        output:
          '<img src="https://myoctocat.com/assets/images/base-octocat.svg" alt="image of octocat" title="octocat">',
        description: "Converts image with title element if it's on line alone",
      },
      {
        input:
          'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat") paragraph',
        output:
          'paragraph <img src="https://myoctocat.com/assets/images/base-octocat.svg" alt="image of octocat" title="octocat"> paragraph',
        description:
          "Converts image with title element if it's in the middle of paragraph",
      },

      // Valid image without title
      {
        input:
          '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg)',
        output:
          '<img src="https://myoctocat.com/assets/images/base-octocat.svg" alt="image of octocat">',
        description:
          "Converts image without title element if it's on line alone",
      },
      {
        input:
          'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg) paragraph',
        output:
          'paragraph <img src="https://myoctocat.com/assets/images/base-octocat.svg" alt="image of octocat"> paragraph',
        description:
          "Converts image without title element if it's in the middle of paragraph",
      },

      // Invalid image
      {
        input:
          '! [image of octocat] (https://myoctocat.com/assets/images/base-octocat.svg "octocat")',
        output:
          '! [image of octocat] (https://myoctocat.com/assets/images/base-octocat.svg "octocat")',
        description:
          'Does not convert image with title element if there is space around brackets',
      },
      {
        input:
          '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg"octocat")',
        output:
          '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg"octocat")',
        description:
          'Does not convert image with title element if there is no space between source and title',
      },

      // Not converted elements
      ...notConvertedHeadings,
      ...notConvertedStrikethrough,
      ...notConvertedItalic,
      ...notConvertedBold,
      ...notConvertedBoldItalic,
      ...notConvertedEscapedElements,
      ...notConvertedHyperlink,
    ];

    test.for(imageTestCases)('$description', ({ input, output }) => {
      expect(convertImages(input)).toBe(output);
    });
  });
});
