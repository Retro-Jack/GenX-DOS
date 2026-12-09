The simulated `C:` drive lives in `prompt/javascript/fs.js` as a JS object tree. Every directory and file the user can `dir` is defined there. It's editable: change the file, hard-refresh, the prompt sees the new tree.

## Top-level layout

```
C:\
├── AUTOEXEC.BAT          runs on boot — calls `menu`
├── COMMAND.COM           the interpreter: prints its banner; on the PATH
├── VER.COM               prints the version line; on the PATH
├── menu.bat              `cd systems\nmenu` (drops straight into the EMULATOR LAUNCHER)
└── SYSTEMS\              EMULATOR LAUNCHER: 1 PC / 2 CONSOLE / 3 HANDHELD /
    │                     4 ARCADE / 5 WIKI / 0 Exit
    ├── PC\               ACORN (BBC / ELECTRON / MASTER) / AMSTRAD (CPC) /
    │                     APPLE (APPLE1 / APPLEII) / ATARI (400 / 800XL) /
    │                     COMMODRE (PET / VIC20 / MAX / C64 / C16 / PLUS4) / IBM /
    │                     MSX (MSX1 / MSX2) / SINCLAIR (SPECTRUM / ZX81) /
    │                     TANDY (COCO / TRS80 / M100) / TI99
    ├── CONSOLE\          ATARI (2600 / 7800) / CVISION / INTV / NES /
    │                     ODYSSEY2 / SMS / VECTREX
    ├── HANDHELD\         GAMEBOY (Game Boy / Color) / LYNX / GAMEGEAR
    └── ARCADE\           ten makers, ten cabinets each: ATARI / CAPCOM / IREM /
                          KONAMI / MIDWAY / NAMCO / NINTENDO / SEGA / TAITO /
                          WILLIAMS
```

## Which menus map to which emulators

All 35 bundled sub-systems run their games locally — every byte of game data is on the same origin.

| Menu path | Backing emulator | Notes |
|---|---|---|
| CONSOLE → NES | EmulatorJS + FCEUmm | dir name is `jsnes/` for legacy reasons |
| CONSOLE → ATARI → 2600 | EmulatorJS + Stella | |
| CONSOLE → ATARI → 7800 | EmulatorJS + ProSystem | dir name is `js7800/` for legacy reasons |
| CONSOLE → SMS | EmulatorJS + genesis_plus_gx | Sega Master System |
| CONSOLE → CVISION | EmulatorJS + gearcoleco | colecovision.rom BIOS bundled |
| CONSOLE → INTV | jzIntv WASM | exec.bin + grom.bin BIOS bundled |
| CONSOLE → ODYSSEY2 | libretro-o2em → WASM + custom SDL2 frontend | o2rom.bin BIOS bundled |
| CONSOLE → VECTREX | jsvecx, our fork with the speech DAC added | per-game screen overlay, chosen by key |
| HANDHELD → GAMEBOY | EmulatorJS + gambatte (nightly) | Game Boy + Game Boy Color, one `gbc/` menu |
| HANDHELD → LYNX | EmulatorJS + handy | lynxboot.img bundled |
| HANDHELD → GAMEGEAR | EmulatorJS + genesis_plus_gx | |
| ARCADE → <MAKER> | EmulatorJS + MAME 2003-Plus | ten makers, ten cabinets each; launchers are named after their romsets |
| PC → ACORN → BBC | jsbeeb | |
| PC → ACORN → ELECTRON | ElkJS | UEF snapshots |
| PC → ACORN → MASTER | jsbeeb (`?model=Master`) | Elite uses DSD for drive 2 |
| PC → AMSTRAD → CPC | floooh tiny8bit CPC WASM | sokol_args URL params |
| PC → APPLE → APPLE1 | apple1js, our fork | tapes + Woz Monitor |
| PC → APPLE → APPLEII | apple2js | `.dsk` images converted to JSON |
| PC → ATARI → 400 | `atari400/` bundle — atari800 WASM (genuine Atari OS-B) | |
| PC → ATARI → 800XL | `atari800/` bundle — atari800 WASM (genuine Atari XL/XE OS Rev 2) | full copy of the same build |
| PC → COMMODRE → PET | Thomas Skibo's pet2001 (vanilla JS), our fork | PET 2001 / BASIC 2 / 32 K |
| PC → COMMODRE → VIC20 | EmulatorJS + VICE xvic | `memory_expansions='all'` |
| PC → COMMODRE → MAX | EmulatorJS + VICE x64 (Ultimax mode) | Japan-only 1982 console |
| PC → COMMODRE → C64 | EmulatorJS + VICE x64 | real-time IEC loading |
| PC → COMMODRE → C16 | EmulatorJS + VICE xplus4 (C16 mode) | |
| PC → COMMODRE → PLUS4 | EmulatorJS + VICE xplus4 | |
| PC → MSX → MSX1 / MSX2 | WebMSX — `msx1/` (`?M=MSX1`) + `msx2/` (`?M=MSX2`) bundles | full copy of the engine in each |
| PC → SINCLAIR → SPECTRUM | JSSpeccy 3 | |
| PC → SINCLAIR → ZX81 | JtyOne | |
| PC → TANDY → TRS80 | sdltrs (our own WASM build) | Model III; ROM fetched into MEMFS at boot |
| PC → TANDY → COCO | XRoar | Tandy Color Computer |
| PC → TI99 | js99er (vanilla JS build) | |
| PORTABLE → M100 | VirtualT (our core-only WASM build) | Model 100; live clock + battery-backed RAM |
| PORTABLE → NEWBRAIN | Retro-Jack/newbrain-js (our own) | Grundy NewBrain; TV picture + 16-char VF panel; tape loading |
| PORTABLE → `psion5mx.exe` | WindEmu (Ash Wolf) → WASM | Psion Series 5mx; EPOC R5, touch = stylus, boots to the desktop |

