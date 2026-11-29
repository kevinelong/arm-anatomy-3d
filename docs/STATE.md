# State — 2026-11-29

**v0.1.1**, published. The single file `index.html` is the product; everything else is the record around it.

## Where it came from

An AI conversation about labelling a photograph of a raised, medially rotated arm. Its last artefact was an HTML 3D page
that did not run: the pasted source carried `color:,` placeholders, a truncated array and mismatched braces. This
repository is that idea rebuilt as a working file, with the structure list the conversation converged on — including the
items it said were visible but unlabelled (medial epicondyle, brachialis, brachioradialis) and the corrections it recorded
(triceps heads not swapped, the biceps tendon at the cubital fossa rather than the posterior arm).

## What works, measured

- `node tools/check.mjs` → all checks pass: one version number on both surfaces, no network references, 18 structures with
  unique ids and a type each.
- The page loads and renders off the local filesystem; orbit, zoom, both-direction selection and the label toggle are wired.

## Published, measured

- Repository **`github.com/kevinelong/arm-anatomy-3d`**, public, `main` at `be1ae06`.
- **Pages built** from `main` / root (`gh api repos/.../pages` → `status: built`).
- **The live URL serves the file**: `https://kevinelong.github.io/arm-anatomy-3d/` → HTTP 200, and the served HTML carries
  `<title>Upper arm &amp; shoulder anatomy — interactive` and `const VERSION = '0.1.1'`. A browser opened it and counted
  18 list items.

## Next
- The model is hand-placed. A better version would separate the *geometry data* from the renderer so a second view (a real
  posterior projection) can be added without touching the drawing code.
- No tests exist for the interaction itself — only for the file's invariants. A browser test would be the next honest step
  if the page grows.
