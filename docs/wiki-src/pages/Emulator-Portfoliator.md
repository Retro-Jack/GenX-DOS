# Portfoliator — Atari Portfolio

The Atari Portfolio (1989) was the first palmtop PC — a pocket MS-DOS machine with a 40×8 LCD, famous as the computer John Connor uses to rob an ATM in *Terminator 2*. It runs on **Portfoliator**, dely/bjb/ng's browser Atari Portfolio emulator, **BSD-3-Clause**. Unlike most engines here it needs no build step: it is **pure JavaScript** — ES modules driving an 80C88 and a Web Worker — so the bundle is the source. See [[Roadmap]] for how a 1989 palmtop fits a collection of the machines that changed history.

The hardware model was reconstructed from **MAME** (BSD-3-Clause; the HD61830 LCD, the PCD3311 tone generator, the expansion bus) and the 8088 core is a port of **MartyPC** (MIT). Both are credited in [[ATTRIBUTION]] and in the bundle's own `LICENSE`, whose notices travel with it.

## An acknowledgement, not a fork

Portfoliator is small and self-contained, and the engine itself is kept intact. What GenX-DOS adds sits *around* it: a bezel'd `play.html` that frames the LCD and hides the upstream chrome, the grey-ROM boot posture, a `?game=` loader that seeds a game onto its own RAM disk, and a one-tab-per-game guard. No engine source was patched.

## The ROM is a file, fetched at runtime

The Portfolio's ROM and DIP-DOS 2.11 are the property of Atari Corp. and DIP Ltd., so — as with every grey ROM here — the repository keeps none. The bundle fetches the four firmware files (the system ROM plus the HD61830 character generator) at boot and keeps them in the browser's local storage; on a clone with no ROM a drop/pick gate appears so a player with their own dump can boot. The dump is read on your machine and never uploaded. The firmware is listed in [roms/firmware.txt](roms/firmware.txt).

## Games live on a credit-card RAM disk

`play.html?game=<key>` seeds the game once, from a shared bare base image, onto a 128 KB FAT12 card the way a real Portfolio carried software — then keeps that machine's battery RAM between visits, so saves and progress persist exactly as the hardware would. Each game runs in its own storage namespace (`g:<key>:`), so one never touches another's drive C: or the user's own machine. An eleventh menu entry is a **factory machine**: it seeds nothing and cold-boots a new-in-box Portfolio — the DIP copyright screen, the keyboard-layout choice, then date and time onto a blank drive C: — exactly as one does out of the box.

## One tab per game

A game is a fixed namespace, so two tabs of the *same* game would both flush its NVRAM and corrupt drive C:. The loader claims the namespace for one tab — via Web Locks where the browser has them, with a BroadcastChannel handshake as a fallback on plain HTTP — and a second tab of the same game shows "already open" instead of booting. Different games, and the user's own machine, open freely.

## The screen and the sound

Portfoliator draws the **240×64** LCD, which the bezel — a photograph of an open Portfolio with the screen cut to transparent — frames in its glass. Audio is the Portfolio's single PCD3311 piezo, wired through the usual gesture-driven audio unlock; the key-click is deliberately silenced, game tones are kept.

## Bundle layout

```
systems/portfolio/
├── play.html              ← boot glue + bezel + per-game loader
├── controls.html          ← the Atari / Fn / Lock keys, cards, on/off
├── index.html             ← the full emulator (card manager, EPROM tools)
├── js/                    ← the engine (emu/ worker + ui/)
├── fonts/  gfx/  css/
├── games/                 ← per-game manifests (assets are grey, served not committed)
├── rom/                   ← .gitignore'd; the firmware is user-supplied
└── LICENSE                ← Portfoliator BSD-3 + third-party notices
```
