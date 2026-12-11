// Loading a game by URL: play.html?game=<key>.
//
// A game runs in its own NVRAM namespace (storage keys prefixed g:<key>:), so it
// never reads or writes the user's own Portfolio - the unprefixed default machine.
// The first visit seeds that namespace once, from the shared bare base image and
// the game's own assets; from then on the game keeps its own battery RAM like any
// Portfolio, so progress and saves persist exactly as the hardware would.
//
// The bundle ships one bare base NVRAM and, per game, a small manifest plus
// whatever that game needs. Nothing is baked into the base: CONFIG.SYS and
// AUTOEXEC.BAT are added here, per game, only when the manifest asks for them -
// a game that wants neither gets a plain C:\> and runs itself from a card.

import * as storage from './storage.js';
import { addFile } from './fat12.js';
import { ramDiskImage } from './permdata.js';

// Game keys are short slugs. Anchoring the pattern also stops a key from reaching
// outside the games directory when it is pasted into a fetch path below.
const KEY_RE = /^[a-z0-9_]{1,16}$/;

/** The sanitised ?game= key, or null when there is none (or it is malformed). */
export function gameKey() {
  const k = new URLSearchParams(location.search).get('game');
  return k && KEY_RE.test(k) ? k : null;
}

async function fetchBytes(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error(`${url} → ${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
}

async function fetchJSON(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error(`${url} → ${r.status}`);
  return r.json();
}

// DOS text files are CRLF-terminated, one command per line.
const lines = (arr) => new TextEncoder().encode(arr.join('\r\n') + '\r\n');

/**
 * Builds a game's starting NVRAM from the bare base: drops the game's CONFIG.SYS
 * and AUTOEXEC.BAT (only when asked) and any files that live on drive C: into the
 * base's RAM disk. The card, if any, is a separate image and is left to the caller.
 */
async function buildNvram(key, manifest) {
  const nvram = new Uint8Array(await fetchBytes('games/_base/base-nvram.bin'));
  const disk = ramDiskImage(nvram);     // the FAT12 RAM disk, a view into nvram
  if (!disk) throw new Error('base NVRAM has no C: RAM disk');

  const when = new Date();
  if (manifest.config) addFile(disk, 'CONFIG.SYS', lines(manifest.config), when);
  if (manifest.autoexec) addFile(disk, 'AUTOEXEC.BAT', lines(manifest.autoexec), when);
  for (const name of manifest.cfiles || []) {
    addFile(disk, name, await fetchBytes(`games/${key}/${name}`), when);
  }
  return nvram;
}

/**
 * Prepares the game's NVRAM namespace. The first visit seeds it from the base and
 * the game's assets; a return visit keeps the player's saved NVRAM untouched, so a
 * game is only ever built once. Call AFTER storage.useGameNamespace(key).
 *
 * @returns {Promise<{title: string}>} the game's display title
 */
export async function seedGame(key) {
  const manifest = await fetchJSON(`games/${key}/game.json`);

  // A "factory" machine is new in the box: nothing is seeded onto it and it keeps
  // nothing between visits, so every launch is a true cold start. With no saved
  // NVRAM the worker boots on uninitialised RAM, and the BIOS runs the Portfolio's
  // own power-on sequence - the DIP copyright screen, the keyboard-layout choice,
  // then date and time - and formats a blank drive C:. Clearing any card too keeps
  // it pristine. (Seeding the shared base instead would be a warm boot: it already
  // holds a formatted C: with the system files, so the BIOS skips straight past the
  // copyright screen to the date prompt - which is not what new-in-box looks like.)
  if (manifest.factory) {
    await storage.remove('nvram').catch(() => {});
    await storage.remove('cardA').catch(() => {});
    return { title: manifest.title || key };
  }

  // Already seeded once? Keep what the player has - that is their saved game.
  if (!(await storage.get('nvram').catch(() => null))) {
    await storage.put('nvram', await buildNvram(key, manifest));
    if (manifest.card) {
      await storage.put('cardA', await fetchBytes(`games/${key}/${manifest.card}`));
    }
  }
  return { title: manifest.title || key };
}
