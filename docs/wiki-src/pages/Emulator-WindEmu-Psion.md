# WindEmu — Psion Series 5mx

The Psion Series 5mx is the one machine here that boots to a graphical desktop with a stylus rather than to a game or a BASIC prompt — a 1999 ARM palmtop that made a real computer pocketable. It runs on **WindEmu**, Ash Wolf's (Treeki's) Psion Series 5mx emulator, **MPL-2.0**, compiled from C++ to WebAssembly. Its ARM core is a disassembly modified from **mGBA** (endrift). See [[Roadmap]] for how a 1999 palmtop fits a collection of the machines that changed history — the old "8-bit feel" rule treated it as a deliberate exception; this one simply counts it in.

## An acknowledgement, not a fork

WindEmu is small and self-contained, so the bundle keeps almost all of it intact. Only two things changed from upstream `Treeki/WindEmu`, both recorded in `systems/psion5mx/PROVENANCE.md`:

- `arm710.h` gains `#include <functional>` (it uses `std::function` without the header, which some toolchains tolerate and Emscripten's clang does not);
- the build is driven by our own Emscripten command line rather than the upstream native frontend.

Everything else — the ARM710 core, the EPOC R5 machine model, the LCD and digitiser — is upstream, so a diff against the noted commit is honest about how little we touched.

## The build

```
em++ -O3 -flto -std=c++17 -sUSE_SDL=1 \
     -sINITIAL_MEMORY=78643200 -sALLOW_MEMORY_GROWTH=0 \
     -sINVOKE_RUN=0 -sFORCE_FILESYSTEM=1 \
     -sEXPORTED_RUNTIME_METHODS=FS,callMain -sMODULARIZE=0 \
     obj/*.o main.cpp -o psion5mx.js
```

`INVOKE_RUN=0` is the key: the runtime initialises but does **not** call `main()`. The page hands the ROM in first, then calls `main()` itself via the exported `callMain`. `FORCE_FILESYSTEM` + the exported `FS` let the page write the ROM to the virtual path `main.cpp` opens. Memory is fixed (`ALLOW_MEMORY_GROWTH=0`) at ~75 MB — enough for the machine without the cost of a growable heap.

## The ROM is a file, fetched at runtime

`main.cpp` opens the ROM from the MEMFS path `rom/5mx.bin` (a genuine Series 5mx dump is **10,485,760 bytes**). Rather than bake it into the build with `--preload-file`, the page fetches it at boot:

1. `onRuntimeInitialized` fires → the runtime is ready but idle;
2. the page `fetch`es `roms/5mx.rom`; where the bundle provides one (as the live site does, like every other grey ROM here) it is written to `/rom/5mx.bin` and `callMain([])` starts the machine;
3. where it is absent — a repo clone with no ROM — the fetch 404s and a drop/pick gate appears, so a player with their own dump can still boot. The dump is read in the browser and never uploaded.

The repository keeps no ROM; the firmware is listed in [roms/firmware.txt](roms/firmware.txt).

## The screen is a touch screen

WindEmu draws the 5mx's **640×240 LCD** inset in a **695×280 digitiser** surface, padding the margins black. The LCD already carries everything the user sees — the left icon rail and the System / Word / Sheet / … / Extras application bar along the bottom — so only the LCD content need fill the glass. The `#canvas` rule maps that content rectangle onto the bezel's screen hole and lets the black digitiser padding fall **behind** the frame, so no black border shows.

Touch still lines up: WindEmu reads taps in digitiser space, and the canvas client rect it measures against is positioned so the visible LCD sits exactly over the hole. **The mouse is the stylus** — click to tap, drag to drag. There is no keyboard-less fallback for the menu because the machine is a touch device by design.

## What it cannot do

- **No sound.** WindEmu does not emulate the 5mx's audio, so the machine is silent. Nothing is lost for the built-in applications.
- **No save.** The machine starts fresh each time, as a real 5mx does with its batteries out — anything you create is gone on reload. There are no save-state buttons.

## Bundle layout

```
systems/psion5mx/
├── play.html              ← boot glue + bezel + canvas crop
├── controls.html          ← stylus / keyboard notes
├── psion5mx.js
├── psion5mx.wasm
├── COPYING                ← WindEmu's MPL-2.0
├── PROVENANCE.md          ← the two build changes, checkably
└── roms/                  ← the ROM lives here on the site, never in the repo
```

The machine is registered as entry **3** under **Portable computers** (`c:\SYSTEMS\PORTABLE`), as a loose `psion5mx.exe` launcher rather than a sub-directory, because it is gameless: selecting it boots straight into the desktop, and closing the tab returns to the portable menu. The bezel is a photograph of a real 5mx on a walnut surround.

## Related

- [[Emulators]] — index of all engines
- [[Emulator-VirtualT-Model-100]] — the other portable, and the other machine that boots to its own shell
- [[Emulator-newbrain-NewBrain]] — the third portable
- [[Roadmap]] — how a 1999 palmtop fits "machines that changed history"
