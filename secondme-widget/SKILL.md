---
name: secondme-widget
description: >
  Embed a SecondMe avatar chat widget into any existing web project. Adds a
  floating chat bubble (bottom-right) that opens an iframe panel with the
  SecondMe avatar page. Use when the user asks to "add SecondMe widget",
  "embed SecondMe chat", "add chat bubble for SecondMe", "integrate SecondMe
  avatar into my site", or wants a floating chat widget powered by SecondMe.
  Supports plain HTML, React, Next.js, Vue, Nuxt, Svelte, SvelteKit, and
  any web framework.
---

# SecondMe Widget

Inject a floating chat widget (like Intercom) into an existing web project. The widget loads a SecondMe avatar page in an iframe.

## Inputs

Collect before proceeding:
1. **Avatar URL** — e.g. `https://second-me.cn/kevin/avatar/eb6aa9722bbb`
2. **Target project path** — the existing web project directory

## Workflow

### 1. Detect Tech Stack

Check `package.json` in the project root:

| Condition | Stack |
|-----------|-------|
| No `package.json`, has `index.html` | **PLAIN_HTML** |
| `"next"` in deps, has `app/` dir | **NEXTJS_APP_ROUTER** |
| `"next"` in deps, has `pages/` dir | **NEXTJS_PAGES_ROUTER** |
| `"react"` in deps (no next) | **REACT_SPA** |
| `"nuxt"` in deps | **NUXT** |
| `"vue"` in deps (no nuxt) | **VUE** |
| `"@sveltejs/kit"` in deps | **SVELTEKIT** |
| `"svelte"` in deps | **SVELTE** |
| Other | **GENERIC** (treat as PLAIN_HTML) |

### 2. Copy Widget Asset

Copy `assets/secondme-widget.js` to the project's static files directory:

| Stack | Copy to |
|-------|---------|
| PLAIN_HTML / GENERIC | Project root or wherever static files live |
| Next.js / React / Vue / Nuxt | `public/secondme-widget.js` |
| SvelteKit | `static/secondme-widget.js` |
| Svelte (Vite) | `public/secondme-widget.js` |

### 3. Inject Initialization Code

Read `references/framework-injection.md` for the detected stack's injection pattern. Replace `AVATAR_URL` with the actual avatar URL.

Key rules:
- **SSR frameworks (Next.js, Nuxt, SvelteKit):** Widget init MUST be client-only. Never access `document` at module top level.
- **Next.js App Router:** Component must have `'use client'` directive.
- **Nuxt 3:** Plugin file must end with `.client.ts`.

### 4. Verify

1. Run the project's build command (`npm run build` or equivalent) — check for no errors
2. Tell the user to open the page and click the purple bubble in the bottom-right corner
