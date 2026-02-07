# Turbopack iframe dynamic import bug - Minimal Reproduction

This repository demonstrates a bug in Next.js 16 with Turbopack where dynamic imports (`next/dynamic`, `React.lazy`) silently hang when rendered inside an iframe via `createPortal`.

## The Problem

When using Next.js 16 with Turbopack, dynamic import calls never resolve or reject when the dynamically-imported component is rendered inside an iframe using React's `createPortal`. The promise simply hangs forever with no errors in the console.

**The same code works correctly with webpack.**

## Environment

- **Next.js**: 16
- **React**: 19
- **Build tool**: Turbopack (broken) vs Webpack (works)

## Branches

- **`main`**: Configured to build with Turbopack (demonstrates the bug)
- **`webpack`**: Configured to build with webpack (works correctly)

The only difference between branches is the `vercel.json` configuration:
- `main`: `"buildCommand": "next build --turbo"`
- `webpack`: `"buildCommand": "next build --webpack"`

## Quick Start

### Install dependencies

```bash
npm install
```

### Run locally with Turbopack (to see the bug)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**You may need to hard-refresh a few times** - the issue is somewhat random but consistent once it appears.

### What you'll see

1. **Section 1** (outside iframe): Both dynamic imports resolve and render correctly ✅
2. **Section 2** (iframe, static import): Renders correctly ✅
3. **Section 3** (iframe, next/dynamic): Shows "Loading (next/dynamic)..." forever ❌
4. **Section 4** (iframe, React.lazy): Shows "Loading (React.lazy)..." forever ❌

### Run with webpack (to verify it works)

To test with webpack locally:

```bash
npm run build -- --webpack
npm start
```

You can hard-reload as much as you want - it always works with webpack.

## Technical Details

### Components

- **`src/components/HelloWorld.tsx`**: A simple component that we dynamically import
- **`src/components/IframePortal.tsx`**: A client component that renders children inside an iframe using `createPortal`
- **`src/app/page.tsx`**: Demonstrates the bug in four scenarios

### Root Cause

The iframe's `srcDoc` attribute is key to the reproduction. The iframe creates a separate browsing context, and Turbopack's chunk loading likely fails silently because it cannot find or inject chunks into the iframe's document.

### Observations

- **No errors** in the browser console or terminal
- The dynamic import promise never settles (never resolves, never rejects)
- Static imports work fine in all cases
- Dynamic imports outside iframes work fine
- The bug is reproducible but somewhat random - hard refreshes may be needed

## Expected Behavior

Dynamic imports should resolve correctly when the importing component is rendered inside an iframe via `createPortal`, the same way they work:
- Outside the iframe
- With webpack builds

## Actual Behavior

The dynamic import promise sometimes never resolves or rejects. The component is permanently stuck in its loading state with no errors logged anywhere.

## Deployment

This repository is configured for Vercel deployment:

- **Main branch**: Automatically deploys with Turbopack (demonstrates the bug)
- **Webpack branch**: Automatically deploys with webpack (works correctly)

## Contributing

This is a minimal reproduction repository. If you have insights or fixes, please open an issue or PR!

## License

MIT
