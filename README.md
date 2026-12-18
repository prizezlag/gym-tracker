# Gym tracker

A workout tracker that runs in the browser: log sets and runs, follow your weekly streak, progress charts, the muscle
heat map and muscle recovery.

**Open it:** https://prizezlag.github.io/gym-tracker/

## On iPhone

1. Open the address in Safari.
2. Use Share › Add to Home Screen.
3. Open it from the Home Screen. It opens full screen, works offline at the gym, and Safari won't clear its data.

## Your workouts

They are saved in the browser on each device, not in this repository, so this website does not sync between devices.
To move workouts from the Claude version: Profile › Export JSON backup there, then Profile › Restore from backup here.

## Files

This is the built site: `index.html` (the whole app in one file), `manifest.webmanifest` and icons for the Home Screen,
and `sw.js`, which keeps a copy for offline use. It is built from the Gym Tracker project with `npm run build:web`.
