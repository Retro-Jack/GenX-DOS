A tour of where things live in the repo. The shape is deliberately flat — no `src/` vs `dist/` distinction, no build outputs, no node_modules. Everything you see is what gets served.

```
genx-dos/
├── README.md                 one-page entry point
├── CHANGELOG.md
├── ATTRIBUTION.md            canonical record of every bundled third-party asset
├── LICENSE.TXT               the two licences the original work is under (third-party excluded)
├── COPYING                   GPL-3.0 text, for the emulator-facing glue
├── SECURITY.md               scope + private vulnerability reporting
├── REMOVAL.md                removal upon request: what it covers, and how to ask
├── CONTRIBUTING.md           local setup + PR ground rules
├── CODE_OF_CONDUCT.md        Contributor Covenant 2.1
├── AI-DISCLAIMER.md          how AI was used building this, and what it did not decide
├── GenX-DOS.sh / GenX-DOS.bat    local dev server (Linux / Windows), opens the home page
├── index.html                home page (intro, spec sheet, links) → prompt/
├── favicon.ico
├── 404.html / 403.html / 500.html    error pages (mapped by .htaccess; 403 is
│                             reachable because directory listings are off)
├── build-portable.sh         builds the portable site (what the release zip + export contain);
│                             --no-roms for the release zip, which leaves out the files below
├── roms/firmware.txt         the system firmware a few machines need, and where it goes
│                             (the games are served live but listed nowhere now)
├── check-doc-counts.sh       verifies the counts quoted in the docs and on the social card
│                             still match the tree, and that no doc still names a renamed file
├── _paddiag.html             gamepad probe — reads the Gamepad API and prints what the
│                             browser reports, for working out a pad's button numbering.
│                             Repo only: build-portable.sh excludes it from the ship
├── tools/                   developer tooling — excluded from the shipping file set
│   ├── beautify-glue.sh     formats the Emscripten glue we compile ourselves and adds a
│   │                        provenance banner; upstream-built glue is left alone
│   ├── build-softkey-map.py  generates _shared/softkeys.json from the gamedocs
│   ├── build-arcade-controls.py  reads the arcade core's own control data
│   │                        (controls.c + metadata XML, pinned) into arcade-controls.json
│   ├── build-arcade-gamedoc.py  rebuilds or checks the 100 arcade gamedocs from
│   │                        that data; arcade-labels.py holds the label corrections,
│   │                        arcade-gamedoc-overrides.json the hand-set pages and why
│   ├── gamefaqs-lookup.js   console helper that pulls scoring tables out of
│   │                        GameFAQs guides for the arcade gamedocs
│   ├── social-card.py       draws the social card's menu rows and stats line from the
│   │                        prompt's CP437 font sheet; counts measured from docs/games/
│   └── bezel-test/          one BASIC test card per computer (white border, black
│                            playfield) for checking a bezel's fit — see the
│                            README in that directory for per-machine status
├── deploy.sh                 publishes the site to the web host (staging or live)
├── sync-wiki.sh              pushes the wiki source to the GitHub wiki repo
├── .htaccess                 web-host config — headers, compression, no directory listings
│                             (deployed by deploy.sh; excluded from the release zip)
├── .github/                  issue/PR templates
│
├── docs/                     front-facing documentation (served)
│   ├── article/             the feature article (index.html)
│   ├── wiki/                self-hosted wiki (generated from wiki-src/)
│   ├── wiki-src/            wiki markdown source + build.py generator
│   ├── badges/             local README badge copies (no runtime network)
│   ├── games/              per-game instruction pages — <platform>/<key>.html
│   └── images/             landing/README screenshots + social card (genx-social.webp)
│
├── styles/                   the front-facing design system
│   ├── genx.css             the @font-face set, the :root colour tokens
│   │                        and the site-wide link rule
│   ├── genx-doc.css         the document design language — every controls
│   │                        page, gamedoc, wiki page and the article
│   ├── wiki.css             the wiki frame only: sidebar, top bar, search
│   ├── error.css            404/403/500 layout — kept out of the pages so the
│   │                        three cannot drift, and so they need no inline styles
│   └── fonts/               self-hosted — Michroma and IBM Plex Mono as woff2,
│                             VGA437 as woff (the only format it ships in)
│
├── prompt/                   the DOS terminal
│   ├── index.html
│   ├── favicon.ico
│   ├── animated_favicon1.gif
│   ├── javascript/
│   │   ├── globals.js        shared state (palette, paths, flags)
│   │   ├── goFontGo.js       builds the 256 CSS rules
│   │   ├── classUtils.js     add/remove/test class helpers
│   │   ├── keyboard.js       keypress / keydown handlers
│   │   ├── terminal.js       echo, executeBatch, prompt rendering
│   │   ├── fs.js             the virtual C: drive
│   │   ├── commands-core.js  dir, cd, type, find, attemptExec, handleCmd
│   │   ├── commands.js       echo, cls, setcol, help
│   │   └── init.js           entry point + AMIBIOS POST animation
│   └── img/
│       └── ami-logo.webp      AMIBIOS POST logo   (f12.* sheets now live in systems/_shared/styles/VGA_font/)
│
└── systems/
    ├── _shared/             shared JS + CSS + assets for every gamedoc + controls.html (511 pages) + play.html
    │   ├── genx-*.js        controls-link, game-loader, numlock-warn, vice-softkeys,
    │   │                    apple2-flipdisk (two-sided disks),
    │   │                    atari-console (OPTION/SELECT/START buttons),
    │   │                    ejs-console (2600/7800 switch buttons),
    │   │                    savestate, savestate-std, savestate-transfer (export/restore),
    │   │                    bezel-ready (holds the screen until the bezel lands),
    │   │                    audio-banner, bbc-copykey, trs80-softkeys, gamepad-keys, repo-link,
    │   │                    softkey-policy (+ softkeys.json: which games show which
    │   │                    soft key, generated from the gamedocs),
    │   │                    arcade-softkeys (coin-op panel buttons)
    │   ├── styles/          play-page CSS only (frame/noscript/savestate/controls-link.css)
    │   │   └── VGA_font/    DOS-prompt CP437 sheets f12.<0-15>.png + make_fonts.py generator
    │   ├── bezels/          PNG monitor frames (every platform now bezeled)
    │   ├── textures/        70s wallpaper tile (sitewide body background)
    │   └── favicon.ico / animated_favicon1.gif   site favicon, linked by every page
    ├── _shared-ejs/         genx-ejs-boot.js + genx-ejs-lang.js (our glue), then the
    │                        shared EmulatorJS framework + 3 VICE cores + gearcoleco + FCEUmm + Stella + gambatte + handy + genesis_plus_gx + prosystem cores
    │                        + mame2003_plus
    │                        (14 bundles share; saves ~25 MB vs per-bundle copies)
    ├── apple1/              Apple I            (whscullin/apple1js, our fork)
    ├── apple2/              Apple ][+          (copied from whscullin/apple2js)
    ├── bbcmicro/            BBC Micro          (jsbeeb, Model B — copied from mattgodbolt/jsbeeb)
    ├── bbcmaster/           BBC Master 128     (jsbeeb, model=Master — full copy of the same build)
    ├── electron/            Acorn Electron     (copied from dmcoles/elkjs)
    ├── jsnes/               NES                (EmulatorJS + FCEUmm libretro core)
    ├── stella/              Atari 2600         (EmulatorJS + Stella, stella2014 core)
    ├── js7800/              Atari 7800         (EmulatorJS + ProSystem, shared _shared-ejs/)
    ├── gbc/                 Game Boy / Color   (EmulatorJS + gambatte — handheld)
    ├── lynx/                Atari Lynx         (EmulatorJS + handy + boot ROM — handheld)
    ├── gamegear/            Sega Game Gear     (EmulatorJS + genesis_plus_gx — handheld)
    ├── msx1/                MSX1               (mirror of ppeccin/WebMSX, boots M=MSX1)
    ├── msx2/                MSX2               (full copy of the same WebMSX engine, boots M=MSX2)
    ├── sms/                 Sega Master System (EmulatorJS + genesis_plus_gx)
    ├── jsvecx/              GCE Vectrex (JSVecX, our fork — speech DAC added)
    ├── jsspeccy/            Sinclair Spectrum  (copied from gasman/JSSpeccy 3)
    ├── jtyone/              Sinclair ZX81      (copied from JtyOne)
    ├── xroar/               Tandy CoCo         (copied from 6809.org.uk/xroar)
    ├── trs80/               Tandy TRS-80 Model III (sdltrs, built from source to WASM)
    ├── m100/                Tandy TRS-80 Model 100 (VirtualT core-only build → WASM)
    ├── newbrain/            Grundy NewBrain    (our own newbrain-js — the first browser NewBrain)
    ├── portfolio/           Atari Portfolio    (Portfoliator — dely/bjb/ng; pure-JS 80C88 / DIP-DOS 2.11)
    ├── psion5mx/            Psion Series 5mx   (WindEmu — Ash Wolf — to WASM; EPOC R5, no games)
    ├── js99er/              TI-99/4A           (copied from Rasmus-M/js99er — vanilla-JS build)
    ├── atari400/            Atari 400          (atari800 WASM, boots OS-B)
    ├── atari800/            Atari 800XL        (atari800 WASM, boots OS-XL — same build)
    ├── pet/                 Commodore PET      (Thomas Skibo's pet2001 — vanilla JS, our fork)
    ├── vic20/               Commodore VIC-20   (EmulatorJS + VICE xvic)
    ├── max/                 Commodore MAX      (EmulatorJS + VICE x64 in Ultimax mode)
    ├── c64/                 Commodore 64       (EmulatorJS + VICE x64)
    ├── c16/                 Commodore 16       (EmulatorJS + VICE xplus4 in c16pal mode)
    ├── plus4/               Commodore Plus/4   (EmulatorJS + VICE xplus4)
    ├── coleco/              ColecoVision       (EmulatorJS + gearcoleco + BIOS)
    ├── intv/                Intellivision      (jzIntv WASM + custom loader + BIOS)
    ├── odyssey2/            Magnavox Odyssey²  (libretro-o2em + custom SDL2 frontend + BIOS)
    ├── cpc/                 Amstrad CPC        (floooh/chips-test tiny8bit CPC WASM)
    ├── arcade/              Arcade cabinets    (EmulatorJS + MAME 2003-Plus, 100 machines)
    └── dos/                 IBM PC             (js-dos `emulators` layer + DOSBox → WASM)
```

