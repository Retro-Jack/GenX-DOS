# newbrain-js — Grundy NewBrain

The Grundy NewBrain is a 1982 British home computer, designed by Newbury Laboratories and sold by Grundy Business Systems — remembered mostly for having **nearly become the BBC Micro**. It has two displays at once: a 40/80-column picture on a television, and a 16-character **vacuum-fluorescent (VF) panel** built into the case.

Unlike every other machine here, its engine is **our own**: `newbrain-js` — the first browser-based NewBrain emulator, written from scratch, GPL. As far as we can establish, no browser NewBrain emulator existed before it; the Internet Archive holds twenty-one NewBrain items and not one was emulatable. The engine has its own home and its own full story:

- **Repository / live site:** <https://retro-jack.github.io/newbrain-js/>

This page covers only how it is **integrated into GenX-DOS**; for the emulation itself — the Z80 + COP420 pairing, the VF panel, the dual display, the tape format — read the newbrain-js project's own documentation.

## In the collection

The NewBrain sits under **Portable computers** (`c:\SYSTEMS\PORTABLE\NEWBRAIN`), beside the Tandy Model 100 and the Psion. Its menu lists **six tape games** — Alpine, BreakOut, Landar, MasterMind, Snake, Tycoon — plus the machine's own **NewBrain BASIC prompt** at entry 11. Tapes load in real time, as on the hardware; the clock timings are never sped up or bypassed.

The VF panel is drawn in **Segment16C** (Daniel Wikholm's sixteen-segment face; see [[Legal]] for its licence), and the bezel pairs a Wikimedia photograph of a machine at the Musée Bolo with a QWERTY keyboard from the Home Computer Museum — the panel and the body are source-cleared where they can be, and noted in [ATTRIBUTION.md](ATTRIBUTION.md) where they cannot.

## Shipped to the site, held back from the zip

The NewBrain is the one bundle that `build-portable.sh` **holds back by default**: a plain build strips it from the prompt filesystem, and `deploy.sh` sets `GENX_SHIP_NEWBRAIN=1` to put it back for the live site (and for the working `_Portable` copy when built the same way). So it is live on genx-dos.fun and in the mirrored portable copy, while a default local build leaves it out. See `tools/hold-back-newbrain.py`.

As with every grey ROM here, the NewBrain's firmware is **not in the repository** — the bundle reads it where the site provides one; see [ROMS.txt](ROMS.txt).

## Related

- [[Emulators]] — index of all engines
- [[Emulator-VirtualT-Model-100]] — the other portable that boots to its own shell
- [[Emulator-WindEmu-Psion]] — the third portable
