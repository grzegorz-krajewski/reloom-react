# Reloom React

Reloom React is a front-end prototype of a wardrobe and personal style app focused on three areas: **style**, **order**, and **circulation**.

The app helps users:

- discover their style direction through a swipe-based flow,
- build a lightweight wardrobe inventory,
- track item status such as wearing, washing, repairing, selling, swapping, or donating,
- see a simple style profile generated from their interactions.

This version is intentionally **front-only** and uses **mock data + localStorage** instead of a real backend.

## Current scope

Reloom currently includes:

- **Welcome screen** introducing the product direction
- **Start path screen** with multiple onboarding entry points
- **Swipe flow** for intuitive style preference selection
- **Style result screen** with a generated archetype and score summary
- **Home dashboard** with profile insight, progress blocks, and recent wardrobe items
- **Wardrobe view** listing saved items
- **Add item form** for creating new wardrobe entries
- **Wardrobe item details**
- **Profile screen** with style summary and project status

The app stores swipe answers and wardrobe items locally in the browser using `localStorage`.

## Tech stack

- **React 18**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **Framer Motion**

## Project structure

    src/
      app/
        router.tsx
      components/
        TabBar.tsx
      lib/
        api.ts
        storage.ts
      mocks/
        styleCards.ts
      pages/
        AddItemPage.tsx
        HomePage.tsx
        ProfilePage.tsx
        StartPathPage.tsx
        StyleResultPage.tsx
        SwipePage.tsx
        WardrobeItemPage.tsx
        WardrobePage.tsx
        WelcomePage.tsx
      main.tsx
      styles.css

## How it works

### 1. Style discovery

Users go through a swipe-based flow where they react to style cards. These choices are saved locally and used to generate a simple style profile.

### 2. Style profile

Based on swipe answers, Reloom calculates a lightweight profile with:

- archetype,
- description,
- traits,
- style score,
- order score,
- care score,
- circulation score.

### 3. Wardrobe management

Users can add wardrobe items with:

- name,
- category,
- color,
- optional brand,
- status,
- image URL.

Items are saved in local storage and shown in the wardrobe and home screens.

## Local persistence

This prototype uses browser storage only.

Stored keys:

- `reloom_swipes`
- `reloom_items`

That makes the project very easy to run and demo without any backend setup.

## Run locally

    npm install
    npm run dev

Then open:

    http://localhost:5173

## Build for production

    npm run build
    npm run preview

## Version

Current package version:

    0.2.0

## Product direction

Reloom is currently a **more polished front-only version** of the concept.

The next natural step would be one of these directions:

- deeper UI/UX iteration,
- replacing mocks with a real API,
- connecting the app to a FastAPI backend,
- user accounts and cloud sync,
- image upload instead of image URL input,
- better wardrobe filtering and categorization,
- recommendation and wardrobe insight logic.

## Why this project

This repository is a practical prototype showing how a fashion / wardrobe product can combine:

- emotional style discovery,
- personal organization,
- item lifecycle thinking,
- lightweight, mobile-friendly interaction patterns.

It is a good base for further product design, frontend iteration, or backend integration.

## Notes

- This is not a full production app yet.
- Data is not shared between devices.
- Refresh-safe persistence depends on the current browser local storage.
- The app currently uses mock logic for profile generation and style cards.

## Author

**Grzegorz Krajewski**

Repository: `grzegorz-krajewski/reloom-react`
