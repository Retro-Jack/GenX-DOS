#!/usr/bin/env bash
# Rebuild the in-repo HTML wiki (docs/wiki/) from docs/wiki-src/pages/.
#
# There used to be two wikis: this self-hosted one (travels with the site,
# works offline) and a GitHub wiki people read while browsing the repo. The
# GitHub wiki was retired on 05/12/2026 — the self-hosted wiki at
# genx-dos.fun/docs/wiki/ is the only one now, and everything that linked to
# the GitHub wiki links there instead. So this no longer pushes anywhere; it
# just rebuilds the tracked HTML.
#
# build.py also imports the root CHANGELOG/README/ATTRIBUTION as pages, so
# editing any of those leaves docs/wiki/*.html stale with nothing to show for
# it. Rebuilding here is deterministic and the output is tracked, so it either
# changes nothing or surfaces a staleness you wanted to know about.
set -euo pipefail
cd "$(dirname "$(realpath "$0")")"

# The SYSTEM python, not whatever is first on PATH. Miniforge shadows it here,
# and its markdown 3.10.2 silently drops most of CHANGELOG.md -- which is how
# the live wiki once served 8 of 29 releases. build.py now refuses rather than
# emit that, so this picks an interpreter it will accept, falling back to PATH.
WIKI_PY=/usr/bin/python3
[[ -x $WIKI_PY ]] || WIKI_PY=$(command -v python3)

echo "Rebuilding the in-repo wiki..."
"$WIKI_PY" docs/wiki-src/build.py | sed 's/^/  /'
if ! git diff --quiet -- docs/wiki; then
    echo "note: docs/wiki/ changed — commit it with the source edit"
fi
