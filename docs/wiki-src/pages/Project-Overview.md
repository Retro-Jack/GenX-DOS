GenX-DOS is a static page that recreates a 1990s DOS prompt in the browser. Visitors land on a fake AMIBIOS POST screen, get dropped into a `C:\>` prompt, and navigate numbered menus to launch emulated games — all running locally in the page.

There's no backend, no build step, no framework — just HTML and JavaScript hosted as static files (genx-dos.fun today, any static host tomorrow). It does need to be *hosted* over HTTP, though: the emulators fetch their ROMs and WASM as the page loads, so opening the files straight from disk (`file://`) loads the shell but won't run the games.

## The boot flow

When the page loads:

1. `index.html` is the home page — an intro, a CP437 spec sheet, the screenshots and links, and an **Enter the museum** button into `prompt/` (touch devices get a keyboard-required graphic instead). The POST animation lives inside the prompt page.
2. `prompt/index.html` is the DOS terminal. On load, `init()`:
   - renders the AMIBIOS POST — AMI logo, AMIBIOS header, CPU/coprocessor/memory test with animated 0000 → 8064 KB count, six device-detection lines streamed at 500 ms each, footer with BIOS ID
   - pauses 5 seconds with the full POST on screen. The `Hit <DEL> if you want to run SETUP` line is period set dressing — nothing is wired to it.
   - clears, renders the System Configuration table
   - prints `Starting GenX-DOS . . .` and `Type "help" <enter> for assistance.`
   - calls `initTerminal()` which wires up the keyboard and runs `AUTOEXEC.BAT`
3. `AUTOEXEC.BAT` runs `menu`. The root `menu.bat` does `cd systems\menu`, dropping the user straight into the EMULATOR LAUNCHER.
4. The user types a number (or a command name) to navigate.
5. Selecting a game opens the emulator in a new tab via `window.open`.

## How it's built

Pure HTML + JavaScript. No build step, no frameworks, no dependencies.

Every visible character is its own `<div>`, styled with a CSS background-position into a 12×12 CP437 sprite sheet. The virtual filesystem is a JS object tree in `prompt/javascript/fs.js`. When the user types `dir`, the prompt walks that tree and renders the result through the sprite font.

## Save / load state

Most bundles carry **save** / **load** controls (bottom-left); each opens a drop-up menu of **five save slots per game** — an instant in-browser snapshot of the running machine, held in memory and persisted to **IndexedDB** (keyed `platform:game:slot`) so the slots survive a reload, and different games are kept independent. The 13 EmulatorJS bundles drive the libretro cores' state API via `_shared/genx-savestate.js`; the standalone engines that expose a reachable save-state — TI-99/4A, BBC Micro/Master (mid-game, even Elite), MSX, CoCo, Odyssey², Atari 8-bit and Amstrad CPC — register a per-bundle `GenXStateAdapter` that `_shared/genx-savestate-std.js` wires to the same menus. Each engine reaches it differently (`processor.snapshotState()`, `WMSX.room.machine.saveState()`, XRoar's `write_snapshot`, the o2em `retro_serialize` rebuild, atari800's deferred `StateSav_*`, the cpc `cpc_save_snapshot` rebuild…), documented per page. Three (Odyssey², Atari 8-bit, Amstrad CPC) needed a WASM rebuild to expose state the stock build hid. The engines with no reachable state API (Apple, Electron, Spectrum, ZX81, Intellivision, PET, the NewBrain, and the Psion) — plus the TRS-80, whose sdltrs has a built-in but unwired save-state, and the Model 100, which persists its battery-backed RAM to browser storage instead — have no buttons.


Beside them sits a **backup** control: *export all saves* writes every slot on the site — not just the game on screen — to one dated `.json`, and *restore from file* reads it back. Restoring never overwrites: a slot that already holds a save is kept and counted as skipped. It exists because browsers scope storage to the origin, so slots saved at one address are invisible from another — export before changing address, restore after.

See **[Your Data](Your-Data)** for the complete list of what GenX-DOS writes to your browser's local storage — save-states, the Model 100's battery RAM, in-game cartridge saves and emulator settings — and exactly when.

## The scope rule: machines that changed history

Every machine here marked a turning point — it invented something, popularised it, or put computing in people's hands. The test is historical significance, not the calendar year or CPU bit-width. (Updated 05/12/2026 from the earlier "8-bit feel" framing, itself from "8-bit era, ~1975-1990".) The focus is the era that made computing *personal* — the home computers, the early consoles, the first portables. Intellivision (CP1610, 16-bit ALU) is in: a 1979 console grouped with its 8-bit contemporaries. The handhelds — Game Boy / GBC, Game Gear, Lynx — are in, late-90s dates notwithstanding. The 16-bit leap (Sega Genesis and the rest) changed history too but sits outside that focus — a different museum. Within a machine, the games are still chosen for the era's feel: sprite-based, chiptune, low-res.

DOS is the prompt host. See [[Roadmap]] for the full in/out list and what's still on the slate.

## The lineup

20 emulator engines ship under `systems/`, driving 35 sub-systems:

- Consoles: Atari 2600, Atari 7800, ColecoVision, Intellivision, NES, Magnavox Odyssey², Sega Master System, GCE Vectrex
- Arcade: 100 cabinets from ten makers — Atari, Capcom, Irem, Konami, Midway, Namco, Nintendo, Sega, Taito, Williams — ten each
- Handheld: Game Boy / Game Boy Color, Atari Lynx, Sega Game Gear
- Apple: Apple I, Apple ][+
- Acorn: BBC Micro, BBC Master 128 (same jsbeeb engine, shipped as two bundles — `bbcmicro/` boots Model B, `bbcmaster/` boots `?model=Master`), Electron
- Atari home: Atari 400, Atari 800XL (same atari800 engine, shipped as two bundles — `atari400/` boots OS-B, `atari800/` boots OS-XL)
- Commodore: VIC-20, MAX, C64, C16, Plus/4 (five sub-systems off three VICE libretro cores); PET on its own (Thomas Skibo's pet2001, vanilla JS)
- Sinclair: ZX81, ZX Spectrum
- Amstrad: CPC
- Tandy: CoCo, TRS-80 Model III, TRS-80 Model 100
- Grundy: NewBrain
- Psion: Series 5mx
- Texas Instruments: TI-99/4A
- MSX: MSX1, MSX2

Fourteen of these (the five VICE bundles, ColecoVision, NES, the Atari 2600, the Atari 7800, the Sega Master System, the arcade, and the three handhelds — Game Boy/GBC, Lynx, Game Gear) share one copy of the EmulatorJS framework via `systems/_shared-ejs/`. Intellivision, Electron, Odyssey², and the PET stand alone — jzIntv, ElkJS, libretro-o2em, and Skibo's pet2001 respectively, each with its own custom loader.

See [[Emulators]] for the index and individual integration stories.
