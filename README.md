<div align="center">
  <img src="docs/media/spiral-overview.jpg" alt="The Walter Russell Octave Spiral interactive 3D atlas" width="100%" />
  <h1>Walter Russell’s Octave Spiral</h1>
  <p><strong>An interactive, source-aware exploration of a historical wave-octave model.</strong></p>
  <p>Six 3D views · Eight camera projections · Ten octave layers · 125 searchable chart records</p>
  <p><a href="https://OctaveSpiral.replit.app"><strong>Open the complete interactive app →</strong></a></p>
  <p>The full experience is live in your browser now—no installation required. This repository is for exploring, inspecting, and running the source yourself.</p>
</div>

> This project documents Walter Russell’s historical model. It does not present that model as modern scientific consensus or as a replacement for established chemistry and physics.

## Explore the interface

The 3D atlas connects the model’s visual language to its historical charts. Drag to orbit, use the view controls to inspect the model, and open the periodic table to explore the source-ordered records alongside the supplied reference scans.

### Live 3D field and periodic-table tour

This 25 fps recording follows the running app through the ten-octave spiral, source-ordered element table, tone matrix, and live X, Y, and Z clipping planes.

![25 fps live-app tour of the ten-octave spiral, interactive periodic table, tone matrix, and X, Y, and Z cross-sections](docs/media/field-tour.gif)

### Eight camera projections

This 25 fps recording moves through all eight camera projections using the app’s live controls and eased 3D camera.

![25 fps live-app tour of the isometric, polar, equatorial, axial, diagonal, slice, core, and vortex camera projections](docs/media/projection-tour.gif)

Every animation frame comes from the running 3D renderer at a fixed 40 ms step. The tours use no duplicated frames or slideshow timing.

| Interactive stepped-wave table | Interactive tone matrix |
| --- | --- |
| ![Searchable historical element records arranged on the source-derived stepped wave](docs/media/periodic-table.jpg) | ![Source records arranged in the interactive tone matrix](docs/media/tone-matrix.jpg) |

### Adjustable workspace and live source comparison

| Adjustable 3D and table split | Full-screen periodic table |
| --- | --- |
| ![The 3D model remains live beside the source-linked cross-section studio](docs/media/cross-section-studio.jpg) | ![The periodic table fills the screen with its record inspector beside it](docs/media/full-table.jpg) |

![Source-chart gallery with live-comparison actions](docs/media/source-reference-gallery.jpg)
![The cross-section studio compares the live selected record with its unchanged animated cubical reference scan](docs/media/cross-section-source.jpg)
![Mobile cross-section studio with source selector, playback controls, and sound-on state](docs/media/mobile-table.png)

The screenshots and GIF tours capture the running app interface; the archival scans remain separate source files, are shown unchanged in the app’s plate gallery, and are documented in [Asset credits and scope](ASSET-CREDITS.md).

The responsive screenshot uses an iPad-portrait viewport.

## What you can do

- Explore six 3D model views, ten octave layers, and eight camera projections.
- Orbit, pan, zoom, isolate octaves, adjust visual layers, and inspect live X, Y, or Z clipping planes.
- Play or pause the source-order sweep; enable **SOUND ON** to hear a synthesized model tone for each record as it passes.
- Search and filter all 125 source records, switch between the source-derived wave and matrix layouts, and inspect individual records.
- Compare the interactive model with 12 table-specific source charts, including radial, spiral, octave-cycle, and cubical references.
- Resize the desktop 3D/table split, swap which side holds the table, or expand the table to fill the screen.
- Double-click or double-tap the phase, amplitude, or speed slider to restore its documented default.
- Use keyboard navigation and reduced-motion preferences in the element table.
- Open any reference scan unchanged, or compare it in the cross-section studio with its linked camera view and selected octave.

Audio tones are synthesized interface illustrations. They are not measurements or evidence of physical resonance.

## Model and control guide

| Area | Available views and controls |
| --- | --- |
| 3D models | Unified, ten-octave, clock-spring, gravity-foci, cube-field, and twin-vortex views |
| Camera projections | Isometric, polar, equatorial, lens/inertia, diagonal, slice, core, and vortex |
| Octave navigation | All layers or one of the ten individual octave layers |
| Periodic table | Stepped wave, tone matrix, source-linked cross-section studio, and 12-chart gallery |
| Cross-sections | X, Y, or Z plane, adjustable depth, and plane visibility |
| Workspace layout | Adjustable 3D/table split, side swap, and full-screen table mode |
| Playback controls | Phase, amplitude, speed, and double-click/double-tap default reset |
| Accessibility | Searchable records, keyboard navigation, semantic controls, and reduced-motion support |

![Diagram showing how archival sources, structured records, the stepped-wave view, and live 3D sections connect](docs/media/architecture.svg)

## Run locally

Requirements: Node.js 22.12 or newer and pnpm 10.26.1.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To verify a release build:

```sh
pnpm typecheck
pnpm test
BASE_PATH=./ pnpm build
pnpm preview
```

The static build is written to `dist/public`. There is no application database, sign-in, or user-data backend. The same source also runs in the Replit workspace with:

```sh
pnpm --filter @workspace/octave-spiral run dev
```

## How the chart is represented

The nine-octave stepped-wave layout follows the supplied renderer’s geometry and source ordering. The element records live in `src/periodic-elements.json`; the table renderer and interactions are in `src/periodic-table.ts`.

The source chart prints a total of **121 units**, while its supplied data contains **125 distinct records**. This project preserves all 125 records and calls out the discrepancy rather than removing or inventing records to force a match. The integrity tests check the record count, unique IDs, and local plate references; they do not validate Russell’s scientific claims.

## Project map

```text
index.html                    3D scene, controls, historical plate metadata
src/periodic-table.ts         Search, source-derived geometry, cross-sections
src/periodic-elements.json    Structured historical chart records
src/periodic-table.css        Periodic-table and responsive layout styles
src/experience.css            Tailwind entry and site styles
public/plates/                Separate archival and reference image files
docs/media/                   README screenshots, tour GIFs, and architecture diagram
tests/                        Source and asset integrity checks
```

## Sources, rights, and license

The code license is MIT. It applies to the project’s original code and documentation only; it does **not** automatically license archival images or source-derived historical data. See [ASSET-CREDITS.md](ASSET-CREDITS.md) for the current inventory and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for software dependency notices.

Historical claims and labels are attributed to the supplied chart material where known. Image source, publication, and permission records should be added as they are confirmed. The MIT license does not grant rights to third-party material.

## Contributing

Bug reports, source corrections, accessibility improvements, and reproducible geometry tests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes. Please preserve the source chart’s geometry unless a change is explicitly presented as a separate interpretation.

## Security and privacy

This is a static visualization. It does not collect accounts or save visitor data. Read [SECURITY.md](SECURITY.md) to report a security issue.
