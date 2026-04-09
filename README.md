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

```txt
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
