# Next.js Integration Example

A minimal Next.js + React + TypeScript project that uses the generated CSS from the generative-forms library.

## Overview

This example demonstrates how to integrate [@generative-forms/react-form](https://www.npmjs.com/package/@generative-forms/react-form) into a vanilla Next.js application with:

- **Next.js** - Full-stack React framework with App Router
- **React** + **TypeScript** - Component-based UI with type safety
- **Generated CSS** - Uses the pre-built CSS from the library

## Getting Started

```bash
npm install
npm run dev
```

## Note on `"use client"`

The `GenerativeForm` component uses client-side React features (state, effects, event handlers), so any page or component that renders it must include the `"use client"` directive at the top of the file.

## Project Structure

This setup provides a minimal example showing how to use the generative-forms React library with its built-in styles. The library's CSS is imported directly from the package, so you don't need to configure any CSS framework.
