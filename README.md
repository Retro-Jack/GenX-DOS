# GenX-DOS

A browser DOS prompt that boots emulators from numbered menus. Drop into a fake AMIBIOS POST, get a `C:\>` cursor, type a number, play a game. Everything runs client-side — no backend, no external network calls at runtime. Try it [here](https://genx-dos.fun/).

<p align="center">
  <img src="docs/images/screenshot-menu.webp" width="49%" alt="GenX-DOS launcher menu in a CRT bezel, running in a browser">
  <img src="docs/images/screenshot.webp" width="49%" alt="GenX-DOS running California Games (Atari Lynx) in a browser, framed in a handheld bezel">
</p>

Live at **[genx-dos.fun](https://genx-dos.fun/)**.

**This repository carries the emulators, not the games we added.** The live site has everything; the repo and the release zip carry every emulator, along with whatever firmware or software its own maintainer shipped with it. The system firmware a few machines need before they will start is yours to provide: **[roms/firmware.txt](roms/firmware.txt)** lists it and where each file goes. The games are served only on the live site — they are not in this repository and are not listed here. Sourcing is up to you, and for legal reasons we won't answer questions about it.

We bundle 21 emulator engines covering 36 sub-systems between them, from the Apple I to a hundred arcade cabinets.

**Scope:** machines that changed history — the ones that made computing *personal*: the home computers that put it in the house, the consoles that did the same for play, the IBM PC, and the portables and outliers that pushed things on. The focus is that formative era; the 16-bit and 32-bit generations that followed (Genesis, SNES, Amiga, ST, …) changed history too but are a different museum. Within a machine the games are still picked for the era's feel — sprite-based, chiptune, low-res. See the [Roadmap](https://genx-dos.fun/docs/wiki/Roadmap.html) for what's shipped, planned, and ruled out.

## Quick start

```sh
./GenX-DOS.sh
```

On Windows, double-click `GenX-DOS.bat` (or run it from a terminal).

Or directly:

```sh
python3 -m http.server 8765
```

Open <http://127.0.0.1:8765/>.

GenX-DOS has no backend, but it **must be hosted over HTTP** — the commands above do that. Don't open the files straight from disk (`file:///…/index.html`): the DOS shell loads, but games stay blank, because the emulators fetch their ROMs, disc images and WASM as the page loads and browsers block that for `file://` pages. Any static file host does the job — `GenX-DOS.sh`, `python3 -m http.server`, nginx, or whatever your host provides.

## Download

Every release ships a **[zip of the whole site](https://github.com/Retro-Jack/GenX-DOS/releases/latest)**, less the games, and the firmware a few machines need, that didn't come with an emulator (the firmware is listed in [roms/firmware.txt](roms/firmware.txt), inside the zip) — no clone, no build. Unzip it and run it:

- **Linux / macOS:** `./GenX-DOS.sh`
- **Windows:** double-click `GenX-DOS.bat`

Both start a local server and open the home page. (See **Quick start** above for why it has to be hosted over HTTP rather than opened from disk.)

**Running your own copy?** The contact form (`contact.html`) mails whoever `contact.js` names as its recipient — the GenX-DOS inbox by default. To send it to your own address instead, change the one assembled line near the top of `contact.js` (it spells out how). The form is a client-side `mailto:` — there is no server to configure.

## What you'll find in the repo

```
index.html                home page — intro, spec sheet, links, and the way into prompt/
GenX-DOS.sh / GenX-DOS.bat    local dev server (Linux / Windows), opens the home page
check-doc-counts.sh       checks the counts quoted in the docs (and on the social card)
                          still match the tree, and that no doc names a renamed file
build-portable.sh         builds the shipping file set — the single source of truth for
                          what leaves the repo; deploy.sh and the release zip both go
                          through it, so an exclude added here takes effect everywhere
deploy.sh                 pushes that built set to staging or live over rsync-on-SSH;
                          the target is a required argument, never a default
sync-wiki.sh              rebuilds the in-repo HTML wiki (docs/wiki/) from
                          docs/wiki-src/pages — the only wiki now
tools/                    developer tooling — not part of the shipping site
  build-softkey-map.py    generates systems/_shared/softkeys.json from the gamedocs
  build-arcade-controls.py  reads the arcade core's own control data into arcade-controls.json
  build-arcade-gamedoc.py   rebuilds (or checks) the 100 arcade gamedocs from that data;
  arcade-labels.py            label corrections, and arcade-gamedoc-overrides.json the pages
                              whose controls were set by hand, each with its reason
  gamefaqs-lookup.js      console helper that pulls scoring tables out of GameFAQs guides
  social-card.py          draws docs/images/genx-social.webp's menu rows and stats line in
                          the prompt's own CP437 font, with the counts measured from the tree
  beautify-glue.sh        re-formats our own emulator glue after a rebuild; leaves the
                          vendored engine files exactly as upstream shipped them
  bezel-test/             one BASIC test card per computer: white border, black
                          playfield, so the edge of an emulator's picture is
                          unambiguous when checking a bezel fits
CHANGELOG.md              release notes
ATTRIBUTION.md            canonical record of every bundled third-party asset
LICENSE.TXT               the two licences the original work is under (third-party excluded)
COPYING                   GPL-3.0 text, for the emulator-facing glue
roms/firmware.txt         the system firmware a few machines need, and where each goes
SECURITY.md               scope + private vulnerability reporting
REMOVAL.md                removal upon request: what it covers, and how to ask
CONTRIBUTING.md           local setup + PR ground rules; CODE_OF_CONDUCT.md alongside
AI-DISCLAIMER.md          how AI was used building this, and what it did not decide
docs/                     feature article, self-hosted wiki, screenshots, social preview, fonts
  games/                  per-game instruction pages (docs/games/<platform>/<key>.html)
prompt/                   the DOS terminal (HTML + JS, no build)
  index.html
  javascript/             terminal logic + virtual filesystem (fs.js)
  img/                    bitmap font sprite sheets + AMIBIOS logo
systems/                  game counts below describe the live site; the repo carries no games
  _shared/                shared CSS + helpers (NumLock warn, VICE RUN/STOP key remap, BBC COPY button, save-state, ...)
  _shared-ejs/            shared EmulatorJS framework + 3 VICE cores + gearcoleco + FCEUmm + Stella + gambatte + handy + genesis_plus_gx + prosystem + mame2003_plus
                          (14 bundles share one ~3 MB framework; saves ~25 MB vs per-bundle copies)
  apple1/                 Apple I             — apple1js (our fork) + 10 cassette tapes
  dos/                    IBM PC              — js-dos `emulators` layer + DOSBox WASM; 10 DOS games + MS-DOS 4.00
  bbcmicro/               BBC Micro           — jsbeeb Vite dist (Model B) + BBC disks
  bbcmaster/              BBC Master 128      — jsbeeb Vite dist (model=Master) + Master-enhanced disks
  electron/               Acorn Electron      — ElkJS + 6 UEF snapshots
  apple2/                 Apple ][+           — apple2js webpack dist + 10 .dsk images
  jsnes/                  NES                 — EmulatorJS + FCEUmm + 10 .nes ROMs
  stella/                 Atari 2600          — EmulatorJS + Stella (stella2014) + 10 .a26 ROMs
  gbc/                    Game Boy / GBC      — EmulatorJS + gambatte + 10 GB/GBC ROMs (handheld)
  lynx/                   Atari Lynx          — EmulatorJS + handy + boot ROM + 10 .lnx ROMs (handheld)
  gamegear/               Sega Game Gear      — EmulatorJS + genesis_plus_gx + 10 .gg ROMs (handheld)
  js7800/                 Atari 7800          — EmulatorJS + ProSystem + 10 .a78 carts
  msx1/                   MSX1                — WebMSX 6.0 (stock wmsx.js + wrapper) + 10 titles
  msx2/                   MSX2                — WebMSX 6.0 (stock wmsx.js + wrapper) + 10 titles
  jsvecx/                 GCE Vectrex         — JSVecX (our fork, speech DAC added) + 10 commercial carts
  sms/                    Sega Master System  — EmulatorJS + genesis_plus_gx + 10 .sms carts
  jsspeccy/               Sinclair Spectrum   — JSSpeccy 3.2 + 10 .z80 snapshots
  jtyone/                 Sinclair ZX81       — JtyOne + 11 .p tapes
  xroar/                  Tandy CoCo          — XRoar WASM + 10 .ccc carts
  trs80/                  Tandy TRS-80 Model III — sdltrs built from source to WASM + 10 .cmd
                          games and two bootable system disks (TRSDOS 1.3, LDOS 5.3.1)
  m100/                   Tandy Model 100     — VirtualT core extracted to WASM + 10 .ba games (portable)
  newbrain/               Grundy NewBrain     — our own newbrain-js (the first browser NewBrain) + 6 tapes (portable)
  portfolio/              Atari Portfolio     — Portfoliator (dely/bjb/ng), pure-JS 80C88 / DIP-DOS 2.11 + 10 games (portable)
  psion5mx/               Psion Series 5mx    — WindEmu (Ash Wolf) to WASM, EPOC R5 desktop, no games (portable)
  js99er/                 TI-99/4A            — vanilla-JS js99er + 10 .rpk carts
  atari400/               Atari 400           — atari800 WASM, boots OS-B
  atari800/               Atari 800XL         — atari800 WASM, boots OS-XL
  pet/                    Commodore PET       — Thomas Skibo's pet2001 (vanilla JS, our fork) + 9 .prg + 1 .d64
  vic20/                  Commodore VIC-20    — EmulatorJS + VICE xvic + 10 cart .prg
  max/                    Commodore MAX       — EmulatorJS + VICE x64 in Ultimax mode + 10 .crt
  c64/                    Commodore 64        — EmulatorJS + VICE x64 + 10 .d64
  c16/                    Commodore 16        — EmulatorJS + VICE xplus4 C16 mode + 10 .prg
  plus4/                  Commodore Plus/4    — EmulatorJS + VICE xplus4 + 10 .prg
  coleco/                 ColecoVision        — EmulatorJS + gearcoleco + 10 launch-era .col carts
  intv/                   Mattel Intellivision — jzIntv WASM (custom loader) + 10 carts
  cpc/                    Amstrad CPC         — floooh tiny8bit CPC WASM + 10 .dsk titles
  odyssey2/               Magnavox Odyssey²   — libretro-o2em + custom SDL2 frontend + 10 carts
  arcade/                 Arcade              — EmulatorJS + MAME 2003-Plus + 100 romsets, ten makers
```

## Where the readable source is

The hand-written GenX-DOS code lives in `prompt/javascript/`, `systems/_shared/`, `systems/_shared-ejs/`, each emulator's `play.html` wrapper, `systems/m100/src/` (the Model 100's headless VirtualT build units + recipe) — all formatted for reading.

Everything else under `systems/<name>/` is upstream: emscripten WASM glue (`xroar.js`, `atari800.js`, `o2em.js`, `jzintv.js`), webpack production bundles (`apple1.js` — built from our apple1js fork — `apple2/dist/*.bundle.js`, `jsspeccy.js`), the stock WebMSX engine (`msx1/wmsx.js`, `msx2/wmsx.js`), or hand-written JS from the upstream project (ElkJS, js99er's `emu/`). For the readable source of those, follow the upstream link in [ATTRIBUTION.md](ATTRIBUTION.md) or the per-engine integration story on the [wiki](https://genx-dos.fun/docs/wiki/Emulators.html).

## The emulator lineup

Each engine has its own story page on the wiki — the gotchas we hit, the workarounds we shipped, the dead ends we ruled out. The table below is the quick-reference; click through to [Emulators](https://genx-dos.fun/docs/wiki/Emulators.html) for the index.

| System    | Copied from                          | URL pattern                              |
|-----------|--------------------------------------|------------------------------------------|
| Apple I   | whscullin/apple1js, our fork         | `play.html?tape=<key>`                   |
| IBM PC    | caiiiycuk/js-dos (`emulators` layer only) | `play.html?game=<key>`               |
| BBC Micro | mattgodbolt/jsbeeb                   | `?disc1=<path>.ssd&autoboot`             |
| BBC Master | mattgodbolt/jsbeeb (same build)     | `?model=Master&disc1=<path>.ssd&autoboot` |
| Acorn Electron | dmcoles/elkjs                   | `play.html?game=<key>`                   |
| Apple ][+ | whscullin/apple2js                   | `play.html?game=<key>`                   |
| NES       | EmulatorJS + FCEUmm libretro core    | `play.html?game=<key>`                   |
| 2600      | EmulatorJS + Stella (stella2014 core) | `play.html?game=<key>`                  |
| 7800      | EmulatorJS + ProSystem (prosystem core) | `play.html?game=<key>`                |
| MSX1 / MSX2 | ppeccin/WebMSX (split into `msx1/` + `msx2/` bundles) | `?ROM=games/<name>.zip&M=MSX1` \| `&M=MSX2` |
| Spectrum  | gasman/JSSpeccy 3                    | `play.html?game=<key>`                   |
| ZX81      | JtyOne                               | `play.html?game=<key>`                   |
| Tandy CoCo| Ciaran Anscomb/XRoar                 | `play.html?game=<key>`                   |
| TRS-80 Model III | jengun/sdltrs (our own WASM build) | `play.html?game=<key>`              |
| Model 100 | Hurd & Pettit/VirtualT (our own core-only WASM build) | `play.html?game=<key>`     |
| Grundy NewBrain | Retro-Jack/newbrain-js (our own — the first browser NewBrain) | `play.html?game=<key>` |
| Atari Portfolio | dely/bjb/ng/Portfoliator (pure JS, grey-ROM) | `play.html?game=<key>` |
| Psion Series 5mx | Ash Wolf (Treeki)/WindEmu, our own WASM build | `play.html` (boots to the desktop) |
| TI-99/4A  | Rasmus-M/js99er (vanilla-JS build)   | `play.html?game=<key>`                   |
| Atari 400 / 800XL | atari800/atari800 (our own WASM build; split into `atari400/` + `atari800/` bundles) | `play.html?game=<key>` |
| VIC-20 / MAX / C64 / C16 / Plus/4 | EmulatorJS + VICE libretro family | `play.html?game=<key>` |
| PET       | Thomas Skibo's pet2001 (vanilla JS), our fork | `play.html?game=<key>`          |
| ColecoVision | EmulatorJS + gearcoleco (Drhelius) libretro | `play.html?game=<key>` |
| Intellivision | jzIntv (Joe Zbiciak) WASM, custom emscripten loader | `play.html?game=<key>` |
| Amstrad CPC   | floooh/chips-test tiny8bit CPC WASM (Andre Weissflog) | `play.html?game=<key>` (rewrites to `?file=&input=` for sokol_args) |
| Magnavox Odyssey² | libretro/libretro-o2em + custom SDL2/emscripten frontend | `play.html?game=<key>` |
| GCE Vectrex | DrSnuggles/jsvecx, our fork with the speech DAC added | `play.html?game=<key>` |
| Game Boy / GBC | EmulatorJS + gambatte libretro core | `play.html?game=<key>` |
| Atari Lynx | EmulatorJS + handy libretro core | `play.html?game=<key>` |
| Game Gear / Master System | EmulatorJS + genesis_plus_gx libretro core | `play.html?game=<key>` |
| Arcade | EmulatorJS + MAME 2003-Plus libretro core | `play.html?game=<key>` |

On genx-dos.fun, every ROM is served by the site itself — nothing is fetched from anywhere else at runtime.

The five VICE-family bundles (VIC-20, MAX, C64, C16, Plus/4) share a unified input config (`keyboardInput` enabled + `vice_joyport_type='1'` Numpad) so typing and joystick coexist. Numpad 8/4/6/2 = joystick directions, 0/5 = fire, everything else types. Esc is browser-captured (exits pointer-lock/fullscreen) so we remap RUN/STOP to **Scroll Lock** + **Pause/Break** via `systems/_shared/genx-vice-softkeys.js` (RESTORE stays on the libretro default Page Up). The PET sits separately on Thomas Skibo's pet2001 (vanilla JS, BSD-2-Clause) — keyboard-only and unrelated to the VICE plumbing, with Esc as its RUN/STOP since nothing there captures it; see the wiki for the migration story.

Soft keys are **per game**: the button appears only where that game's gamedoc names the key in its Controls table, via `systems/_shared/genx-softkey-policy.js` and a `softkeys.json` generated by `tools/build-softkey-map.py` — six of the ten TRS-80 games use CLEAR, four of the twenty BBC games use COPY, and the rest show nothing. The BBC bundles (jsbeeb) add a **COPY** button under the machine via `systems/_shared/genx-bbc-copykey.js` — the BBC COPY key maps to the PC End key, which isn't obvious, so titles that use it (as an in-game "continue" or action key) get a click target. The TRS-80 Model III (sdltrs) likewise adds a **CLEAR** button, under the machine, via `systems/_shared/genx-trs80-softkeys.js`.

## USB gamepads

The EmulatorJS bundles read pads natively through the libretro cores. For standalone engines with no Gamepad API of their own, `systems/_shared/genx-gamepad-keys.js` polls pad 0 and synthesizes the keyboard events the engine already understands, driven by a per-game `window.GenXGamepadMap` (axes + button-index → key) defined in the bundle's play page — so each game's pad layout presses that game's own verified keys. The pad is gameplay-only — a game's title/start stays on the keyboard. Currently wired: Amstrad CPC, Acorn Electron, ZX Spectrum and the ZX81's action games (the ZX81 pages also filter out keys with no in-game function, since a stray Space is BREAK on that machine). Axis presses use hysteresis (on at 0.5, off at 0.3) so a hovering stick can't machine-gun key events, an idle pad sends nothing, and `?paddebug` on any wired play page shows a live log of what the shim is sending.

The **Tandy CoCo** is the exception: XRoar has its own joystick support, so a pad is handed to the emulator itself rather than translated into key presses — `games.json` names the profile and the port per game. Only the games that want a joystick get one, because XRoar's keyboard joystick *consumes* the cursor keys and would otherwise break a keyboard-controlled game.

The **Vectrex** reads a pad natively too, and is the one machine here where that matters beyond convenience. Its controller was genuinely analogue in 1982, and the engine drives those same axes from the **left stick** — how far you push it counts, not just which way, which no D-pad reproduces. Every game reads the stick and the four face buttons, so nothing is per-game about it.

**A pad needs the browser to be able to enumerate it.** Chromium browsers only reveal a gamepad to a page that currently has focus, so if a pad is not picked up, click the game area and press a button on it again. That is the whole of it on the CoCo and Vectrex pages, which drive a real joystick rather than synthesizing key events the way the shim bundles do. A sandboxed browser is worth ruling out before anything else: a Flatpak or Snap build that cannot see the host's `/run/udev` enumerates no gamepads at all, on any site, because that is how a browser finds them on Linux.

## Save / load state

Most bundles carry **save** / **load** controls in the bottom-left corner — each opens a drop-up menu of **five save slots per game**, an instant in-browser snapshot of the running machine kept in memory and persisted to **IndexedDB** (`gx-savestate`, keyed `platform:game:slot`) so the slots survive a reload. Because they're keyed per game, different games keep independent saves. The 13 EmulatorJS bundles use the libretro cores' own state API (`systems/_shared/genx-savestate.js`); the standalone engines that expose a reachable save-state — TI-99/4A, BBC Micro/Master (mid-game, even Elite), MSX, Tandy CoCo, Odyssey², Atari 400/800XL and Amstrad CPC — ride each emulator's native API through `systems/_shared/genx-savestate-std.js` + a small per-bundle `GenXStateAdapter`. Three needed a WASM rebuild to expose state the stock build hid: the **Odyssey²** (o2em — call libretro's dead-code-eliminated `retro_serialize`/`retro_unserialize`), the **Atari 400/800XL** (atari800 fork — `StateSav_*`, deferred through the frame loop to dodge an ASYNCIFY clash) and the **Amstrad CPC** (tiny8bit — export chips' `cpc_save_snapshot`/`cpc_load_snapshot`). The remaining engines (Apple, Electron, Spectrum, ZX81, Intellivision, PET) expose no reachable state API, so those bundles have no buttons. The TRS-80 Model III (sdltrs) ships a built-in save-state (`trs_state_save`/`trs_state_load`) that isn't wired to buttons yet — so no buttons there either, for now.

## Documentation

See the [wiki](https://genx-dos.fun/docs/wiki/) for the long form. Each engine's integration story is its own page.

Prefer a narrative read? **[Booting a Museum in a Browser Tab](https://genx-dos.fun/docs/article/)** is a magazine-style feature on the project — the concept, the static/no-build constraint, the emulator war stories, and the curation philosophy.

- **[Project Overview](https://genx-dos.fun/docs/wiki/Project-Overview.html)** — what the site does and how it's structured
- **[Virtual Filesystem](https://genx-dos.fun/docs/wiki/Virtual-Filesystem.html)** — the simulated `C:` drive and menu layout
- **[Commands](https://genx-dos.fun/docs/wiki/Commands.html)** — the DOS commands the prompt understands
- **[Font System](https://genx-dos.fun/docs/wiki/Font-System.html)** — how we draw the 12×12 CP437 glyphs
- **[Emulators](https://genx-dos.fun/docs/wiki/Emulators.html)** — index of every engine, each with its own page
- **[Customising the Filesystem](https://genx-dos.fun/docs/wiki/Customising-the-Filesystem.html)** — adding entries, batches, menus
- **[Your Data](https://genx-dos.fun/docs/wiki/Your-Data.html)** — exactly what GenX-DOS keeps in your browser's local storage, and when (nothing leaves your machine)

## Removal upon request

**If you hold rights in anything bundled here — or legally represent someone who does — and you raise an identified copyright or IP concern, it will be taken down straight away, pending a solution.** A request needs three things: who you are, your standing (rights holder, or who you represent and in what capacity), and what the material is with the basis of the concern. No notice format, registration certificate or legal citation is required — that is simply so nothing is pulled on an anonymous say-so. Use the contact form at <https://genx-dos.fun/contact.html> — no account needed anywhere — or open an issue at <https://github.com/Retro-Jack/GenX-DOS/issues> if you'd rather it were public. Applies to everything here, not just games: titles, ROMs and BIOS images, emulator code, artwork, fonts, docs, names and marks. Full statement in [ATTRIBUTION.md](ATTRIBUTION.md#removal-upon-request).

## License

The original work is under **two** licences. Nearly all of it — the DOS prompt and its filesystem, the AMIBIOS POST animation, the menu tree, the home page, the feature article, the wiki, the instruction pages, the artwork and the prose — is **CC BY-NC 4.0**. The emulator-facing glue is **GPL-3.0-or-later**: `systems/_shared/genx-*.js`, `systems/_shared-ejs/genx-*.js` and `systems/*/play.html`, each carrying an SPDX header saying so, with the licence text in [COPYING](https://github.com/Retro-Jack/GenX-DOS/blob/master/COPYING).

The split exists because that glue loads and drives GPL engines in the same browser context, which makes it part of a combined work with them — and the GPL does not allow the further restriction that NonCommercial would impose. It does not relicense any third-party component, and it does not make the repository as a whole GPL.

The full text is in **[LICENSE.TXT](LICENSE.TXT)**, and **[ATTRIBUTION.md](ATTRIBUTION.md)** is the canonical record of every bundled third-party component (source URLs, authors, BIOS/ROM provenance, bezel artwork licences, and BY-SA share-alike obligations). Summary below.

- DOS terminal, virtual filesystem, and 12×12 CP437 font sprite system by Mike, written informally for **LGR — Lazy Game Reviews** (Clint Basinger, <http://www.lazygamereviews.com>)
- Both favicons — `favicon.ico` and the six-frame `animated_favicon1.gif`, which cross-fades between `C:\` and **LGR** — are from the same LGR base
- AMIBIOS POST animation, emulator integration wrappers, menu tree, and bundled-emulator-specific code by Retro-Jack
- apple1js: MIT (whscullin/apple1js) — built from our fork, Retro-Jack/apple1js
- jsbeeb: GPL-3.0-or-later (mattgodbolt/jsbeeb) — built from our fork, Retro-Jack/jsbeeb
- ElkJS: (c) Darren Coles 2013 (dmcoles/elkjs) — 6502 core ported from Elkulator by Tom Walker
- apple2js: MIT (whscullin/apple2js)
- FCEUmm: GPL-2.0 (libretro NES core) — mirrored from `cdn.emulatorjs.org/stable/`
- Stella: GPL-2.0 (`stella2014` libretro core, stella-emu) — Atari 2600; mirrored from `cdn.emulatorjs.org/stable/`
- ProSystem: GPL-2.0 (`prosystem` libretro core, stella-emu/libretro — Atari 7800) — mirrored from `cdn.emulatorjs.org/stable/`
- WebMSX: MIT (ppeccin/WebMSX, Paulo Peccin)
- JSSpeccy 3: GPL-3.0 (Matt Westcott / gasman)
- JtyOne: GPL-2.0 (Simon Holdsworth, port of Mike Wynne's EightyOne)
- XRoar: GPL-3.0+ (Ciaran Anscomb)
- sdltrs: BSD-2-Clause (Mark Grebe / Jens Guenther, gitlab.com/jengun/sdltrs) — TRS-80 Model III, built from source to WASM; Model III ROM (©Tandy/Microsoft) bundled for emulation
- Js99'er: GPL-2.0 (Rasmus Moustgaard) — vanilla-JS build
- atari800: GPL-2.0+ (atari800/atari800 v5.2.0, built from source to WASM); the machines run **genuine Atari ROMs** — OS-B on the 400, XL/XE OS Rev 2 on the 800XL, and Atari BASIC Rev C on both — supplied at runtime from `roms/` via `-osb_rom` / `-xlxe_rom` / `-basic_rom`. The build also contains Avery Lee's AltirraOS/AltirraBASIC reimplementations, but they are only a fallback for when no real ROM is present, and never load here
- EmulatorJS: GPL-3.0 (EmulatorJS/EmulatorJS) — modern fork of emularity; shared across 14 bundles via `systems/_shared-ejs/` — the five VICE-family bundles, ColecoVision, NES, Atari 2600, Atari 7800, Sega Master System, the three handhelds (Game Boy/GBC, Lynx, Game Gear) and the arcade section
- VICE: GPL-2.0 (vice-emu.sourceforge.net) — libretro cores (`x64`, `xvic`, `xplus4`) mirrored from `cdn.emulatorjs.org/stable/`
- pet2001: BSD-2-Clause (Thomas Skibo) — vanilla-JS PET 2001 emulator at `systems/pet/pet2001/`, from our fork, Retro-Jack/pet2001
- JSVecX: GPL-3.0 (DrSnuggles/jsvecx, after raz0red's port of VecX) — our fork, Retro-Jack/jsvecx, adds the speech DAC
- VirtualT: BSD (Ken Pettit and Stephen Hurd) — core extracted and built to WASM by us; source and recipe in `systems/m100/src/`
- gearcoleco: GPL-3.0 (Drhelius) — libretro ColecoVision core mirrored from `cdn.emulatorjs.org/stable/`
- gambatte: GPL-2.0 (libretro Game Boy / Game Boy Color core, sinamas)
- handy: zlib (libretro Atari Lynx core, K. Wilkins)
- Genesis Plus GX: non-commercial redistribution licence (libretro core, Eke-Eke) — Master System and Game Gear
- MAME 2003-Plus: classic MAME non-commercial licence, MAME 0.78 (libretro arcade core; the MAME Team and the Libretro MAME 2003-Plus team)
- ColecoVision BIOS: ©1982 Coleco, bundled for emulator-only use
- jzIntv: Joe Zbiciak (free-for-personal-use terms) — WASM build mirrored from [mholzinger/intellivision-overlay-editor](https://github.com/mholzinger/intellivision-overlay-editor)
- Intellivision EXEC + GROM BIOS: ©1979 Mattel Electronics, bundled for emulator-only use
- floooh/chips-test tiny8bit CPC WASM: MIT (Andre Weissflog) — locally rebuilt from source (overlays patched out + save-state wrappers; see `systems/cpc/BUILDING-WASM.md`)
- libretro-o2em: Artistic-2.0 (libretro/libretro-o2em, original o2em by Daniel Boris / Andre de la Rocha) — compiled from upstream source via `systems/odyssey2/build.sh`
- Magnavox Odyssey² BIOS (`o2rom.bin`): ©1978 Magnavox/Philips, bundled for emulator-only use

[![License: CC BY-NC 4.0](docs/badges/license-cc-by-nc-4.0.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![Glue: GPL-3.0-or-later](docs/badges/license-gpl-3.0-or-later.svg)](https://github.com/Retro-Jack/GenX-DOS/blob/master/COPYING)

The menu trees, AMIBIOS POST animation, prompt, writing and artwork authored by Jack Horton are licensed under **Creative Commons Attribution-NonCommercial 4.0 International**. The emulator-facing glue — `systems/_shared/genx-*.js`, `systems/_shared-ejs/genx-*.js` and `systems/*/play.html` — is **GPL-3.0-or-later**, because it drives GPL engines in the same browser context and NonCommercial would be a further restriction the GPL does not allow. See **[LICENSE.TXT](LICENSE.TXT)** for the full terms of both.

Please note that GenX-DOS is a composite project containing bundled emulators, assets, and the LGR terminal base framework. These components are explicitly excluded from both licences above and remain bound by their original upstream terms. See [ATTRIBUTION.md](ATTRIBUTION.md) for full compliance details.
