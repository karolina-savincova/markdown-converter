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
    input: 'paragraph[GitHub Pages](https://pages.github.com/) paragraph',
    output: 'paragraph[GitHub Pages](https://pages.github.com/) paragraph',
    description:
      "Does not convert Hyperlink element if it's in the middle of paragraph",
  },
];

export const notConvertedStrikethrough = [
  {
    input: '~~Strikethrough text~~',
    output: '~~Strikethrough text~~',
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
