# CaptionMM

CaptionMM turns Burmese speech in videos into editable Burmese captions.

![The CaptionMM landing page, with a sample video and its Burmese captions](docs/landing-page.png)

## Status

CaptionMM is in development. You can choose a video and try the full caption editor, but the captions are samples for now.

| Part | Status |
| --- | --- |
| Landing page in Burmese and English | Working |
| Video checks (length, size, format) | Working |
| Caption editing, styling, positioning and animation | Working |
| Captions written from the video's speech, using Gemini | Planned |
| Download as MP4 or `.srt` | Planned |
| Daily limits checked on a server | Planned, counted in the browser for now |

Until speech-to-text is added, your video never leaves your browser.

## Features

- **Edit every line.** Burmese words that sound alike can be spelled differently, so each caption can be corrected. Changes show on the video as you type.
- **Style the captions.** Change the size, weight, alignment, colour, outline, background and shadow.
- **Place them anywhere.** Drag a caption or use the arrow keys. It snaps to the edges and centre, and always stays inside the video.
- **Animate them.** Choose Fade, Pop, Slide up, Type on or Bounce, and set the speed.
- **Use wide or tall videos.** The preview takes the shape of the video.
- **Switch language.** The site is in Burmese by default, with an English version.

Videos can be up to 60 seconds and 25 MB, with 3 videos a day. No account is needed.

## Run it locally

You need Node.js 20.19 or later in version 20, or 22.12 or later.

```sh
git clone https://github.com/WunnaAg/captionmm.git
cd captionmm
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Serves the built site |

`npm run dev` doesn't run the serverless function in `api/`. To run both together, use `npx vercel dev`.

### Environment variables

| Name | Used for |
| --- | --- |
| `GEMINI_API_KEY` | Speech-to-text, once it is added. The site runs without it today. |

For local use, put it in `.env.local`, which Git ignores. `/api/health` reports whether the key is set, but never shows the key.

## Deploy

The project is set up for [Vercel](https://vercel.com). Import the repository, and add `GEMINI_API_KEY` in the project's environment variables when it is needed. `vercel.json` sends page addresses such as `/editor` to the app, so they can be opened directly.

## How it is built

React, TypeScript, Vite, Tailwind CSS and React Router, with a Vercel serverless function. The fonts are Lexend for Latin text and Noto Sans Myanmar for Burmese.

| Path | What is there |
| --- | --- |
| `api/` | Serverless functions |
| `src/pages/` | The landing page and the editor page |
| `src/components/` | Landing page sections, with the sample player in `demo/` and the editor in `editor/` |
| `src/lib/captionStyle.ts` | Caption settings, scaling and positioning rules |
| `src/lib/readVideo.ts` | Video checks |
| `src/lib/uploadLimit.ts` | The daily limit |
| `src/captionmm-*-content.json` | Page text in both languages |
| `src/keepPhrases.ts` | Burmese line breaking |

### Burmese text

- **Line breaks:** browsers can split a line in the middle of a Burmese syllable. `keepPhrases.ts` adds invisible word joiners, so lines break at the spaces between phrases instead.
- **Line height:** body text uses a line height of 1.9, so stacked characters have room.

## Author

A portfolio project by [Wunna Aung](https://github.com/WunnaAg).
