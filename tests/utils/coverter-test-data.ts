export const notConvertedHeadings = [
  {
    input: '# Heading 1',
    output: '# Heading 1',
    description: 'Does not convert heading 1',
  },
  {
    input: '## Heading 2',
    output: '## Heading 2',
    description: 'Does not convert heading 2',
  },
  {
    input: '### Heading 3',
    output: '### Heading 3',
    description: 'Does not convert heading 3',
  },
  {
    input: '#### Heading 4',
    output: '#### Heading 4',
    description: 'Does not convert heading 4',
  },
  {
    input: '##### Heading 5',
    output: '##### Heading 5',
    description: 'Does not convert heading 5',
  },
  {
    input: '###### Heading 6',
    output: '###### Heading 6',
    description: 'Does not convert heading 6',
  },
];

export const notConvertedHyperlink = [
  {
    input: '[GitHub Pages](https://pages.github.com/)',
    output: '[GitHub Pages](https://pages.github.com/)',
    description: "Does not convert Hyperlink element if it's on line alone",
  },
  {
    input: 'paragraph [GitHub Pages](https://pages.github.com/) paragraph',
    output: 'paragraph [GitHub Pages](https://pages.github.com/) paragraph',
    description:
      "Does not convert Hyperlink element if it's in the middle of paragraph",
  },
];

export const notConvertedStrikethrough = [
  {
    input: '~~This is strikethrough text~~',
    output: '~~This is strikethrough text~~',
    description:
      "Does not convert strikethrough element with '~~' if it's on line alone",
  },
  {
    input:
      'paragraph ~~This is strikethrough text inside paragraph~~ paragraph',
    output:
      'paragraph ~~This is strikethrough text inside paragraph~~ paragraph',
    description:
      "Does not convert strikethrough element with '~~' if it's in the middle of paragraph",
  },
];

export const notConvertedItalic = [
  {
    input: '*This is italic text*',
    output: '*This is italic text*',
    description:
      "Does not convert italic element with '*' if it's on line alone",
  },
  {
    input: '_This is italic text_',
    output: '_This is italic text_',
    description:
      "Does not convert italic element with '_' if it's on line alone",
  },
  {
    input: 'paragraph *This is italic text inside paragraph* paragraph',
    output: 'paragraph *This is italic text inside paragraph* paragraph',
    description:
      "Does not convert italic element with '*' if it's in the middle of paragraph",
  },
  {
    input: 'paragraph _This is italic text inside paragraph_ paragraph',
    output: 'paragraph _This is italic text inside paragraph_ paragraph',
    description:
      "Does not convert italic element with '_' if it's in the middle of paragraph",
  },
];

export const notConvertedBold = [
  {
    input: '**This is bold text**',
    output: '**This is bold text**',
    description:
      "Does not convert bold element with '**' if it's on line alone",
  },
  {
    input: '__This is bold text__',
    output: '__This is bold text__',
    description:
      "Does not convert bold element with '__' if it's on line alone",
  },
  {
    input: 'paragraph **This is bold text inside paragraph** paragraph',
    output: 'paragraph **This is bold text inside paragraph** paragraph',
    description:
      "Does not convert bold element with '**' if it's in the middle of paragraph",
  },
  {
    input: 'paragraph __This is bold text inside paragraph__ paragraph',
    output: 'paragraph __This is bold text inside paragraph__ paragraph',
    description:
      "Does not convert bold element with '__' if it's in the middle of paragraph",
  },
];

export const notConvertedBoldItalic = [
  {
    input: '***This is bold and italic text***',
    output: '***This is bold and italic text***',
    description:
      "Does not convert bold italic element with '***' if it's on line alone",
  },
  {
    input: '___This is bold and italic text___',
    output: '___This is bold and italic text___',
    description:
      "Does not convert bold italic element with '___' if it's on line alone",
  },
  {
    input:
      'paragraph ***This is bold and italic text inside paragraph*** paragraph',
    output:
      'paragraph ***This is bold and italic text inside paragraph*** paragraph',
    description:
      "Does not convert bold italic element with '***' if it's in the middle of paragraph",
  },
  {
    input:
      'paragraph ___This is bold and italic text inside paragraph___ paragraph',
    output:
      'paragraph ___This is bold and italic text inside paragraph___ paragraph',
    description:
      "Does not convert bold italic element with '___' if it's in the middle of paragraph",
  },
];

export const notConvertedImage = [
  {
    input:
      '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat")',
    output:
      '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat")',
    description:
      "Does not convert Image element without title if it's on line alone",
  },
  {
    input:
      'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat") paragraph',
    output:
      'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg "octocat") paragraph',
    description:
      "Does not convert Image element without title if it's in the middle of paragraph",
  },
  {
    input:
      '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg)',
    output:
      '![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg)',
    description:
      "Does not convert Image element without title if it's on line alone",
  },
  {
    input:
      'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg) paragraph',
    output:
      'paragraph ![image of octocat](https://myoctocat.com/assets/images/base-octocat.svg) paragraph',
    description:
      "Does not convert Hyperlink Image element without title if it's in the middle of paragraph",
  },
];

