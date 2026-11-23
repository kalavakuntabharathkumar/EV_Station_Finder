# EV Charging Station Finder (Mobile + Web)

A small monorepo with an Expo app for drivers, a React/Vite admin page, and a shared JavaScript package for station data and filtering.

## Requirements
- Node.js 18+
- npm 9+
- Expo Go for testing on a phone (or an Android/iOS simulator)

## Install and run
From the repository root:
```bash
npm install
npm run web
```
In another terminal:
```bash
npm run mobile
```
The web dashboard is served by Vite. Expo prints a QR code for the mobile app.

## What is included
- 40 sample stations across Bengaluru, Hyderabad, Chennai and Pune.
- Mobile filters for connector type, availability and text search.
- A shortlist toggle on each station card.
- Web admin form to add and edit stations.
- Four shared helper modules (connector constants, sample data, filters and station updates) used by both applications.
- Memoized mobile station cards and a `FlatList` configured with render window settings.

## Project layout
```text
apps/
  mobile/       Expo React Native application
  web/          React admin dashboard
packages/
  shared/       Station seed data and filter helpers
```

## Data storage
This starter uses in-memory sample data. Changes made in the admin dashboard are kept in React state and reset on refresh. Add an API and persistent database before using it as a live charging network directory.

## Checks
Run the shared package tests:
```bash
npm test
```
The tests cover the seed count, combined filters and station updates. To profile list rendering, open React Native DevTools / React DevTools Profiler, record a filter change and compare committed renders.
