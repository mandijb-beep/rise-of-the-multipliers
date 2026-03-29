# Yarn Whisperer

A cozy, mobile-first web app that helps knitters and crocheters decide what to make with yarn they already have.

## Tech stack
- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/page.tsx`: screen flow (welcome → craft → yarn input → mood → results)
- `components/ScreenShell.tsx`: shared mobile-first shell
- `components/OptionButton.tsx`: reusable option button component
- `lib/recommendations.ts`: realistic placeholder recommendation logic
- `lib/types.ts`: shared domain types

## Placeholder recommendation logic
The current recommendation engine uses:
- yarn weight lookups for quick-win, practical, and cute base options
- yardage banding to provide stretch suggestions
- skein count and mood to generate a creative stash-friendly option

This is designed to be replaced later with pattern data or API-based suggestions.
