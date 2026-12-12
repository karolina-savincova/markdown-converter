import { expect, test, describe } from 'vitest';

import { stringConverter, convertHeadings } from '../../src/utils/index.ts';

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
    ];

    test.for(headingTestCases)('$description', ({ input, output }) => {
      expect(convertHeadings(input)).toBe(output);
    });
  });
});
