Done by: Lev Saltsyn
# React Onboarding — Test Task 

A 3-screen onboarding flow built with React + TypeScript (Vite) and styled with
Tailwind CSS. State is shared between steps, persisted to `localStorage`, and
restored after a page reload.

🔗 **Live demo:** https://onboarding-test-task.web.app/

## Features

**Screen 1 — Main wish**
- 5 options, single selection
- Selected option is visually highlighted
- "Continue" is enabled only after a selection is made

**Screen 2 — Goal weight**
- Weight input field with an lbs / kg unit toggle
- Range validation per unit (lbs: 22–485, kg: 10–200)
- Range hint turns red when the value is invalid
- A "Goal" summary card appears once the value is valid
- "Continue" is enabled only when the value is valid

**Screen 3 — Loading**
- Animated circular progress from 0% to 100%
- Testimonial / review card
- "Reset" button appears once loading completes and returns to step 1

**General**
- Functional components + hooks, fully typed (TypeScript strict mode)
- Code split into small, single-responsibility components
- Top progress bar + smooth enter transition between steps
- Current step and entered data survive a page reload (`localStorage`)
- Respects `prefers-reduced-motion`

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

## Project structure

```
src/
├── components/
│   ├── Onboarding.tsx        # flow controller: state, persistence, navigation
│   ├── TopBar.tsx            # back button + progress bar
│   ├── Button.tsx            # shared gradient button
│   ├── UnitToggle.tsx        # lbs / kg segmented toggle
│   ├── CircularProgress.tsx  # SVG progress ring
│   ├── ReviewCard.tsx        # testimonial card
│   └── steps/
│       ├── GoalStep.tsx      # screen 1
│       ├── WeightStep.tsx    # screen 2
│       └── LoadingStep.tsx   # screen 3
├── hooks/
│   └── usePersistentState.ts # useState mirrored to localStorage
├── utils/
│   └── weight.ts             # weight validation
├── types/
│   └── onboarding.ts         # shared types
└── constants.ts              # goals, weight limits, review, storage key
```

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build -> dist/
npm run preview  # preview the production build
```

## Deployment (Firebase Hosting)

The repo includes `firebase.json` configured to serve the `dist/` build as a
single-page app.

```bash
npm install -g firebase-tools
firebase login
# set your project id in .firebaserc (replace "your-project-id")
npm run build
firebase deploy
```
