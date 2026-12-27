# POSTORA

A responsive React + Vite posts dashboard using JSONPlaceholder.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Features
- Fetches all 100 posts from JSONPlaceholder
- Loading, error, retry and refresh states
- Unique editorial image assigned to every post using a stable post-ID mapping
- Motion-powered entrance, scroll reveal and hover interactions
- Responsive navigation and layout
- No icon-library dependency; small inline SVG icons are used

## Image note
The post images use distinct, stable Unsplash photo IDs. They are not generated from the post text, but each post receives its own unique image URL. An internet connection is required to load remote images.