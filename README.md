# Magic Prompt

A free, local-first prompt builder for turning rough ideas into structured AI prompts.

## What it includes

- Quick and Advanced builder modes
- Marketing, research, coding, writing, data-analysis, and custom templates
- Task-specific suggestion popovers for every prompt field
- Full and concise prompt previews
- Model-format adapters for Markdown, XML-style, and labeled prompts
- Transparent prompt-essential checklist
- Automatic browser-local draft saving
- JSON draft import/export and Markdown download
- Responsive, keyboard-accessible interface

No API key, account, server database, or environment variable is required. Prompt generation happens entirely in the browser.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production output is written to `dist/`.

## Editing templates and suggestions

- `src/data.ts` contains categories, examples, placeholders, default instructions, and field suggestions.
- `src/prompt.ts` contains prompt rendering, model formatting, and quality checks.
- `src/App.tsx` contains the builder interface and local draft actions.
- `src/styles.css` contains the responsive visual design.

Model names are formatting profiles only. They do not imply tested or endorsed model performance.

## Deployment

This is a static Vite application. On Vercel, use:

- **Framework:** Vite
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Output directory:** `dist`

No environment variables are needed.