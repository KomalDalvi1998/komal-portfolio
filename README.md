# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Local portfolio images

All original images are included as real WebP files in `public/images`. The portfolio uses root-relative `/images/...` paths; it does not need Lovable's asset proxy to display images. No image has been resized, recompressed or replaced, and no layout has changed. Download the updated codebase before running the commands above.

Image inventory:
- `portrait.webp`: Home and About portrait.
- `approach.webp`: Approach workspace image.
- `beyond-work.webp`: About decorative image.
- `contact-greenery.webp`: Contact decorative image.
- `learnly-preview.webp`, `ira-preview.webp`, `aurea-preview.webp`, `nira-cover.webp`: project cards and case-study covers.
- `learnly-screen-1.webp` through `learnly-screen-4.webp`: Learnly screenshots.
- `ira-screen-1.webp` through `ira-screen-4.webp`: Ira screenshots.
- `aurea-screen-1.webp` through `aurea-screen-4.webp`: Studio Aurea screenshots.
- `nira-screen-1.webp` through `nira-screen-4.webp`: Nira screenshots.
- `contact-botanical.webp` and `nira-preview.webp`: earlier originals retained for completeness; not currently displayed.

`public/images/manifest.json` records file sizes and SHA-256 checksums for all 26 originals. The existing `src/assets/*.asset.json` files are retained only as source provenance and are no longer imported by the website. `public/favicon.svg` remains the local browser-tab icon.

Images work without a Lovable connection. The contact form still uses the existing Lovable Cloud service and requires the exported environment configuration and network access; this image fix does not change message delivery.
