# Urban Runner — Night City

A browser-based third-person 3D exploration prototype built with Three.js and Vite.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Controls
- WASD / arrow keys: move
- Shift: sprint
- Space: jump
- Mouse: orbit camera (drag)
- E: interact with nearby points of interest
- Esc: release pointer lock (where supported)

## Build
```bash
npm run build
```
The production site is generated in `dist/`.

## Current prototype scope
- Procedurally generated downtown block at night
- Wet-road material treatment, street lighting, illuminated windows, moving traffic and rain
- Third-person follow camera and keyboard controller
- Sprint, jump, collision boundaries and distance/pace HUD
- Interactive city points of interest
- Mobile touch controls

The character in this first milestone is a custom procedural humanoid rig assembled from Three.js meshes. Replace it with a production-quality skinned GLB and animation clips for the next visual-quality pass. The city geometry is generated at runtime; replace or augment it with authored PBR building/road assets for a higher-fidelity production build.

## Notes
This is a prototype, not a finished AAA game. It is intentionally structured so the player model, city assets, lighting and interactions can be upgraded independently.
