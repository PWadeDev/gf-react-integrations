# Astro Integration Example

A minimal Astro + React + TypeScript project that uses the generated CSS from the generative-forms library.

## Overview

This example demonstrates how to integrate [@generative-forms/react-form](https://www.npmjs.com/package/@generative-forms/react-form) into an Astro application with:

- **Astro** - Static site generator with island architecture
- **React** - Component-based UI via `@astrojs/react` integration
- **TypeScript** - Type safety
- **Generated CSS** - Uses the pre-built CSS from the library

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

This setup provides a minimal example showing how to use the generative-forms React library within an Astro project. The React form component is rendered as a client-side island using `client:load`. The library's CSS is imported directly from the package, so you don't need to configure any CSS framework.
