# Contributing

GenX-DOS is a one-person preservation hobby project, but bug reports, doc
fixes, and small improvements are very welcome.

## Reporting problems

- **Something's broken** (a game won't boot, keys are wrong, display glitches):
  open an issue with the bug-report template. The system, game, browser, and
  the exact URL from the address bar are the four things that make it
  reproducible.
- **Security concerns:** see [SECURITY.md](SECURITY.md) — please report
  privately.
- **Rights holders:** if you want anything of yours removed, use the
  contact form at <https://genx-dos.fun/contact.html> — no account needed — or open an issue if you would rather
  it were public. The whole procedure is in [REMOVAL.md](REMOVAL.md). Removal
  requests are honoured.

## Running it locally

```sh
./GenX-DOS.sh          # or: python3 -m http.server 8765
```

Open <http://127.0.0.1:8765/prompt/>. There is no build step — edit, refresh,
done. A clone carries the emulators but not the games, or the firmware some
machines need to start: **[roms/firmware.txt](roms/firmware.txt)** lists the
firmware and where it goes. The games are not listed; the menus will be there
but game entries won't load until you supply the files. One gotcha: browsers cache `prompt/javascript/fs.js` aggressively, so
hard-refresh (Ctrl+Shift+R) after editing the virtual filesystem.

## Ground rules for pull requests

Keep PRs small and focused. A few project conventions:

1. **Every change gets a CHANGELOG bullet** under `## [Unreleased]` in
   [CHANGELOG.md](CHANGELOG.md).
2. **Never modify vendored emulator runtime** (the upstream JS/WASM inside
   `systems/<name>/`). Hand-written GenX-DOS code lives in
   `prompt/javascript/`, `systems/_shared/`, `systems/_shared-ejs/genx-*.js`,
   and each bundle's `play.html` — that's the code that's open to change.
3. **Third-party additions need an [ATTRIBUTION.md](ATTRIBUTION.md) entry**
   (source, author, licence) — see the "How to add a new attribution entry"
   section there.
4. **Don't submit game ROMs, BIOSes, or disk images** in PRs.
5. Authored JS/JSON is Prettier-formatted; vendored code is left byte-faithful.
6. Error rendering in wrappers uses `textContent` (never `innerHTML`
   concatenation) — CodeQL scans every push.

## Proposing a new system

The scope rule is **machines that changed history** — landmark computers and
consoles from the era that made computing personal; significance decides, not
the calendar. Two practical gates still apply: it needs a browser-runnable
emulator (no native-only cores), and that engine must **load quickly** — a
bundle that stalls the page is out however important the machine. Check the
[Roadmap](https://genx-dos.fun/docs/wiki/Roadmap.html) first: it lists
what's shipped, what's plausible, and what's been ruled out (and why). The
integration recipe is on the
[Emulators](https://genx-dos.fun/docs/wiki/Emulators.html) wiki page.

## Licensing

By contributing you agree your contribution is licensed under the terms that
already apply to the file you are changing. The original GenX-DOS work is
**CC BY-NC 4.0**, except the emulator-facing glue — `systems/_shared/genx-*.js`,
`systems/_shared-ejs/genx-*.js` and `systems/*/play.html` — which is
**GPL-3.0-or-later**; each of those files carries an SPDX header saying so, and
a new one needs the same header. The LGR terminal base and all bundled
third-party components keep their upstream licences — see
[LICENSE.TXT](LICENSE.TXT) and [ATTRIBUTION.md](ATTRIBUTION.md).
