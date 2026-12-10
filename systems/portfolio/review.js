// Review page: remembers which games are marked "keep" in localStorage, so the
// marks survive reloads and new tabs - and can be read back later to decide what
// ships. The most-recently-ticked row jumps to the very top; unticking drops a
// row back into its original position among the rest. On load, already-kept rows
// sit at the top in original order (reload loses the per-click recency, which is
// only tracked in memory). Nothing here leaves the browser.
(function () {
  'use strict';
  const KEY = 'pofo-keep';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };

  const state = load();
  const boxes = Array.from(document.querySelectorAll('input.keep'));
  const count = document.getElementById('keepcount');
  const total = document.getElementById('keeptotal');
  if (total) total.textContent = String(boxes.length);

  const tbody = boxes.length ? boxes[0].closest('tbody') : document.querySelector('tbody');
  // Original row order, captured once before any reordering.
  const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
  const origIndex = new Map(rows.map((r, i) => [r, i]));
  const seqOf = new Map();   // kept row -> tick sequence (higher = more recent)
  let seq = 0;

  function reorder() {
    if (!tbody) return;
    const kept = [], rest = [];
    for (const r of rows) (r.classList.contains('kept') ? kept : rest).push(r);
    kept.sort((a, b) => seqOf.get(b) - seqOf.get(a));          // newest tick first
    rest.sort((a, b) => origIndex.get(a) - origIndex.get(b));  // back to original slot
    const frag = document.createDocumentFragment();
    for (const r of kept) frag.appendChild(r);
    for (const r of rest) frag.appendChild(r);
    tbody.appendChild(frag);
  }

  function refresh() {
    let n = 0;
    for (const b of boxes) if (b.checked) n++;
    if (count) count.textContent = String(n);
  }

  for (const b of boxes) {
    const k = b.dataset.key;
    const row = b.closest('tr');
    b.checked = !!state[k];
    if (row) {
      row.classList.toggle('kept', b.checked);
      // Pre-ticked rows keep original order at the top: negative seq by original
      // index, so a lower index sorts higher, and any fresh tick (positive seq)
      // beats them all.
      if (b.checked) seqOf.set(row, -origIndex.get(row));
    }
    b.addEventListener('change', () => {
      if (b.checked) state[k] = true; else delete state[k];
      save(state);
      if (row) {
        row.classList.toggle('kept', b.checked);
        if (b.checked) seqOf.set(row, ++seq); else seqOf.delete(row);
      }
      refresh();
      reorder();
    });
  }
  refresh();
  reorder();
})();
