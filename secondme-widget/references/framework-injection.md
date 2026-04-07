# Framework Injection Patterns

Read only the section matching the detected tech stack.

## Plain HTML

Add before `</body>`:

```html
<script src="/secondme-widget.js" data-avatar-url="AVATAR_URL"></script>
```

Copy `assets/secondme-widget.js` to the project's root or static directory.

## Next.js App Router

Create `components/SecondMeWidget.tsx`:

```tsx
'use client';
import { useEffect } from 'react';

export default function SecondMeWidget() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/secondme-widget.js';
    script.dataset.avatarUrl = 'AVATAR_URL';
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);
  return null;
}
```

Add `<SecondMeWidget />` in root `app/layout.tsx` inside `<body>`.

Copy `assets/secondme-widget.js` to `public/secondme-widget.js`.

## Next.js Pages Router

Add to `pages/_app.tsx`:

```tsx
import { useEffect } from 'react';

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/secondme-widget.js';
    script.dataset.avatarUrl = 'AVATAR_URL';
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);
  return <Component {...pageProps} />;
}
```

Copy `assets/secondme-widget.js` to `public/secondme-widget.js`.

## React (CRA / Vite)

Add to `src/App.tsx` (or root component):

```tsx
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/secondme-widget.js';
    script.dataset.avatarUrl = 'AVATAR_URL';
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);

  return (/* existing JSX */);
}
```

Copy `assets/secondme-widget.js` to `public/secondme-widget.js`.

## Vue 3 (Vite)

Add to `src/App.vue`:

```vue
<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  const script = document.createElement('script');
  script.src = '/secondme-widget.js';
  script.dataset.avatarUrl = 'AVATAR_URL';
  document.body.appendChild(script);
});
</script>
```

Copy `assets/secondme-widget.js` to `public/secondme-widget.js`.

## Nuxt 3

Create `plugins/secondme-widget.client.ts` (`.client` suffix = client-only):

```ts
export default defineNuxtPlugin(() => {
  const script = document.createElement('script');
  script.src = '/secondme-widget.js';
  script.dataset.avatarUrl = 'AVATAR_URL';
  document.body.appendChild(script);
});
```

Copy `assets/secondme-widget.js` to `public/secondme-widget.js`.

## Svelte / SvelteKit

Add to root `+layout.svelte` (SvelteKit) or `App.svelte` (plain Svelte):

```svelte
<script>
  import { onMount } from 'svelte';

  onMount(() => {
    const script = document.createElement('script');
    script.src = '/secondme-widget.js';
    script.dataset.avatarUrl = 'AVATAR_URL';
    document.body.appendChild(script);
  });
</script>
```

Copy `assets/secondme-widget.js` to `static/secondme-widget.js` (SvelteKit) or `public/secondme-widget.js`.

## SSR Safety Rule

All framework injections above are already client-safe (useEffect, onMounted, onMount, .client plugin). **Never** call `initSecondMeWidget` or access `document`/`window` at module top level in SSR frameworks.
