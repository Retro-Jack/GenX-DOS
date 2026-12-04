# Attribution

GenX-DOS bundles third-party emulators, libraries, system ROMs, and visual
assets. This file is the canonical record of those components and the terms
under which they are redistributed.

The live site, genx-dos.fun, carries all of it. **This repository and the
release zip carry no game ROMs, BIOS or firmware beyond what each
emulator's own maintainer shipped with it.**
Rows below for files that are absent here describe the site's copy;
[ROMS.txt](ROMS.txt) lists them.

It is maintained alongside [CHANGELOG.md](CHANGELOG.md): whenever a new
emulator, BIOS, ROM, bezel, font, or other asset is added or replaced, an
entry is added here.

The summary list in [README.md](README.md) is a quick-reference; this file is
the authoritative version.

---

## Removal upon request

**If you hold rights in anything bundled here, or legally represent someone who
does, and you raise an identified copyright or intellectual-property concern,
the material in question will be removed immediately.** Not debated, not defended,
not delayed pending a formal process.

This applies to everything on the site and in this repository, not only games:
software titles, system ROMs and BIOS images, emulator code, artwork, fonts,
sound, documentation, trade marks and names. Note that the games and the firmware we
supplied are served by genx-dos.fun and are not in the repository at all — see
[ROMS.txt](ROMS.txt).

**What a request must contain.** Three things, so that nothing is pulled on an
anonymous say-so:

1. **Who you are** — a name, and the company or firm if you act for one.
2. **Your standing** — that you hold the rights, or who you represent and in
   what capacity.
3. **What and why** — the specific title, file or asset, and the basis of the
   concern.

That is the whole bar. No notice format, no particular form of words, and no
registration certificates, chain-of-title documents or legal citations — a few
sentences covering those three points will be taken in good faith and acted on.

**Where to send it**
- Email admin@genx-dos.fun — the shortest route, and it needs no account
  anywhere
- Or open an issue, if you would rather it were public:
  <https://github.com/Retro-Jack/GenX-DOS/issues> (there is a "Content removal
  request" template, but a plain issue is fine)

The same procedure is published on its own page — [REMOVAL.md](REMOVAL.md) — for
anyone who would rather not read it inside an attribution file. It adds what we
can and cannot reach: our site and repository, but not other people's copies or
third-party archives.

Removal will happen as soon as such a request reaches me. GenX-DOS is a
non-commercial preservation project run by one person; nothing here is worth
anyone's legal costs, mine included, and no title in it matters more than a
rights holder's wishes about their own work.

---

## Site code