Each system menu lists 10 games (the Acorn Electron is the exception, with 6 — from the set ElkJS ships). Command-line machines add an 11th entry that boots a clean `PROMPT` / `BASIC`. MSX has 10 + 10 (MSX1 + MSX2 sub-menus). On the ZX81, the **1K Chess** slot opens a small sub-menu to pick the computer's opening — king's pawn or queen's pawn — the first per-game sub-menu in the tree.

For the integration stories per emulator, see [[Emulators]].

## The per-system menu pattern

A typical `<SYSTEM>\GAMES\` directory looks like:

```
GAMES\
├── menu.bat              numbered title list (45-char wide box-drawn menu)
├── 0.bat                 cd .. / cd .. / menu (back two levels)
├── 1.bat .. N.bat        each runs a named .exe
└── <key>.exe             one per title, with link: → emulator URL
```

How a user gets from the prompt to a game (NES example):

```
1   → cd systems / menu        (EMULATOR LAUNCHER → CONSOLE / PC)
2   → cd console / menu          (CONSOLE SYSTEMS)
2   → cd nes / menu              (NES GAMES — auto-cd into games)
3   → contra                     (opens systems/jsnes/play.html?game=contra)
0   → cd .. / cd .. / menu       (back to CONSOLE menu)
```

## The file-object schema

A node in `fs.js` is `{ name, directories?, files? }` for directories, or one of these for files:

| Field on a file | Meaning |
|-----------------|---------|
| `data: '<batch>'` | Treats the "file" as a batch script — each `\n`-separated line is dispatched as a command |
| `link: '<url>'` | Treats the file as a launcher — `window.open(link, "_blank")` |
| `hidden: true` | Hidden from `dir` output (still navigable via `cd`) |

Game launchers use `link:` and are named `.exe`, because that is what they are —
a program you run. `menu.bat` and the numbered shortcuts are batch scripts, so they
keep `.bat` and use `data:`.

`TYPE` on an `.exe` does what DOS did: prints the file's bytes as CP437 glyphs,
starting `MZ`, and stops at the first Ctrl-Z. The bytes are generated from the
filename rather than stored, so each program has its own stable garbage and
`fs.js` doesn't carry 351 blobs of noise. The two `.COM` files in the root get
the same treatment without the `MZ`, a `.COM` having no header at all.

## The no-`.html`-files rule

The virtual filesystem only lists launchers — 461 `.exe` and, for the IBM PC's MS-DOS 4.00, one `.com`, because a DOS system is what a `.com` would have been — and the `.bat` menu scripts and numbered shortcuts that route between them. Auxiliary HTML pages (each emulator's `controls.html`, future bezels, etc.) live on disk under `systems/<name>/` but are reached from inside the emulator's entry HTML via the top-corner links, not from the DOS prompt.

This is period-correct: a DOS user typing `dir` shouldn't see `.html`.

See [[Customising the Filesystem]] for worked examples of adding entries.
