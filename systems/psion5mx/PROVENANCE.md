# How this emulator got here

A statement of provenance for the Psion Series 5mx emulator in this bundle. It
says where the code came from, what was changed to run it in a browser, and
which of those claims can be checked by someone who does not take our word for
it.

Written 04/12/2026. It is a statement of fact about how the work was done, not
legal advice.

## What this is

The emulator is **WindEmu**, by **Ash Wolf (Treeki)** —
[`Treeki/WindEmu`](https://github.com/Treeki/WindEmu). It is not our emulator.
It is embedded here essentially verbatim, built to WebAssembly with Emscripten.

WindEmu's own copyright statement reads:

> The Psion-specific code is copyright (c) 2019 Ash Wolf.
>
> The ARM disassembly code is a modified version of the one used in
> [mGBA](https://github.com/mgba-emu/mgba) by endrift.
>
> WindEmu is available under the Mozilla Public License 2.0.

That license text is kept verbatim beside this file in [COPYING](COPYING), and
the credit is carried in the repo's [ATTRIBUTION.md](../../ATTRIBUTION.md). The
MPL is a file-level licence: the WindEmu source files keep their licence and
their notices, and this page is marked MPL-2.0 for the same reason.

## What we changed

Nothing in the emulation. The ARM core, the Windermere ASIC model, the LCD,
keyboard and touch handling are WindEmu's, unaltered. Two changes were needed
only to build the 2019 source with a 2026 toolchain and to load the ROM at
runtime instead of baking it in:

1. **`WindCore/arm710.h`** — added `#include <functional>`. The code uses
   `std::function`; newer libc++ no longer pulls it in transitively, so the
   build failed without the explicit include. No behaviour change.

2. **`WindWasm/` build** — compiled with `-sINVOKE_RUN=0`,
   `-sFORCE_FILESYSTEM=1` and `EXPORTED_RUNTIME_METHODS=FS,callMain` so the
   page can hand the runtime a user-supplied ROM (written to the virtual-FS
   path `rom/5mx.bin` that `WindWasm/main.cpp` opens) and then start it. The
   upstream frontend baked the ROM in with `--preload-file`; we do not — the
   ROM is fetched at runtime instead.

Both are checkable, and published: the build inputs are on our fork
[`Retro-Jack/WindEmu`](https://github.com/Retro-Jack/WindEmu) as a single
commit on top of upstream `Treeki/WindEmu`, so diffing the fork against
upstream shows exactly these two changes and nothing else.

## The ROM

No Psion ROM is committed to this repository. The emulator reads
`roms/5mx.rom` where the bundle provides one, and otherwise loads a dump you
supply, held in the browser and never uploaded (see `roms/firmware.txt`).
A genuine Series 5mx ROM dump is 10,485,760 bytes.