export const notConvertedEscapedElements = [
  {
    input: '\\[Escaped GitHub Pages\\](https://pages.github.com/)',
    output: '\\[Escaped GitHub Pages\\](https://pages.github.com/)',
    description:
      "Does not convert escaped Hyperlink element if it's on line alone",
  },
  {
    input:
      'paragraph \\[Escaped GitHub Pages\\](https://pages.github.com/) paragraph',
    output:
      'paragraph \\[Escaped GitHub Pages\\](https://pages.github.com/) paragraph',
    description:
      "Does not convert escaped Hyperlink element if it's in the middle of paragraph",
  },
  {
    input: '\\~\\~This is escaped strikethrough text\\~\\~',
    output: '\\~\\~This is escaped strikethrough text\\~\\~',
    description:
      "Does not convert escaped strikethrough element with '~~' if it's on line alone",
  },
  {
    input:
      'paragraph \\~\\~This is escaped strikethrough text inside paragraph\\~\\~ paragraph',
    output:
      'paragraph \\~\\~This is escaped strikethrough text inside paragraph\\~\\~ paragraph',
    description:
      "Does not convert escaped strikethrough element with '~~' if it's in the middle of paragraph",
  },
  {
    input: '\\*This is escaped italic text\\*',
    output: '\\*This is escaped italic text\\*',
    description:
      "Does not convert escaped italic element with '*' if it's on line alone",
  },
  {
    input: '\\_This is escaped italic text\\_',
    output: '\\_This is escaped italic text\\_',
    description:
      "Does not convert escaped italic element with '_' if it's on line alone",
  },
  {
    input:
      'paragraph \\*This is escaped italic text inside paragraph\\* paragraph',
    output:
      'paragraph \\*This is escaped italic text inside paragraph\\* paragraph',
    description:
      "Does not convert escaped italic element with '*' if it's in the middle of paragraph",
  },
  {
    input:
      'paragraph \\_This is escaped italic text inside paragraph\\_ paragraph',
    output:
      'paragraph \\_This is escaped italic text inside paragraph\\_ paragraph',
    description:
      "Does not convert escaped italic element with '_' if it's in the middle of paragraph",
  },
  {
    input: '\\*\\*This is escaped bold text\\*\\*',
    output: '\\*\\*This is escaped bold text\\*\\*',
    description:
      "Does not convert escaped bold element with '**' if it's on line alone",
  },
  {
    input: '\\_\\_This is escaped bold text\\_\\_',
    output: '\\_\\_This is escaped bold text\\_\\_',
    description:
      "Does not convert escaped bold element with '__' if it's on line alone",
  },
  {
    input:
      'paragraph \\*\\*This is escaped bold text inside paragraph\\*\\* paragraph',
    output:
      'paragraph \\*\\*This is escaped bold text inside paragraph\\*\\* paragraph',
    description:
      "Does not convert escaped bold element with '**' if it's in the middle of paragraph",
  },
  {
    input:
      'paragraph \\_\\_This is escaped bold text inside paragraph\\_\\_ paragraph',
    output:
      'paragraph \\_\\_This is escaped bold text inside paragraph\\_\\_ paragraph',
    description:
      "Does not convert escaped bold element with '__' if it's in the middle of paragraph",
  },
  {
    input: '\\*\\*\\*This is escaped bold and italic text\\*\\*\\*',
    output: '\\*\\*\\*This is escaped bold and italic text\\*\\*\\*',
    description:
      "Does not convert escaped bold italic element with '***' if it's on line alone",
  },
  {
    input: '\\_\\_\\_This is escaped bold and italic text\\_\\_\\_',
    output: '\\_\\_\\_This is escaped bold and italic text\\_\\_\\_',
    description:
      "Does not convert escaped bold italic element with '___' if it's on line alone",
  },
  {
    input:
      'paragraph \\*\\*\\*This is escaped bold and italic text inside paragraph\\*\\*\\* paragraph',
    output:
      'paragraph \\*\\*\\*This is escaped bold and italic text inside paragraph\\*\\*\\* paragraph',
    description:
      "Does not convert escaped bold italic element with '***' if it's in the middle of paragraph",
  },
  {
    input:
      'paragraph \\_\\_\\_This is escaped bold and italic text inside paragraph\\_\\_\\_ paragraph',
    output:
      'paragraph \\_\\_\\_This is escaped bold and italic text inside paragraph\\_\\_\\_ paragraph',
    description:
      "Does not convert escaped bold italic element with '___' if it's in the middle of paragraph",
  },
];
