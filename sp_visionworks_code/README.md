# SP Visionworks

A static, single-page site for a physical 3D printing studio. Orders are enquiries sent through WhatsApp or email; the site does not collect or store customer data.

## Deploy on Cloudflare Pages

- **Direct Upload:** use `public/sp-visionworks-site.zip` from this project. The archive contains the compiled `index.html`, CSS, JavaScript, and local images at the correct paths.
- **Git integration:** choose Vite, set the build command to `pnpm build`, and set the output directory to `dist`. For a fresh upload after source changes, build with `pnpm install && pnpm build` and upload `dist`.

Cloudflare supplies HTTPS. After choosing the public domain, change `openGraph.image` in `.figma/make/site.json` to the full HTTPS URL of `/social-preview.jpg` before rebuilding so social crawlers can fetch it reliably.

## Replace the artwork

- The header, intro, and footer use the original, unmodified `public/media/logo.png`. The favicon in `public/logo-favicon.png` is a scaled copy of the same full image.
- Replace `vase.webp`, `dragon.webp`, `organizer.webp`, and `fox.webp` in `public/media/` with actual photos. Update gallery captions and alt text in `src/App.tsx`, then remove the concept-image labels.
- The Facebook link opens a Pages search for SP Visionworks because no direct Page address was supplied. Replace it with the exact URL when confirmed.
