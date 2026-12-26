# Axiom · Perihelion

The pilot with less elapsed time always moves next. A single burn may give away three moves.

**Design review** · [Read the brief and six sample pieces](DESIGN.md) · [Inspect the vocabulary and first experiments](RESEARCH.md)

This branch starts a new solo phone game. Running the app shows the original installation and screen checks. There is no game engine or opponent on this branch yet.

## What carries forward

The [phone framework](src/frame/README.md) supports installation, safe areas, offline play and updates. The original scaffold comes from [`003bcda`](https://github.com/hamorjoshua/Axiom/tree/003bcda6fa791cffbcd5005d779c6e4447110149). The [previous game at the branch point](https://github.com/hamorjoshua/Axiom/tree/5eac6be8aa53ea8be51d1d03f8c99bd3e1c5be69) keeps its own rules, artwork, cases, tests and progress format. Give the new game a fresh storage key and leave previous saves alone.

This branch is for design review. Merging it by itself would publish the framework check in place of the live game.

## Running the frame

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |
