# Markdown converter

TypeScript script that converts a Markdown file to HTML. Does not convert ignored elements.

## List of markdown elements converting

- headings 1 to 6
- hyperling
- strikethrough
- italic
- bold
- bold and italic
- paragraph
- image

## Prerequisites

- Node.js installed and dependencies installed (`npm install`)

## Setup

1. Name a Markdown file using only alphanumeric characters and dashes (`-`), with a `.md` or `.MD` extension.
2. Place the file in `src/` alongside `src/index.ts`.
3. In the `.env` file at the project root, set `MARKDOWN_FILE` to the file's relative path. The relative path length must be max 100 characters.

## Run script

run command

```
npm run start
```
