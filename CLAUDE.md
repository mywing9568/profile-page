# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal profile built with React 19, TypeScript, and Vite. There is no backend, routing, or state management — the page renders one component tree from a single static data object.

## Commands

```sh
npm install
npm run dev      # start dev server with HMR (Vite)
npm run build    # tsc -b (type-check) then vite build
npm run lint     # oxlint
npm run preview  # serve the production build locally
```

There is no test suite configured. There is no `tsc --noEmit` alone command; type-checking happens as part of `npm run build` via `tsc -b`.

## Architecture

- `src/data/profile.ts` is the single source of truth for page content (name, title, bio, skills, social links). This is the file to edit when changing what the page displays — component code should stay generic and read from this data rather than hard-coding content.
- `src/App.tsx` composes the page from `profile` data and two presentational components under `src/components/`: `Avatar` (renders initials derived from the name) and `SocialLinks` (renders the link list, mapping each link's `icon` field to either an inline SVG or a `<use>` reference into `public/icons.svg`).
- `public/icons.svg` is an SVG sprite (`<symbol>` per icon) referenced via `<use href="/icons.svg#name-icon">`. Only `github-icon` and `x-icon` are currently used; `discord-icon`, `bluesky-icon`, `documentation-icon`, and `social-icon` are leftover from the Vite template and unused.
- Theming is CSS custom properties defined in `src/index.css` (`--text`, `--bg`, `--accent`, etc.), with a `prefers-color-scheme: dark` override block redefining the same variables. `src/App.css` holds profile-card-specific styles and assumes those variables exist — new component styles should consume the existing variables rather than hard-coding colors, so dark mode keeps working automatically.
- Sprite-based social icons are recolored for dark mode via a CSS `filter: invert(1) brightness(2)` (see `.link-icon:not(.link-icon-stroke)` in `App.css`), since the sprite paths use hard-coded fill colors rather than `currentColor`. The inline email icon avoids this by using `stroke="currentColor"` and the `.link-icon-stroke` class. Keep this distinction in mind when adding new icons.
- Linting is via `oxlint` (`.oxlintrc.json`), not ESLint.
