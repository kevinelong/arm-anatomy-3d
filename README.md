# arm-anatomy-3d

An interactive, self-contained page for a **simplified** upper-arm and shoulder model: pick a structure from the list or
click it on the model and the other side highlights the same one.

**Version 0.1.1** — the baseline: 18 structures, three tissue types or more, one HTML file with no dependencies, and one
check that keeps the page, this file and its own claims in agreement.

## What it is, and what it is not

It is an **illustrative model**: every muscle, tendon and bone is a volume I placed by hand from the descriptions in the
conversation that produced it, not a traced anatomical plate. It is not a medical reference and must not be used as one.

## Live, and locally

**https://kevinelong.github.io/arm-anatomy-3d/** — published from `main` / root on GitHub Pages.

    start index.html          # Windows: opens in your browser

No build step, no server, no network access — the file is the artefact.

## What is on the page

| | |
|---|---|
| 18 structures | muscles, a tendon, two bones, a superficial vein, a fascial region and a neurovascular groove |
| typing | every label carries its tissue type, as asked for in the conversation that started this |
| both directions | a click on the model highlights the list, and a click in the list orbits to that structure |
| orbit and zoom | drag to rotate, wheel to zoom, three camera presets |

## Check

    node tools/check.mjs

It asserts that the version in the page and in this README are the same number, that nothing is loaded from the network,
that no `<script src>` or stylesheet link has crept in, that at least fifteen structures are declared, that their ids are
unique and that every one of them carries a type.

## Licence

FSL-1.1-MIT — see `LICENSE.md`.
