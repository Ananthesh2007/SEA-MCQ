# SEA MCQ

An editorial, frontend-only MCQ practice platform for **Software Engineering and Applications** featuring 189 questions across five syllabus units, immediate answer feedback, explanations, and stratified Mixed Practice.

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **State & Persistence**: Zustand (`localStorage` with corruption-safe rehydration)
- **Icons**: Lucide React
- **Testing**: Vitest + jsdom

## Question Bank Structure

- **Unit 01**: Introduction to Software Engineering and SDLC (`51` questions)
- **Unit 02**: Software Design and Architecture (`48` questions)
- **Unit 03**: Software Testing and Quality Assurance (`30` questions)
- **Unit 04**: Software Project Management (`30` questions)
- **Unit 05**: Software Applications and Emerging Trends (`30` questions)
- **Mixed Practice**: `20` questions (4 randomly selected questions from each of the 5 units)

## Local Installation

```bash
npm install
```

## Development Commands

Start the local development server:

```bash
npm run dev
```

Run TypeScript type checking, linter, and unit tests:

```bash
npx tsc --noEmit
npm run lint
npm test
```

## Production Build

Generate the static production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Vercel Deployment

The repository includes [vercel.json](./vercel.json) configured for Vite SPA hosting:

- **Framework Preset**: `Vite`
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Fallback**: Rewrites all routes to `/index.html`
- **Security & Cache Headers**: Configured for `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and immutable `/assets/*` caching.

Deploy with Vercel CLI or by connecting the Git repository in the Vercel dashboard:

```bash
npx vercel --prod
```
