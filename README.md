# anchitlahkar.vercel.app

Personal site of Anchit Lahkar. Next.js 15, TypeScript and plain CSS, with no animation or 3D libraries.

The page behind the text is `src/components/Field.tsx`: the hero's lattice drawn in 3D and moved by scrolling. It is decoration, stops with the hero's Pause button, and stays still for visitors who prefer reduced motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # checks the simulators
npm run build
```

## Change the content

Everything you'd normally edit is in `src/lib/data.ts`. The home page, the project pages (`/work/...`), `/resume`, the sitemap and the search metadata are all built from it.

- **Add a project:** add an entry to `PROJECTS`. It gets its own page and a row under "More projects".
- **Give it a live demo:** set `demo`. Demos are in `src/components/demos`.
- **Put it on the home page:** set `featured: true` and add its colours as `.band-<slug>` in `globals.css`. Projects alternate sides by themselves.
- **Update the résumé PDF:** with the dev server running, `npm run resume` prints `/resume` to `public/resume.pdf` using Chrome or Edge.

## How the interactive parts work

| Part | Logic | What it does |
|---|---|---|
| Name on the home page | `src/lib/surfaceCode.ts` | Rotated surface code with bit-flip errors and a greedy matching decoder |
| Q-Insight demo | `src/lib/statevector.ts` | Exact three-qubit statevector simulator |
| VANTAGE demo | `src/lib/flight.ts` | Works out which points one flight path can triangulate, on a synthetic scene |
| QSecureX demo | `TamperDemo.tsx` | AES-256-GCM through Web Crypto, in small numbered blocks |
| Alpha-Forge demo | `src/lib/ranking.ts` | Alpha-Forge's scoring formula and topic weights, on made-up stories |
| sqcc.in demo | `src/lib/agent.ts` | The overlap rule that limits the site's AI agent |
| Dreams Creation demo | `src/lib/race.ts` | Two approvals racing for one payment, with and without the guard |
| StadiumPulse demo | `src/lib/risk.ts` | The scoring formula from the StadiumPulse repository |

### The surface code in short

Data qubits sit on grid points and parity checks sit on the squares between them. A flipped qubit lights the checks it touches. The decoder sees only the lit checks, pairs up the nearest ones, and flips the qubits along the path between them.

Two different error patterns can light the same checks. If the decoder's fix and the real error differ by a closed loop, nothing is lost. If together they stretch from the top edge to the bottom, the stored bit has flipped and no check shows it. That's a logical error, and it's what "Cut it in two" causes.

## Fonts

Archivo and STIX Two Text are served from `src/fonts` under the SIL Open Font License.
