# ContrAltoJS — Xerox Alto

The **Xerox Alto** is where almost everything here begins. The 1973 research machine from Xerox PARC invented the bitmap screen, the mouse, overlapping windows and the desktop metaphor — a decade before the world could buy any of them. It runs on **ContrAltoJS**, a pure-JavaScript Alto emulator by **Seth Morabito** and **Vanessa Freudenberg** (codefrau), ported from Living Computers' C# **ContrAlto**. ContrAltoJS is **AGPL-3.0**, so unlike the rest of the shelf this bundle carries the engine's licence rather than the repo's, and the live page links to the corresponding source. See [[Roadmap]] for how a 1973 workstation anchors a collection of the machines that changed history.

## A small fork, kept honest

The engine is used almost untouched, from the [`Retro-Jack/ContrAltoJS`](https://github.com/Retro-Jack/ContrAltoJS) fork. Two backwards-compatible changes, both in the fork's `GENX-CHANGES.md`:

- **`js/main.js`** — the disk-image host is read from `window.ALTO_IMAGE_BASE` where a page sets it, falling back to the original hard-coded URL, so GenX-DOS can serve the packs from its own bundle while the stock `index.html` behaves exactly as upstream intended.
- **`js/system.js`** — `loadPack(url, onLoaded)` gains an optional callback, fired once the pack is actually in the drive, so the page can auto-boot only *after* the disk has loaded (booting earlier shows a blank screen).

Everything else — the microcode-level CPU, the Diablo disk controller, the display and the quadrature mouse — is upstream, and the served `systems/alto/js/` matches the fork file-for-file.

## The disk packs are files, served live

The Alto boots a **Diablo-31** disk pack. These images — the Alto operating system, Smalltalk-76 and the games — come from Xerox PARC by way of the **Computer History Museum**, under CHM's **non-commercial** terms. Like every other grey image here they are served live from the bundle and kept out of the repository and the release zip; provenance is in `systems/alto/disks/disks.txt`. A keyless launch boots a pack to the Alto Executive; a `?game=` launch auto-runs a chosen program once the pack has loaded.

## The screen, and the mouse

The Alto's display is a tall **608×808 portrait** bitmap — black on white, the shape of the paper it was built to mimic. A photograph of a real Alto monitor frames it, the screen cut to transparent alpha; the live canvas fills that opening exactly.

The Alto *invented* the mouse, so the bundle hands the pointer over to it completely. The Alto mouse is relative quadrature hardware and the engine keeps its own on-screen cursor, which drifts out of step with an absolute browser pointer — so the page captures the pointer (**click to capture, `Esc` to release**) and feeds raw movement deltas, and the Alto's cursor tracks the hand one-to-one. A cardinal-only integrator keeps near-vertical motion from juddering. All three Alto mouse buttons are wired.

## Driving it with no controls on the page

The Alto auto-boots: there are no on-screen buttons, just the monitor and the footer pill. A launcher entry picks the pack and the command to run via the URL, and a loading card (black on white, to match the CRT) sits over the screen until real content has drawn — a cold boot off the emulated Diablo disk is genuinely unhurried, because the emulation is CPU-bound at roughly real Alto speed and there is no honest way to fast-forward it. Typing is injected straight into the emulator's key matrix, since the Alto polls its keys per frame and drops synthetic DOM key events.

## What it cannot do

- **No save-state.** The machine boots fresh every time; ContrAltoJS has no snapshot, so there are no restore buttons. (A snapshot is the one change that would make the slow cold boot instant — a larger engine project, deferred.)
- **Silent.** The Alto had no sound hardware, so the games are silent; all the feedback is on screen.

## What's on the shelf

The Alto was a research workstation, not an arcade box, and it shows: most of the action titles on the games pack draw blank or lose their fast-moving sprites under emulation, so they were dropped and the honest ones kept. The menu is three date-ordered games whose controls were recovered from each game's own on-disk instruction text — **Trek '79**, **Polish Pong** and **MasterMind** — with two environments documented on the system page rather than as games: **Smalltalk-76**, the first true graphical interface, and the **Executive**, the Alto's own command prompt.

## Bundle layout

```
systems/alto/
├── play.html              ← auto-boot glue, bezel, canvas fit, pointer-lock mouse
├── controls.html          ← the machine: mouse, keyboard, and the two environments
├── alto-bezel.png         ← photographed portrait monitor, screen cut to alpha
├── js/                    ← the ContrAltoJS engine (22 files, upstream + the fork's two edits)
└── disks/                 ← the Diablo-31 packs live here on the site, never in the repo
```

The machine is registered under **Personal computers** as **Xerox Alto** (`c:\SYSTEMS\PC\ALTO`). The disk packs are AGPL-exempt data; the engine is AGPL-3.0, so the bundle also carries that obligation — see [[ATTRIBUTION]].

## Related

- [[Emulators]] — index of all engines
- [[Emulator-WindEmu-Psion]] — the other machine that boots to a graphical desktop you point at
- [[Emulator-VirtualT-Model-100]] — another machine that boots to its own shell
- [[Roadmap]] — how a 1973 workstation fits "machines that changed history"