## Per-emulator layout

Every emulator-specific page can be told in one row. Where there's an integration story behind the layout, the engine article on the [[Emulators]] index goes into the detail.

The **Game files** column describes the live site. The repository keeps only the ones an emulator's own maintainer shipped with it (and the permitted Vectrex, Apple I and PETSCII games); the rest sit in the working tree untracked and are no longer listed anywhere in the repo. The firmware a few machines need is in `roms/firmware.txt`.

| Emulator | Runtime | Wrapper | Game files |
|----------|---------|---------|------------|
| `bbcmicro/`, `bbcmaster/` | `dist/` (Vite build; a full copy in each) | the dist's own `index.html` (URL-driven; Master adds `?model=Master`) | `dist/discs/<publisher>/*.ssd` |
| `electron/` | ElkJS pure-JS + jQuery | `play.html` (`?game=<key>`) | 6× `.uef` snapshots (from the set ElkJS ships) |
| `apple1/` | apple1js pure-JS (our fork) | `play.html` (`?tape=<key>`) | `tapes/*.js` |
| `apple2/` | apple2js webpack dist | `play.html` (rewrites `?game=` → apple2js `?disk=`) | `json/disks/*.json` |
| `jsnes/`  | EmulatorJS + FCEUmm libretro core | `play.html` (`?game=<key>`) | `roms/*.nes` |
| `stella/` | EmulatorJS (shared `_shared-ejs/`) | `play.html` | `roms/*.a26` |
| `js7800/` | EmulatorJS (shared `_shared-ejs/`) | `play.html` | `roms/*.a78` |
| `gbc/` | EmulatorJS + gambatte (shared `_shared-ejs/`) | `play.html` | `roms/*.gb`/`*.gbc` |
| `lynx/` | EmulatorJS + handy + `lynxboot.img` | `play.html` | `roms/*.lnx` |
| `gamegear/` | EmulatorJS + genesis_plus_gx | `play.html` | `roms/*.gg` |
| `msx1/`, `msx2/` | stock `wmsx.js` engine + our wrapper `index.html` (a full copy in each) | the bundle's own `index.html` (URL-driven; `&M=MSX1` / `&M=MSX2`) | `games/*.zip` |
| `sms/` | EmulatorJS + genesis_plus_gx | `play.html` (`?game=<key>`) | `roms/*.sms` |
| `jsvecx/` | JSVecX (our fork) | `play.html` (`?game=<key>`) | `games/*.bin` + `overlays/*.png` |
| `jsspeccy/` | `jsspeccy/jsspeccy.js` + WASM Z80 in Web Worker | `play.html` | `games/*.z80`/`*.tap` |
| `jtyone/` | `zx81_emu.js` + `roms/zx81.rom` | `play.html` | `tapes/*.p` |
| `xroar/` | `xroar.js` + `xroar.wasm` + 9 system ROMs | `play.html` | `roms/*.ccc` |
| `trs80/` | `sdltrs.js` + `sdltrs.wasm` + `model3.rom` | `play.html` | `games/*.cmd` |
| `m100/` | `virtualt.js` + `virtualt.wasm` (M100 ROM embedded) + `src/` (build source) | `play.html` | `games/*.ba` |
| `js99er/` | vanilla-JS modules + `lib/` (jQuery + zip.js) | `play.html` (`.rpk` first, `.bin` fallback) | `carts/*.rpk` |
| `atari400/`, `atari800/` | `atari800.js` + `atari800.wasm` (a full copy in each) | `play.html` (`?game=<key>`; 400 boots OS-B, 800XL boots OS-XL, both from genuine Atari ROMs in `roms/`) | `roms/*.atr` + `*.rom` |
| `pet/` | Thomas Skibo's pet2001 (vanilla JS, `pet2001/` modules, our fork) | `play.html` (`?game=<key>`, IEEE-488 drive 8: one PRG, or files by name from a `.d64`) | `games/*.prg`, `games/*.d64` |
| `vic20`, `max`, `c64`, `c16`, `plus4` | EmulatorJS framework + VICE libretro core (shared) | `play.html` (per-game `model`/`video` overrides) | `games/*.prg`/`*.d64`/`*.crt` |
| `coleco/` | EmulatorJS + gearcoleco + `colecovision.rom` BIOS | `play.html` (`EJS_defaultControls` numpad remap) | `games/*.col` |
| `cpc/` | floooh/tiny8bit CPC WASM | `play.html` (URL rewrite to sokol_args `?file=&input=`) | `games/*.dsk` |
| `intv/` | jzIntv WASM + `exec.bin` + `grom.bin` BIOS | `play.html` (calls `Module.launchJzintv()`) | `games/*.int` |
| `odyssey2/` | libretro-o2em + custom SDL2 frontend + `o2rom.bin` BIOS | `play.html` (uses shared `genxLoadGame()`) | `games/*.bin` |

