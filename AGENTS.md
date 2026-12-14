# Repository Guidelines

## Project Structure

This Next.js portfolio combines a scroll-driven canvas with an interactive 3D ID card. Keep page metadata in `app/page.tsx` and compose interactive sections in `app/HomeClient.tsx`. Define global styles and Tailwind theme tokens in `app/globals.css`.

- `components/` contains page sections, navigation, and the ID card scene.
- `hooks/` handles card physics, viewport size, and reduced-motion preferences.
- `lib/` holds site content and canvas texture generation.
- `public/` stores logos, thumbnails, and the 192 hero frames in `sequence/`.

Keep the Three.js scene client-only. After changing section layout, scroll past the hero and check that the sticky canvas stays behind subsequent sections.

## Development and Validation

Install locked dependencies with `npm ci`. Run `npm run dev` and open `http://localhost:3000`.

- `npm run lint` checks ESLint rules.
- `npm run type-check` checks TypeScript without emitting files.
- `npm run build` creates the production bundle. Run it without RTK in interactive tmux with `remain-on-exit` enabled.
- `npm run start` serves the production build.

## Coding Style

Use two-space indentation, double quotes, and semicolons in TypeScript and TSX. Match PascalCase component filenames to their exports, such as `ThemeToggle.tsx`. Use camelCase for functions and prefix hooks with `use`, as in `useViewportState.ts`. Use `@/` imports across directories.

## Testing

Run `npm test` for Vitest with jsdom. Place unit tests under `tests/` with a `.test.ts` or `.test.tsx` suffix. No coverage threshold is configured.

Add Chromium browser tests under `tests/e2e/*.spec.ts`. Run `npm run test:e2e` against a running local server on port 3000. Playwright builds and starts the app if the port is free, so use the same tmux setup in that case.

## Commits and Pull Requests

Follow recent history with a short lowercase prefix and imperative summary, such as `fix: restore interactive 3D badge`. Describe the user-visible change, link related issues, and list checks run. Include desktop and mobile screenshots for layout changes or a short recording for motion changes.