- **DOS terminal, virtual filesystem, and 12×12 CP437 font sprite system**
  — by Mike, who wrote it informally for **LGR — Lazy Game Reviews**
  (Clint Basinger, <http://www.lazygamereviews.com>). LGR's own site
  metadata credits Mike — `<meta name="Generator" content="Mike">` and
  `<meta name="Originator" content="Mike's brain -- thanks, Mike!">`.
  The interactive prompt under `prompt/`, the `fs.js` virtual `C:` drive
  layout, the command dispatcher, and the CP437 sprite font and renderer
  originate from **LGR-DOS** (the "LGR-DOS Command Prompt"), LGR's
  in-browser DOS-prompt project. GenX-DOS extends that base.
- **Both favicons** — `favicon.ico` (32×32) and `animated_favicon1.gif`
  (16×16) — also LGR's, part of the same initial import. The `.ico` is
  the green `C:\` prompt; the GIF is the same icon in six frames, which
  hold on `C:\` for two seconds, cross-fade to **LGR** for two, and
  fade back. The tab icon has been crediting LGR the whole time. Both
  are served from the site root, from `prompt/` and from
  `systems/_shared/`, and every copy is byte-identical to the original.
  (The `favicon.ico` under `systems/bbcmicro/dist/` and
  `systems/bbcmaster/dist/` is a different file, and comes from jsbeeb.)
- **AMIBIOS POST animation, emulator integration wrappers, menu tree,
  and all bundled-emulator-specific code** — © Retro-Jack. Original work
  added on top of the LGR terminal base.
- Retro-Jack's original work (above) is licensed **CC BY-NC 4.0**, with one
  exception: the emulator integration wrappers named above are the
  emulator-facing glue, and that is **GPL-3.0-or-later** — see `LICENSE.TXT`
  for the split and the reasoning, and `COPYING` for the GPL text. The LGR
  terminal base is explicitly **excluded** from both and stays under LGR's own
  terms: source-available, with a clear credit to the LGR base required in any
  derivative work.

---

## Emulators

Each bundle directory contains the upstream `LICENSE` or `COPYING` file where
one was provided. Build recipes for self-compiled WASM bundles live with their
bundle (`systems/odyssey2/build.sh`, `systems/cpc/BUILDING-WASM.md`); atari800's
`build-wasm.sh` lives in the [`Retro-Jack/atari800`](https://github.com/Retro-Jack/atari800)
fork rather than the bundle.

| Bundle directory | Upstream project | Author(s) | Licence |
| --- | --- | --- | --- |
| `systems/apple1/` | apple1js, built from the [`Retro-Jack/apple1js`](https://github.com/Retro-Jack/apple1js) fork (local changes in the fork's `GENX-CHANGES.md`) | Will Scullin (whscullin) | MIT |
| `systems/apple2/` | apple2js | whscullin | MIT |
| `systems/bbcmicro/`, `systems/bbcmaster/` | jsbeeb, built from the [`Retro-Jack/jsbeeb`](https://github.com/Retro-Jack/jsbeeb) fork (same engine in two bundles — the Micro bundle boots Model B, the Master bundle boots `model=Master`; local changes in the fork's `GENX-CHANGES.md`) | Matt Godbolt | GPL-3.0-or-later |
| `systems/electron/` | ElkJS | Darren Coles (6502 core ported from Tom Walker's Elkulator) | © Darren Coles 2013 (no SPDX header in source) |
| `systems/jsnes/` | EmulatorJS + FCEUmm libretro core | EmulatorJS team; libretro/libretro-fceumm | GPL-3.0 (EmulatorJS), GPL-2.0 (FCEUmm) |
| `systems/stella/` | EmulatorJS + Stella (`stella2014`) libretro core | EmulatorJS team; stella-emu / libretro | GPL-3.0 (EmulatorJS), GPL-2.0 (Stella) |
| `systems/js7800/` | EmulatorJS + ProSystem (`prosystem`) libretro core | EmulatorJS team; libretro/prosystem | GPL-3.0 (EmulatorJS), GPL-2.0 (ProSystem) |
| `systems/arcade/` | EmulatorJS + MAME 2003-Plus (`mame2003_plus`) libretro core | EmulatorJS team; Nicola Salmoria and the MAME Team; the Libretro MAME 2003-Plus team | GPL-3.0 (EmulatorJS), classic MAME non-commercial licence (MAME 0.78) |
| `systems/arcade/games/*.zip` | Arcade romsets — 100 cabinets, 1976-1989, ten manufacturers (Atari, Capcom, Irem, Konami, Midway, Namco, Nintendo, Sega, Taito, Williams) | the original manufacturers, or whoever holds those rights now | Served by the live site for historical preservation; the boards have been out of production for 30+ years. The core's own licence is non-commercial, as this project is |
| `systems/msx1/`, `systems/msx2/` | WebMSX (same engine in two bundles — the MSX1 bundle boots `M=MSX1`, the MSX2 bundle boots `M=MSX2`) | Paulo Peccin | MIT |
| `systems/jsspeccy/` | JSSpeccy 3.2 | Matt Westcott (gasman) | GPL-3.0 |
| `systems/jsvecx/` | JSVecX (fork of raz0red's port of Valavan Manohararajah's VecX), with the speech DAC added | Retro-Jack fork of DrSnuggles | GPL-3.0 |
| `systems/jtyone/` | JtyOne (port of Mike Wynne's EightyOne) | Simon Holdsworth | GPL-2.0 |
| `systems/xroar/` | XRoar (WASM) | Ciaran Anscomb | GPL-3.0-or-later |
| `systems/psion5mx/` | WindEmu — Psion Series 5mx (EPOC R5), built to WASM with Emscripten (see `systems/psion5mx/PROVENANCE.md`) | Ash Wolf (Treeki); ARM disassembly modified from mGBA by endrift | MPL-2.0 |
| `systems/trs80/` | sdltrs (SDL2 TRS-80 emulator), built from source to WASM | Mark Grebe / Jens Guenther (gitlab.com/jengun/sdltrs) | BSD-2-Clause |
| `systems/trs80/model3.rom` | TRS-80 Model III ROM (14 KB) | © Tandy / Microsoft | Bundled for emulator-only use; fetched by the page and written into the emulator's in-memory filesystem at boot |
| `systems/js99er/` | Js99'er (vanilla-JS build) | Rasmus Moustgaard | GPL-2.0 |
| `systems/dos/jsdos/` | js-dos 8.4.1 — the `emulators` layer only (`emulators.js`, `wdosbox.js`, `wdosbox.wasm`), wrapping DOSBox compiled to WASM. The js-dos player itself is not used. | Alexander Guryanov ([caiiiycuk](https://github.com/caiiiycuk)), on DOSBox by the DOSBox team | GPL-2.0 — declared in the package's own `package.json` and on npm; note the upstream `8.xx` branch ships no LICENSE file, while `7.xx` carries the full GPL-2 text |
| `systems/js99er/carts/*.rpk` | TI-99/4A cartridge ROMs (10 commercial titles, 1980-1983) | Texas Instruments / Imagic / Sega — original publishers | Distributed for retro-preservation; carts are 40+ years out of commerce. |
| `systems/atari800/`, `systems/atari400/` | atari800 v5.2.0, built from source to WASM (same core shipped in two bundles — the 400 bundle boots OS-B, the 800XL bundle boots OS-XL) | atari800 project | GPL-2.0+ |
| `systems/atari400/roms/atariosb.rom` | Atari OS-B (400/800) | Atari, Inc. | © 1980 Atari. The genuine ROM, assembled from its three chips. Replaced Avery Lee's AltirraOS on 02/09/2026 |
| `systems/atari800/roms/atarixl.rom` | Atari XL/XE OS Rev 2 (800XL) | Atari, Inc. | © 1983 Atari. Genuine ROM |
| `systems/atari400/roms/ataribas.rom`, `systems/atari800/roms/ataribas.rom` | Atari BASIC Rev C | Atari, Inc. | © 1983 Atari. Genuine ROM, one copy per bundle |
| `systems/intv/` | jzIntv (WASM build) | Joe Zbiciak | Free for personal/non-commercial use. WASM build mirrored from [mholzinger/intellivision-overlay-editor](https://github.com/mholzinger/intellivision-overlay-editor) |
| `systems/odyssey2/` | libretro-o2em, custom SDL2/emscripten frontend | original o2em by Daniel Boris + Andre de la Rocha; libretro fork by libretro authors; frontend by Retro-Jack | Artistic-2.0 (libretro-o2em, verified against upstream); frontend bundled under repo terms |
| `systems/cpc/` | floooh's tiny8bit CPC WASM — locally rebuilt from `floooh/chips-test` (status bar + muted-speaker icon patched out, plus `gx_state_*` save-state wrappers; see `systems/cpc/BUILDING-WASM.md`) | Andre Weissflog | MIT |
| `systems/pet/pet2001/` | pet2001 (vanilla-JS PET 2001 emulator), from the [`Retro-Jack/pet2001`](https://github.com/Retro-Jack/pet2001) fork (local changes in the fork's `GENX-CHANGES.md`) | Thomas Skibo | BSD-2-Clause |
| `systems/_shared-ejs/` | EmulatorJS framework | EmulatorJS team | GPL-3.0 |
| `systems/_shared-ejs/ejs/data/cores/` | VICE libretro cores (`x64`, `xvic`, `xplus4`) | vice-emu.sourceforge.net | GPL-2.0 |
| `systems/_shared-ejs/ejs/data/cores/` | gearcoleco libretro core (ColecoVision) | Drhelius | GPL-3.0 |
| `systems/_shared-ejs/ejs/data/cores/` | FCEUmm libretro core (NES) | libretro/libretro-fceumm | GPL-2.0 |
| `systems/_shared-ejs/ejs/data/cores/` | Stella libretro core (`stella2014`, Atari 2600) | stella-emu / libretro | GPL-2.0 |
| `systems/_shared-ejs/ejs/data/cores/` | gambatte libretro core (Game Boy / Game Boy Color) | libretro/gambatte (sinamas) | GPL-2.0 |
| `systems/_shared-ejs/ejs/data/cores/` | handy libretro core (Atari Lynx) | libretro/libretro-handy (K. Wilkins) | zlib / GPL-compatible |
| `systems/_shared-ejs/ejs/data/cores/` | genesis_plus_gx libretro core (Sega Game Gear / Master System / Mega Drive) | libretro/Genesis-Plus-GX (Eke-Eke) | non-commercial redistribution licence (see core) |
| `systems/_shared-ejs/ejs/data/cores/` | prosystem libretro core (Atari 7800) | libretro/prosystem (Greg Stanton, libretro port) | GPL-2.0 |
| `systems/_shared-ejs/ejs/data/cores/` | mame2003_plus libretro core (the arcade section) | Nicola Salmoria and the MAME Team; the Libretro MAME 2003 and MAME 2003-Plus teams | classic MAME non-commercial licence (MAME 0.78) |

### Corresponding source for the engine binaries

The GPL asks whoever distributes a binary to also make its source available, and
the Artistic License asks the same of modified versions.
The engines below ship here as compiled binaries, so this is where their source
lives. None of it is fetched at runtime — these are links for anyone wanting to
rebuild or inspect what we ship.

| Binary we ship | Corresponding source |
|---|---|
| `_shared-ejs/ejs/` — EmulatorJS runtime (GPL-3.0) | https://github.com/EmulatorJS/EmulatorJS |
| `vice_x64`, `vice_xvic`, `vice_xplus4` (GPL-2.0) | https://sourceforge.net/projects/vice-emu/ — libretro packaging: https://github.com/libretro/vice-libretro |
| `fceumm` (GPL-2.0) | https://github.com/libretro/libretro-fceumm |
| `gearcoleco` (GPL-3.0) | https://github.com/drhelius/Gearcoleco |
| `stella2014` (GPL-2.0) | https://github.com/libretro/stella2014-libretro |
| `gambatte` (GPL-2.0) | https://github.com/libretro/gambatte-libretro |
| `handy` (zlib) | https://github.com/libretro/libretro-handy |
| `genesis_plus_gx` (non-commercial redistribution licence) | https://github.com/libretro/Genesis-Plus-GX |
| `prosystem` (GPL-2.0) | https://github.com/libretro/prosystem-libretro |
| `mame2003_plus` (MAME non-commercial licence) | https://github.com/libretro/mame2003-plus-libretro |
| `atari400/`, `atari800/` — `atari800.wasm` (GPL-2.0+) | built by us: https://github.com/Retro-Jack/atari800 (`build-wasm.sh`, `BUILDING-WASM.md`) |
| `odyssey2/` — o2em core | built by us from https://github.com/libretro/libretro-o2em via `systems/odyssey2/build.sh`; our SDL2 frontend (`frontend.c`) sits beside it |
| `apple1/` — Will Scullin's apple1js (MIT) | our fork, `genx` branch, changes and build steps in `GENX-CHANGES.md`: https://github.com/Retro-Jack/apple1js |
| `bbcmicro/`, `bbcmaster/` — jsbeeb (GPL-3.0+) | our fork, changes in `GENX-CHANGES.md`: https://github.com/Retro-Jack/jsbeeb |
| `pet/` — Thomas Skibo's pet2001 (BSD-2-Clause) | our fork of https://github.com/skibo/skibo.github.io, `genx` branch, changes in `GENX-CHANGES.md`: https://github.com/Retro-Jack/pet2001 |
| `m100/` — VirtualT (BSD) | `systems/m100/src/` in this repo |
| `trs80/` — sdltrs (BSD-2-Clause) | https://gitlab.com/jengun/sdltrs |

**o2em is Artistic-2.0, not GPL** (checked upstream 17/08/2026). This entry used
to read GPL-2.0+, which looks to have been an assumption from most libretro
cores being GPL. `libretro/libretro-o2em` carries a `COPYING` that is the
Artistic License 2.0, our bundled copy is byte-identical to it, and no source
file in the core carries a GPL header. The original O2EM was Artistic-licensed
and the libretro port kept those terms.

### How the cores are mirrored

EmulatorJS-flavoured libretro cores (FCEUmm, VICE family, gearcoleco, Stella,
gambatte, handy, genesis_plus_gx, prosystem) are mirrored from `cdn.emulatorjs.org/stable/` rather than rebuilt
locally. The upstream CDN serves the same `.data` archives EmulatorJS itself
loads from.

**Exception — `gambatte` (Game Boy):** the current `stable` build is broken —
it renders a blank white panel (no ROM ever displays). Verified June 2026. We
mirror the `nightly` build instead (`cdn.emulatorjs.org/nightly/`), which
works. All other cores stay on `stable`. (`vice_x128` was a second exception
for the same reason until the C128 was dropped on 03/09/2026.)

### Self-compiled WASM builds

- **atari800** — built from `atari800/atari800` v5.2.0 source via
  [`Retro-Jack/atari800`](https://github.com/Retro-Jack/atari800) fork
  (adds `build-wasm.sh` + `BUILDING-WASM.md` on top of upstream). The
  pre-built `.js` + `.wasm` in this repo correspond to that build script.
  The fork also adds `gx_state_*` `EMSCRIPTEN_KEEPALIVE` wrappers around
  atari800's `StateSav_*AtariState`, run from a `gx_state_poll()` in the
  `sdl/main.c` frame loop so the file-based save/load is deferred onto the
  main-loop ASYNCIFY stack (a direct call would be a second concurrent
  asyncify op and corrupt the heap) — that's what drives the page's
  save/load buttons.
- **cpc (tiny8bit)** — rebuilt from `floooh/chips-test` via fibs (Deno +
  emsdk), recipe in `systems/cpc/BUILDING-WASM.md`. Beyond the overlay
  removal, `examples/emus/cpc.c` gains `gx_state_*` `EMSCRIPTEN_KEEPALIVE`
  wrappers around chips' `cpc_save_snapshot`/`cpc_load_snapshot`, with
  `HEAPU8` added to `EXPORTED_RUNTIME_METHODS` in the fibs `emscripten.ts`.
  The chips snapshot is a self-contained struct copy (no `emscripten_sleep`),
  so unlike atari800 the adapter calls it straight from the button — no
  frame-loop deferral.
- **jsbeeb (BBC Micro / Master)** — built from the
  [`Retro-Jack/jsbeeb`](https://github.com/Retro-Jack/jsbeeb) fork (a pure-JS
  Vite build; the pre-built `dist/assets/` engine files in both bundles come
  from `npm run build` on the fork's `main` branch). Two local changes, both
  documented in the fork's `GENX-CHANGES.md`: (1) **d-pad gamepad remap** —
  four `GP.D12`–`GP.D15` cases in `src/gamepads.js` so a launch URL can map the
  d-pad buttons to any BBC key (jsbeeb hardwires them to Z/X/:/? with no remap
  hook); this is a general improvement offered upstream on the fork's clean
  `gamepad-dpad-remap` branch. (2) **monitor inset** — `src/main.js`
  `bottomReservedSize` widened 68→120 for the sitewide-wallpaper breathing room
  (GenX-local, not upstreamed). The fork tracks upstream releases — currently **rebased onto jsbeeb
  1.14.0** (July 2026). Hats off to Matt Godbolt for being on the ball: 1.14.0
  shipped the [#704](https://github.com/mattgodbolt/jsbeeb/pull/704) workaround
  for a Chrome 150 V8 bug that had been wedging the emulator, within a day of it
  surfacing — rebasing this fork onto it cleared the BBC freeze on GenX-DOS with
  nothing more to do on our side.
- **libretro-o2em** — built from upstream libretro/libretro-o2em via
  `systems/odyssey2/build.sh`. Custom SDL2/emscripten frontend
  (`frontend.c`) statically linked with the libretro core; reproducible
  with emsdk. `frontend.c` also adds `gx_state_*` `EMSCRIPTEN_KEEPALIVE`
  wrappers around the core's `retro_serialize`/`retro_unserialize` to
  expose save/load state to the page (with `HEAPU8` in
  `EXPORTED_RUNTIME_METHODS`).
- **sdltrs (TRS-80 Model III)** — built from `jengun/sdltrs`
  (gitlab.com/jengun/sdltrs) to WASM via emscripten (`build-wasm.sh`,
  `-sASYNCIFY` + `-sUSE_SDL=2`, `-sMODULARIZE`). Two `#ifdef __EMSCRIPTEN__`
  patches swap sdltrs's blocking `SDL_Delay` throttle (`trs_interrupt.c`) and
  `SDL_WaitEvent` (`trs_sdl_interface.c`) for `emscripten_sleep`, so the
  continuous Z80 loop yields once per timer tick and the page stays
  responsive. The bundle runs as a Model III (`-model 3`), whose ROM is
  fetched by the page and written into MEMFS at boot rather than embedded, so
  the machine can change without an emscripten rebuild. The build still
  embeds a `/level2.rom` from its Model I days, but those 12 KB are zeroed in
  the shipped WASM, so it carries no Tandy firmware of its own. sdltrs ships
  a built-in save-state (`trs_state_save`/`trs_state_load`) that isn't wired to
  the page yet.
- **VirtualT (Tandy TRS-80 Model 100)** — Stephen Hurd & Ken Pettit's VirtualT
  (BSD, © 2004; [sourceforge.net/projects/virtualt](https://sourceforge.net/projects/virtualt/))
  is a full FLTK desktop emulator; this bundle is built from its **core only**.
  The FLTK-free 8085 CPU, memory, HD44102 LCD and keyboard-matrix sources are
  compiled to WASM with emscripten (`-sASYNCIFY` + `-sUSE_SDL=2`) behind a small
  headless SDL2 frontend (`frontend_sdl.c`) plus headless display / file / clock /
  stub units written for this project; the ~40 FLTK GUI/IDE/debugger files are
  dropped. Because so much of the original is stripped away this is an
  **acknowledgement, not a fork** — VirtualT's BSD licence and the original
  copyright are preserved in the retained sources. The 32 KB Model 100 ROM is
  embedded via `--embed-file`. The five headless units (`frontend_sdl.c` plus the
  display / file / clock / stub replacements), a reproducible `build.sh`,
  `BUILDING-WASM.md` and VirtualT's BSD licence are in `systems/m100/src/`.

---

## BIOS and system ROMs

Bundled for emulator-only use. These remain the property of their
copyright holders.

| File | System | Copyright |
| --- | --- | --- |
| `systems/coleco/colecovision.rom` | ColecoVision | © 1982 Coleco Industries |
| `systems/lynx/lynxboot.img` | Atari Lynx boot ROM (512 bytes) | © 1989 Atari Corp. (required by the handy core to start games) |
| `systems/intv/exec.bin`, `grom.bin` | Intellivision EXEC + GROM | © 1979 Mattel Electronics |
| `systems/odyssey2/o2rom.bin` | Magnavox Odyssey² (MD5 562d5ebf…) | © 1978 Magnavox/Philips. |
| `systems/max/games/maxbasic.crt` | Commodore MAX Machine BASIC cartridge | © 1982 Commodore. The MAX had no BASIC in ROM — it arrived on a cartridge, which is what the menu's eleventh entry loads. Not in this repository; see [ROMS.txt](ROMS.txt) |
| embedded in `systems/jsvecx/js/seamless.js` | GCE Vectrex boot ROM, 8 KB — base64 in the engine rather than a file, so a file-level audit will not find it | © 1982 Smith Engineering. Covered by the non-commercial permission described under **Game ROMs**; Mine Storm lives in this ROM, which is why it needs no cartridge |
| `systems/psion5mx/roms/5mx.rom` | Psion Series 5mx system ROM (10 MB) | © 1999 Psion / Symbian. Not in this repository; see [ROMS.txt](ROMS.txt) |

### Disk operating systems

The TRS-80 Model III has BASIC in ROM, but a diskless machine stops at the
boot ROM's `Diskette?` prompt, so the menu's **System disks** entry boots one
of two period disk operating systems instead.

| File | System | Copyright and permission |
| --- | --- | --- |
| `systems/trs80/disks/trsdos13.dmk` | TRSDOS 1.3, Model III (Jul 1, 1981) | © 1980 Tandy Corporation. Radio Shack's own DOS, shipped with disk-equipped Model IIIs. **No public distribution grant exists**, and it is included on the same footing as `systems/trs80/model3.rom`. |
| `systems/trs80/disks/ld3-531.dsk` | LDOS 5.3.1, Model I/III (1991) | © 1991 MISOSYS, Inc. Commercial third-party DOS sold for the TRS-80 through the 1980s, many owners preferring it to TRSDOS. **Roy Soltoff grants free permission to everyone to download and use this software and documentation and to redistribute it to others, provided this notice is retained.** That notice is retained here, and this row is the retention. |

---

## Game ROMs

The live site bundles several hundred 8-bit-era game ROMs across all platforms,
plus the hundred arcade romsets of the ARCADE section (the repo and release zip
keep only those an emulator's maintainer shipped with it — see
[ROMS.txt](ROMS.txt)).
These remain the copyright of their original publishers and are included
for historical preservation, emulator integration, and educational use.

Notable inclusions where the rights holder has explicitly released the
software under permissive terms:

- **Attack of the PETSCII Robots** (David Murray, The 8-Bit Guy, 2021) — the
  free shareware release, on the C64 (`systems/c64/games/petrobot.d64`) and the
  PET (`systems/pet/games/petrobot.d64`). Its own start-up screen says the
  shareware version is free to distribute; the full game is sold at
  [the8bitguy.com](https://www.the8bitguy.com/).
- **Apple I cassette tapes** — Integer BASIC era homebrew + Apple's own
  30th Anniversary demo by Brian Wiser. Sourced from the
  [Apple I Project](https://www.applefritter.com/apple1) archive.
- **GCE Vectrex — the whole library, including the boot ROM.** Jay Smith and
  Smith Engineering retain the rights; they are *not* public domain, contrary
  to a widespread claim. What Smith granted, from the mid-1990s, is standing
  permission to reproduce and distribute the software Smith Engineering
  published, on a **non-commercial, non-profit** basis. GenX-DOS is
  non-commercial in fact, and the work this bundle sits in — the menu, the
  instruction pages and the site around them — is CC BY-NC 4.0 by licence, so
  the bundle sits inside that permission rather than relying on the preservation basis
  below. The permission covers the software; it is not a transfer of rights,
  and **Removal upon request** at the top of this file applies as it does
  everywhere else.
- **The Atari bundles no longer use AltirraOS or Altirra BASIC.** Avery
  Lee's clean-room reimplementations are still compiled into
  `atari800.wasm` by `--enable-altirra_bios`, but they are a fallback the
  emulator only reaches when no real ROM is supplied, and both bundles now
  supply genuine Atari ROMs at runtime via `-osb_rom` / `-xlxe_rom` /
  `-basic_rom`. Site policy is that firmware must be the manufacturer's
  own, not a reimplementation.

For every other commercial title, redistribution on the live site is on a
preservation / personal-use basis, and will be withdrawn the moment a rights
holder asks — see **Removal upon request** at the top of this file.

---

### IBM PC (`systems/dos/games/`)

Ten DOS games, 1982–1990, and the operating system they ran on. Their standing differs entry by entry, and the differences matter more here than on most shelves:

| Game | Year | Author / publisher | Standing |
|---|---|---|---|
| Paratrooper | 1982 | Greg Kuperberg / Orion Software | Commercial; long out of commerce |
| Digger | 1983 | Windmill Software | Commercial; the original documentation grants no redistribution, and Windmill is long gone |
| Beast | 1984 | Dan Baker, Alan Brown, Mark Hamilton, Derrick Shadel | **Free to copy and give away** — stated on the game's own title screen, with a $20 contribution requested |
| Alley Cat | 1984 | Bill Williams / Synapse, published by IBM | Commercial; a port of the 1983 Atari 8-bit original |
| Sopwith | 1984 | David L. Clark / BMB Compuscience; reverse-engineered source by Andrew Jenner | **GNU GPL v2** — the author released the source and latterly relicensed it under the GPL. The binary here is **our own build** of that source with twelve lines changed, so the plane can be flown from the cursor keys. The modified source, the change notices and the build recipe are at [`Retro-Jack/sopwith-genx`](https://github.com/Retro-Jack/sopwith-genx), forked from the GPL source kept by Simon Howard at [`fragglet/sdl-sopwith`](https://github.com/fragglet/sdl-sopwith), where Clark's own release is preserved |
| Rogue | 1986 | Michael C. Toy, Kenneth C.R.C. Arnold; PC port by Jon Lane, design by Glenn Wichman | Binary identifies itself as the **public domain version**; the title screen still carries the 1983 A.I. Design copyright |
| Round 42 | 1986 | Elven Software Company | **Shareware** — the program's own notice grants a limited licence to copy it on a non-commercial basis, provided no fee is charged and the notice is not removed |
| Kingdom of Kroz | 1987 | Scott Miller / Apogee Software | **Freeware** since Apogee's release of March 2009; Apogee explicitly retained all rights |
| The Adventures of Captain Comic | 1988 | Michael A. Denio | **Shareware**, complete |
| Commander Keen: Marooned on Mars | 1990 | id Software / Apogee Software | **Shareware**, episode one — the freely distributable one |
| MS-DOS 4.00 | 1988 | Microsoft Corporation, jointly developed with IBM | **MIT licence** — Microsoft released the MS-DOS 4.00 source in 2024 at [`microsoft/MS-DOS`](https://github.com/microsoft/MS-DOS). The disk here is **our own build** of that source: the boot sector, `IO.SYS`, `MSDOS.SYS`, `COMMAND.COM` and the thirty utilities on it were all compiled from it with the period tools the release includes. `CONFIG.SYS` is ours, and there is deliberately no `AUTOEXEC.BAT`, so it boots the way a 1988 floppy did. Building it needed two repairs to the published source, both described in the wiki |

Where a game states its own terms on screen or in its own documentation, those terms are what is recorded above rather than a third party's summary of them.

**None of these files are in this repository or in the release zip**, in keeping with the rule that the repo carries the emulators and not the games we added. `ROMS.txt` lists every filename and the folder it belongs in. Each game's `dosbox.conf` *is* here, because we wrote it. Sopwith and MS-DOS 4.00 are the two that could be — both are our own builds of released source, and we publish that source — but they are held out with the rest so the rule stays one rule rather than a rule with two exceptions.

## Research and reference sources

Reference works — not bundled code — consulted to get the per-game gamedocs
right (control schemes and in-game behaviour). The project leans on them and is
glad to say so.

- **Paul Farrow — ZX81 disassemblies** ([www.fruitcake.plus.com](http://www.fruitcake.plus.com)).
  Paul's meticulous, fully-commented disassembly of *3D Monster Maze* (Malcolm
  Evans, New Generation Software, 1981) is the authority behind that ZX81
  gamedoc — the verified in-game keys and menu details we would otherwise have
  had to guess at. Painstaking preservation work, freely shared decades on.
  Thank you.

- **Mark Moxon — bbcelite.com** ([www.bbcelite.com](https://www.bbcelite.com)).
  Mark's fully-commented, line-by-line disassembly of *Elite* (Ian Bell & David
  Braben, Acornsoft 1984) across its 8-bit versions is the authority behind our
  Elite gamedocs — the correct publisher and year, the real flight and chart
  keys, and which features each port actually has (no Thargoids or suns on the
  Electron, the Master's fractional scoring). A monumental preservation effort,
  freely shared. Thank you.

- **David D. Busch — *25 Games for your TRS-80 Model 100*** (TAB Books, 1984).
  The Model 100 bundle's games are hand-transcribed BASIC type-in listings from
  this book, and its per-game chapters are the authority behind those gamedocs —
  the controls, scoring and how-to-play. A lovely artefact of the type-in era,
  leaned on here with thanks. As with the other bundled game code, these listings
  are included on a preservation / personal-use basis; a rights holder who wants
  them removed can open an issue.

- **Tandy — *TRS-80 Model 100 Owner's Manual*** (Radio Shack, 1983;
  [archive.org](https://archive.org/details/trs-80-m-100-user-guide)). The authority
  behind the Model 100 controls page — the exact TEXT / ADDRSS / SCHEDL usage and
  function-key labels (Find, Load, Save, Sel, Copy, Cut, Menu; and that ADDRSS and
  SCHEDL *find* records you enter in TEXT) come straight from it rather than memory.

- **dplassgit** — proposed the Tandy Model 100 as a GenX-DOS platform in
  [discussion #2, "Tandy 100?"](https://github.com/Retro-Jack/GenX-DOS/discussions/2)
  (*"Based on the Intel 8085 CPU… it definitely has the 8-bit feel"*). The whole
  platform exists because of that suggestion — and thanks to the above book, we
  were able to ship the usual amount of games, even when the primary source
  failed. Thanks for the nudge.

- **jimbro1000** — pointed out that the Tandy CoCo needs composite artifact
  colour in its high-resolution modes, and named the option that provides it
  (*"for the Tandy CoCo it really needs artifact emulation in hires black and
  white. For example Demon Attack should show black, white, red and blue"*).
  Demon Attack had been rendering in stark monochrome. Four games now carry
  the setting, and testing the suggestion turned up two more that needed it
  and three it would have spoiled. Thanks for the correction.

---

## Bezel artwork

`systems/_shared/bezels/` holds the transparent PNG monitor/console frames used by the CRT-bezel overlays. **Every platform is now wired to a bezel** (the per-emulator integration pass is complete).

Per maintainer policy, bezel / wallpaper / texture artwork is **not provenance-tracked** — these are anonymous hardware shots or generic CRT frames sourced from public web archives where the original photographer is no longer reachable, then processed locally (alpha-keying, screen cutout) in GIMP. Source-code dependencies stay fully tracked (above). Wired bezels ship without credit comments.

**Exception — `Amstrad.png`** is properly source-cleared and carries a binding obligation: cropped from [File:Amstrad_CPC464.jpg](https://commons.wikimedia.org/wiki/File:Amstrad_CPC464.jpg) (Wikimedia Commons) by Bill Bertram (username Pixel8), 7 May 2005, **CC-BY-SA 2.5**. Modifications inherit share-alike; `systems/cpc/play.html` carries the author + licence as an attribution comment.

**Exception — `NewBrain.png`** is likewise source-cleared in part and carries a binding obligation: the machine's body and VF tube are cropped from [File:New Brain IMG 4244.jpg](https://commons.wikimedia.org/wiki/File:New_Brain_IMG_4244.jpg) (Wikimedia Commons) by **Rama & Musée Bolo**, of a machine on display at the Musée Bolo, EPFL, Lausanne, **CC BY-SA 2.0 FR** (or CeCILL v2 at the user's choice). Modifications inherit share-alike. That photograph is of a French machine, so its AZERTY keyboard was replaced with one from the Home Computer Museum's [NewBrain page](https://www.homecomputermuseum.nl/en/collectie/grundy-business-systems-ltd/grundy-newbrain/) — a bezel is where a reader looks to find a key, and the emulator maps QWERTY. That site states no licence and credits no photographer, so that part is not source-cleared and falls under the policy above.

**`Psion5mx.png`** is cropped from a photograph on [smittytone's blog](https://blog.smittytone.net/) (the 5mx-term post), then processed locally (alpha-keying, screen cutout). The site states no licence, copyright claim or legal position of any kind — so, like the Home Computer Museum photo noted under `NewBrain.png`, it is not source-cleared and falls under the policy above.

(Note: jsbeeb's CUB monitor frame lives inside `systems/bbcmicro/dist/` and `systems/bbcmaster/dist/` as part of the upstream build, not this shared set.)

---

## Sound effects

| File | What it is | Source |
| --- | --- | --- |
| `systems/arcade/coin-drop.mp3` | A coin dropping through a slot mechanism, played when a coin goes in through the arcade coin door's slot or the 5 key. Converted from the original WAV to MP3; otherwise unaltered. **Licensed for this project** — the sound was bought from the vendor below, so it is used here by right rather than on any preservation basis. **On the web host only** (genx-dos.fun and its staging copy): it is not in this repository or the release zip, and the coin works silently without it. | **Foley Sound Library** (FSL05_07), published by **Hollywood Edge**; vendor **SoundDogs.com** |

## Fonts

- `systems/_shared/styles/VGA_font/f12.*.png` — 12×12 CP437 bitmap font sprites. Generated
  locally by `make_fonts.py` from Unicode CP437 mappings; the rendered
  glyph shapes derive from public-domain VGA CP437 reference data.

- `systems/newbrain/art/fonts/Segment16C-Regular.woff2` — **Segment16C**, the
  sixteen-segment face used for the NewBrain's VF panel, by **Daniel Wikholm**,
  2017. **CC0 Public Domain** — no rights reserved and no attribution required;
  credited here anyway. Full text ships beside it in `Segment16-LICENCE.txt`.
  Subsetted to `U+0020-007E` plus `U+2588` and converted from the original TTF.

- `styles/fonts/web437-vga.woff` — **Web437 IBM VGA 9×16**, from the Ultimate
    Oldschool PC Font Pack by **VileR** (<https://int10h.org/oldschool-pc-fonts/>),
    © 2016–2020 VileR. Licensed **CC BY-SA 4.0**
    (<https://creativecommons.org/licenses/by-sa/4.0/>). A genuine IBM VGA
    text-mode CP437 font; used on the home page (`index.html`) for the spec
    sheet and the "Enter the museum" button. Unmodified.

- `styles/fonts/michroma-400.woff2` — **Michroma** by Vernon Adams. Licensed
    **SIL Open Font License 1.1**. Display face on the home page and the
    feature article (`docs/article/index.html`).

- `styles/fonts/ibm-plex-mono-*.woff2` — **IBM Plex Mono** by Mike Abbink &
    Bold Monday for IBM. Licensed **SIL Open Font License 1.1**. The body and
    UI face everywhere: the landing page, the feature article, the wiki, the
    gamedocs and controls pages, and — declared separately in
    `systems/_shared/styles/genx-controls-link.css` so no play page has to pull
    in the whole design language — the two corner links on every emulator page.
    Subsetted to the Latin range.

---

## CSS / JS dependencies bundled per-emulator

- `systems/electron/jquery/jquery-1.9.1.js` + `jquery-ui-1.10.3.custom.min.js` —
  jQuery 1.9.1 and jQuery UI 1.10.3 custom build, MIT — required by ElkJS
  upstream. Kept as-is to avoid divergence from the ElkJS source.
- `systems/electron/` — ElkJS (© Darren Coles 2013) is **locally patched** from
  the upstream source: `display.js` row-doubling (removes upstream's baked-in
  scanlines), `sound.js` (adds the `soundInit()` AudioContext resume the upstream
  `soundToggle()` referenced but never defined, plus a 25% output mix), and
  `elkjs.js` (`resumeAudio()`, to start sound on a user gesture). The upstream
  duplicate jQuery 1.7.2 was removed. See CHANGELOG / wiki for the why.

- `systems/js99er/lib/jquery-1.11.0.min.js` — jQuery 1.11.0, MIT — required by
  js99er upstream. A second, separate copy from the ElkJS one above; the two
  bundles are independent and neither shares the other's build.
- `systems/apple2/dist/39795c0b4513de014cf8.woff`,
  `b7bcc075b395c14ce8c2.woff2` — **Bootstrap Icons** (MIT), pulled in by the
  apple2js webpack build. The filenames are content hashes, so the font is only
  identifiable from its internal name table — recorded here so it is not lost
  the next time the bundle is refreshed.
- `systems/_shared-ejs/ejs/data/emulator.min.js` — bundles **Font Awesome Free
  6.5.1** (Fonticons, Inc.) for its UI icons: icons CC BY 4.0, fonts SIL OFL
  1.1, code MIT. The upstream notice is retained in the minified file.

Other emulator bundles vendor their upstream dependencies; where a bundle's
runtime is locally modified (e.g. ElkJS above, the atari800 / CPC / o2em WASM
rebuilds) the change is recorded here or in the CHANGELOG.

**On upstream licence files.** Every GPL binary we ship now has the licence text
beside it, which is what the GPL asks for:

| File | Covers |
|---|---|
| `systems/_shared-ejs/COPYING` (GPL-3.0) | the EmulatorJS runtime, and with it all 14 bundles that share it — none of them carries its own core binary |
| `systems/_shared-ejs/ejs/data/cores/COPYING` (GPL-2.0) | the libretro cores sitting in that directory |
| `systems/jsspeccy/COPYING`, `systems/xroar/COPYING` (GPL-3.0) | those engines |
| `systems/jtyone/COPYING`, `systems/js99er/COPYING` (GPL-2.0) | those engines |
| `atari400/`, `atari800/` (GPL-2.0), `bbcmicro/`, `bbcmaster/` (GPL-3.0), `odyssey2/` | shipped with the builds we compiled ourselves |
| `m100/src/LICENSE` | VirtualT, BSD |
| `COPYING` at the repo root (GPL-3.0) | not a third-party file — this is **our own** emulator-facing glue, which is GPL-3.0-or-later rather than CC BY-NC. See LICENSE.TXT |

`apple1/` carries apple1js's MIT notice as `systems/apple1/LICENSE`, taken from
the fork, and every pet2001 source file in `systems/pet/pet2001/` carries Thomas
Skibo's BSD notice in its header. The other permissively-licensed bundles —
`apple2/`, `msx1/`, `msx2/`, `cpc/` (MIT), `trs80/` (BSD-2-Clause) — do **not**
carry their notice files. Those licences do ask for the copyright notice to travel with the code,
and the notice includes a per-project copyright line that cannot be
reconstructed from here, so it has to come from upstream rather than be written
locally. Until it does, the table above and its upstream links are the record.
`electron/` is a separate case: the ElkJS source carries a copyright line
(© Darren Coles 2013) but no licence grant at all, so there is nothing to
reproduce.

Do not read the absence of a licence file in a bundle as an unlicensed
component — check the table first.

---

## How to add a new attribution entry

When adding code or assets to the repo:

1. Identify the upstream source and licence. If the licence is unclear,
   ask before bundling.
2. Place the upstream `LICENSE` / `COPYING` file in the bundle directory
   alongside the binary or source it covers.
3. Add a row to the relevant table above.
4. Add a parallel entry in `CHANGELOG.md` under `## [Unreleased]`.
5. If the licence is one of the BY-SA family, note in the table that
   modifications inherit share-alike — this affects what we can do with
   derived work.