Each `play.html`-based emulator has a `games.json` mapping `<key>` → `{title, rom}` (or `{title, bundle}`). The URL-driven emulators (bbcmicro, bbcmaster, msx1, msx2) take all their config via query string or hash and need no per-site wrapper.

## Notes on individual files

| File | Purpose |
|------|---------|
| `index.html` (repo root) | the home page — intro, CP437 spec sheet, screenshots and links, with the way into `prompt/`; touch devices get a keyboard-required graphic instead |
| `prompt/index.html` | Loads the JS modules in order, hosts the terminal `<div>` |
| `prompt/img/ami-logo.webp` | AMIBIOS POST splash logo |
| `systems/_shared/styles/VGA_font/f12.7.png` | 192×192 px, 16×16 grid of 12×12 px CP437 glyphs (light grey) |
| `systems/_shared/styles/VGA_font/f12.<N>.png` | Pre-tinted variant for CGA palette index N |
| `systems/_shared/styles/VGA_font/make_fonts.py` | One-shot PIL script that tints `f12.7.png` into the other variants (run it from beside the sheets) |
| `GenX-DOS.sh` / `GenX-DOS.bat` | Local dev server for Linux / Windows — `python3 -m http.server` wrapper that finds a free port, opens the home page, and stops when the browser window closes |
| `check-doc-counts.sh` | Guards against doc drift. Measures the real counts (gamedocs, sub-systems, `controls.html`, size on disk) and checks every place they're quoted — README, the wiki pages and the feature article's *THE NUMBERS* block. The engine count can't be derived (EmulatorJS is one engine hosting many cores), so instead all sources must agree with each other. Exits non-zero on drift; run it after any platform, engine or gamedoc change |
| `docs/wiki/Search.html` | Generated by `build.py`, not written by hand. Full-text search over every section of every page, with the index inlined into the page rather than fetched — so it needs no `connect-src`, and works from a downloaded copy with no server. It is the **one** page in this wiki that runs JavaScript: its policy is the standard one plus `script-src 'sha256-…'`, the hash of exactly the script it carries, computed as that script is written so the two cannot drift. Every other page keeps `default-src 'none'` with no `script-src` at all |
| `sync-wiki.sh` | Pushes `docs/wiki-src/pages/*.md` to the GitHub wiki, which is a separate repo with its own remote. It fetches before it compares anything — a local clone can sit a long way behind origin while looking perfectly healthy, and a diff against a stale clone reports pages as out of date when they are current. Rebuilds the in-repo HTML wiki first (root `CHANGELOG`/`README`/`ATTRIBUTION` are imported as pages, so editing one leaves `docs/wiki/` stale), leaves the wiki-only `_Sidebar.md` alone, and refuses to run if the clone holds unpushed commits. `-n` for a dry run |
