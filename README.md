# Axiom

The Architect of Reality

Rewrite gravity on a five-by-five world. Guide every star into a golden orbit within ten moves.

## Playing

### Fill all the rings

Each arrow moves every star in the same direction. Land on all the gold rings at once within ten moves. Stars can leave rings again. A dark block stops a star.

### Two laws of motion

Under Fall, stars slide to the edge, a block or another star. Under Drift, each travels at most one square. Stars in a line can follow each other. An arrow that would move nothing is disabled.

### Rewrite

Switch between Fall and Drift at the cost of one move. The new law stays until changed. Par is the shortest solution. Any win within ten counts.

Use the arrow keys to pull and R to rewrite gravity.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 36 challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `axiom:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## The Ephemeris

The board changes from indigo to teal when you rewrite gravity. The control names the next law and the panel shows the current one. Every world in the second chapter needs at least two rewrites.

The casebook recommends twelve introductory cases, then twelve new challenges numbered 25–36. **More cases** keeps the rest of the original puzzles. Existing challenge numbers, saved moves, ratings and wins carry forward.

[Balance trials and reproduction instructions](audit/README.md) include solutions. To share a first playtest, send only the game.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Axiom/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
