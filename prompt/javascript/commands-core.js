// ============================================================
// FILESYSTEM COMMANDS — dir
// Lists contents of the current directory.
// Supports /w (wide), /o (ordered/sorted), /p (paged a screenful at a time).
// ============================================================
function dir(sw) {
  if (typeof sw !== 'undefined') sw = sw.toLowerCase();
  else sw = '';

  var strPrompt = '';
  strPrompt += fs[path[0]].name + ':\\';
  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) {
    strPrompt += fsc.directories[path[i]].name + '\\';
    fsc = fsc.directories[path[i]];
  }

  var listD = [],
    listF = [];
  for (var i = 0; i < fsc.directories.length; i++)
    listD[listD.length] = fsc.directories[i].name;
  for (var i = 0; i < fsc.files.length; i++)
    listF[listF.length] = fsc.files[i].name;

  var swW = sw.indexOf('/w') != -1,
    swO = sw.indexOf('/o') != -1;

  if (swO) {
    listD.sort();
    listF.sort();
  }

  // Add . and .. navigation entries when not in root
  if (path.length > 1) {
    var navDirs = ['.', '..'];
    navDirs[0].refID = -1;
    navDirs[1].refID = -1;
    listD = navDirs.concat(listD);
  }

  var header = 'Directory of ' + strPrompt.toUpperCase() + '.';
  var totalSize = 0;

  var iMax = listD.length;
  if (listF.length > iMax) iMax = listF.length;

  for (var i = 0; i < iMax; i++) {
    var fdat = '';
    for (var f = 0; f < fsc.files.length; f++) {
      if (
        pad(fsc.files[f].name, 16, true) == listF[i] &&
        typeof fsc.files[f].data !== 'undefined'
      ) {
        fdat = fsc.files[f].data;
        break;
      }
    }
    if (swW) {
      if (i < listD.length) listD[i] = pad('[' + listD[i] + ']', 16, true);
      if (i < listF.length) {
        var iSize = fdat.length || 1337 / listF.length;
        totalSize += iSize;
        listF[i] = pad(listF[i], 16, true);
      }
    } else {
      if (i < listD.length)
        listD[i] =
          '31/01/1993  01:02 AM    ' +
          pad('<DIR>', 16, true) +
          pad(listD[i], 16, true);
      if (i < listF.length) {
        var iSize = fdat.length || 1337 / listF.length;
        totalSize += iSize;
        listF[i] =
          '31/01/1993  01:02 AM    ' +
          pad(Math.floor(iSize) + ' ', 16, false) +
          pad(listF[i], 16, true);
      }
    }
  }

  // Assemble the output as individual screen lines, so DIR /P can page it a
  // screenful at a time (the pager counts lines). In wide view the padded
  // entries are concatenated and sliced into 80-column rows, as echo would wrap
  // them; otherwise each directory and file is its own line.
  var swP = sw.indexOf('/p') != -1;
  var out = [header];
  if (swW) {
    var wide = listD.join('') + listF.join('');
    for (var w = 0; w < wide.length; w += 80)
      out[out.length] = wide.substr(w, 80);
  } else {
    for (var w = 0; w < listD.length; w++) out[out.length] = listD[w];
    for (var w = 0; w < listF.length; w++) out[out.length] = listF[w];
  }
  out[out.length] =
    pad(pad(fsc.files.length + '', 5, false) + ' File(s)', 16, true) +
    pad(Math.ceil(totalSize) + ' ', 16, false) +
    'Bytes.';
  out[out.length] =
    pad(pad(fsc.directories.length + 2 + '', 5, false) + ' Dir(s)', 16, true) +
    pad('111,744 ', 16, false) +
    'Bytes free.';
  out[out.length] = '';

  if (swP) {
    pageOut(out);
    return false; // the pager prints the returning prompt itself
  }
  echo(out.join('\n'));
}

// ============================================================
// FILESYSTEM COMMANDS — tree
// Draws the current directory's structure as a branching tree, the way DOS's
// TREE did. Switches, combinable:
//   /f  also list the files in each folder
//   /a  use plain ASCII line characters (+ - | \) instead of the box set
//   /p  pause after each screenful (the screen is a fixed 80x25 with no
//       scrollback, so a long tree would otherwise scroll away unread)
// ============================================================
function tree(sw) {
  sw = typeof sw !== 'undefined' ? sw.toLowerCase() : '';
  var swF = sw.indexOf('/f') != -1;
  var swA = sw.indexOf('/a') != -1;
  var swP = sw.indexOf('/p') != -1;

  // Line-drawing pieces. The box set is the CP437 glyphs the menus and the
  // help screen already use (a char at code 0x00NN renders as the VGA font's
  // glyph NN): 0xC3 |-, 0xC4 -, 0xC0 L, 0xB3 |.
  var tee = swA ? '+---' : 'ÃÄÄÄ';
  var ell = swA ? '\\---' : 'ÀÄÄÄ';
  var vert = swA ? '|   ' : '³   ';
  var gap = '    ';

  // Resolve the current directory node and build its DOS path for the header.
  var drive = fs[path[0]].name.toUpperCase();
  var strPath = drive + ':\\';
  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) {
    strPath += fsc.directories[path[i]].name + '\\';
    fsc = fsc.directories[path[i]];
  }

  var lines = [
    'Directory PATH listing',
    'Volume Serial Number is 1337-D05',
    path.length === 1 ? drive + ':.' : strPath.toUpperCase().replace(/\\$/, ''),
  ];

  // Walk the subtree, one screen line per entry. With /f the files of a folder
  // are listed first (drawn with the running prefix), then each subdirectory
  // gets a branch and its own children are indented beneath it.
  function walk(node, prefix) {
    var dirs = node.directories || [];
    var files = swF ? node.files || [] : [];
    var fpref = prefix + (dirs.length ? vert : gap);
    for (var f = 0; f < files.length; f++)
      lines[lines.length] = fpref + files[f].name;
    for (var d = 0; d < dirs.length; d++) {
      var last = d === dirs.length - 1;
      lines[lines.length] = prefix + (last ? ell : tee) + dirs[d].name;
      walk(dirs[d], prefix + (last ? gap : vert));
    }
  }
  walk(fsc, '');

  if (swP) {
    pageOut(lines);
    return false; // the pager prints the returning prompt itself
  }
  echo(lines.join('\n'));
}

// ============================================================
// OUTPUT PAGER — pageOut / pageMore
// Prints an array of lines a screenful at a time, pausing on "-- More --"
// until a key is pressed (the keypress handler calls pageMore via pauseState).
// Output scrolls, the way DOS's MORE and DIR /P did — each key reveals the next
// screenful below, rather than wiping to a fresh page.
// ============================================================
function pageOut(lines) {
  pauseState = { lines: lines, idx: 0, rows: 23 };
  pageMore();
}

function pageMore() {
  var st = pauseState;
  var end = Math.min(st.idx + st.rows, st.lines.length);
  for (var i = st.idx; i < end; i++) echo(st.lines[i]);
  st.idx = end;
  if (st.idx >= st.lines.length) {
    pauseState = null;
    echo('');
    prompt();
  } else {
    echo('-- More --');
  }
}

// ============================================================
// FILE EDITING — shared helpers for COPY CON and EDLIN
// Both capture typed lines instead of commands: while lineMode is set (see
// globals.js) the keypress handler routes each Enter to lineMode.onLine and
// Ctrl+Z (or F6) to lineMode.onCtrlZ, rather than to handleCmd.
// ============================================================
// Write text to the screen as protected output, with no trailing newline (a
// '\n' in the string becomes a real new line). prompt/output helpers above
// always add a closing newline; these do not, so a cursor can sit on the line.
function termWrite(str) {
  promptMode = true;
  for (var i = 0; i < str.length; i++) {
    var code = str.charCodeAt(i);
    document.onkeypress({
      keyCode: code === 10 ? 13 : code,
      stopPropagation: function () {},
      preventDefault: function () {},
    });
  }
  promptMode = false;
}
function termNL() {
  termWrite('\n');
}
// The directory node the prompt is currently in.
function curDirNode() {
  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) fsc = fsc.directories[path[i]];
  return fsc;
}
function fileInDir(node, name) {
  name = name.toLowerCase();
  for (var i = 0; i < node.files.length; i++)
    if (node.files[i].name.toLowerCase() === name) return node.files[i];
  return null;
}
// Create or overwrite a text file in a directory node. The file lives in the
// in-memory drive for the session (there is no persistence), so DIR, TYPE and
// FIND see it until the page is reloaded.
function writeFile(node, name, data) {
  var f = fileInDir(node, name);
  if (f) {
    f.data = data;
    delete f.link;
  } else {
    node.files[node.files.length] = { name: name, data: data };
  }
}

// ============================================================
// COPY CON <file> — type a new file at the console. Lines accumulate until
// Ctrl+Z (or F6), then the file is written to the current directory, the way
// DOS's COPY CON did.
// ============================================================
var copyCon = null;
function copyConStart(fname) {
  copyCon = { name: fname, buf: [] };
  lineMode = {
    onLine: function (s) {
      copyCon.buf[copyCon.buf.length] = s;
      termNL();
    },
    onCtrlZ: function () {
      termWrite('^Z');
      termNL();
      var data = copyCon.buf.join('\n');
      if (copyCon.buf.length) data += '\n';
      writeFile(curDirNode(), copyCon.name, data);
      echo('        1 file(s) copied.');
      echo('');
      copyCon = null;
      lineMode = null;
      prompt();
    },
  };
  termNL(); // drop to the first input line
}

// ============================================================
// EDLIN <file> — the DOS line editor. Opens (or starts) a file and takes the
// classic asterisk-prompt commands:
//   L / nL / m,nL   list lines (the current line is marked with *)
//   I / nI          insert before line n (default: append); Ctrl+Z ends
//   nD / m,nD       delete a line or a range
//   n               edit line n (an empty entry keeps it)
//   E               save and leave;  Q  quit (Abort edit? Y/N)
// Edits are held in memory for the session and written back on E.
// ============================================================
var edlin = null;
function edlinNum(n) {
  return pad(n + '', 7, false);
}
function edlinStar() {
  edlin.sub = 'cmd';
  termWrite('*');
}
function edlinStart(fname) {
  if (!fname) {
    echo('File name must be specified');
    echo('');
    prompt();
    return;
  }
  var node = curDirNode();
  var f = fileInDir(node, fname);
  var isNew = !f || typeof f.data === 'undefined';
  var lines = [];
  if (!isNew) {
    lines = f.data.split('\n');
    if (lines.length && lines[lines.length - 1] === '') lines.pop();
  }
  edlin = { name: fname, node: node, lines: lines, sub: 'cmd', cur: 1 };
  echo(isNew ? 'New file' : 'End of input file');
  lineMode = { onLine: edlinLine, onCtrlZ: edlinCtrlZ };
  edlinStar();
}
function edlinLine(s) {
  if (edlin.sub === 'insert') {
    edlin.lines.splice(edlin.at, 0, s);
    edlin.at++;
    edlin.cur = edlin.at;
    termNL();
    termWrite(edlinNum(edlin.at + 1) + ':*');
    return;
  }
  if (edlin.sub === 'editline') {
    termNL();
    if (s !== '') edlin.lines[edlin.idx] = s;
    edlinStar();
    return;
  }
  if (edlin.sub === 'quit') {
    termNL();
    if (s.toLowerCase().charAt(0) === 'y') {
      edlin = null;
      lineMode = null;
      prompt();
    } else edlinStar();
    return;
  }
  termNL();
  edlinCmd(s);
}
function edlinCtrlZ() {
  if (edlin && edlin.sub === 'insert') {
    termWrite('^Z');
    termNL();
    edlinStar();
  }
}
function edlinCmd(s) {
  s = s.trim();
  var m = s.match(/^(\d*)(?:,(\d*))?\s*([a-zA-Z]?)/);
  var n1 = m[1] ? parseInt(m[1], 10) : null;
  var n2 = m[2] ? parseInt(m[2], 10) : null;
  var c = (m[3] || '').toUpperCase();
  if (c === 'L') {
    edlinList(n1, n2);
    edlinStar();
    return;
  }
  if (c === 'I') {
    edlinInsert(n1);
    return;
  }
  if (c === 'D') {
    edlinDelete(n1, n2);
    edlinStar();
    return;
  }
  if (c === 'E') {
    var data = edlin.lines.join('\n');
    if (edlin.lines.length) data += '\n';
    writeFile(edlin.node, edlin.name, data);
    edlin = null;
    lineMode = null;
    prompt();
    return;
  }
  if (c === 'Q') {
    edlin.sub = 'quit';
    termWrite('Abort edit (Y/N)? ');
    return;
  }
  if (c === '' && n1 !== null) {
    edlinEditLine(n1);
    return;
  }
  if (s === '') {
    edlinStar();
    return;
  }
  echo('Entry error');
  edlinStar();
}
function edlinInsert(n1) {
  var at = n1 !== null ? n1 - 1 : edlin.lines.length;
  if (at < 0) at = 0;
  if (at > edlin.lines.length) at = edlin.lines.length;
  edlin.sub = 'insert';
  edlin.at = at;
  termWrite(edlinNum(at + 1) + ':*');
}
function edlinDelete(n1, n2) {
  if (n1 === null) {
    echo('Entry error');
    return;
  }
  var a = n1 - 1;
  var b = (n2 !== null ? n2 : n1) - 1;
  if (a < 0 || a >= edlin.lines.length || b < a) {
    echo('Entry error');
    return;
  }
  if (b >= edlin.lines.length) b = edlin.lines.length - 1;
  edlin.lines.splice(a, b - a + 1);
  edlin.cur = a + 1 <= edlin.lines.length ? a + 1 : edlin.lines.length;
}
function edlinEditLine(n) {
  if (n < 1 || n > edlin.lines.length) {
    echo('Entry error');
    edlinStar();
    return;
  }
  edlin.sub = 'editline';
  edlin.idx = n - 1;
  edlin.cur = n;
  termWrite(edlinNum(n) + ':*' + edlin.lines[n - 1]);
  termNL();
  termWrite(edlinNum(n) + ':*');
}
function edlinList(n1, n2) {
  var a = n1 !== null ? n1 : 1;
  var b = n2 !== null ? n2 : edlin.lines.length;
  if (a < 1) a = 1;
  if (b > edlin.lines.length) b = edlin.lines.length;
  for (var i = a; i <= b; i++)
    echo(
      edlinNum(i) + ':' + (i === edlin.cur ? '*' : ' ') + edlin.lines[i - 1],
    );
}

// ============================================================
// FILESYSTEM COMMANDS — attemptExec
// Tries to run a file by name, in the current directory and then on
// the PATH.
// Returns: 0=not found, 1=link opened, 2=batch executed, 3=a .COM ran.
// ============================================================
function attemptExec(file) {
  file = file.toLowerCase();
  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) fsc = fsc.directories[path[i]];

  // Current directory first, then each directory on the PATH — the order
  // DOS used, and the reason COMMAND.COM answers from anywhere on C:.
  var r = execIn(fsc, file);
  if (r) return r;
  for (var i = 0; i < GENX_PATH.length; i++) {
    var dirNode = dirFromSpec(GENX_PATH[i]);
    if (dirNode && dirNode !== fsc) {
      r = execIn(dirNode, file);
      if (r) return r;
    }
  }
  return 0;
}

// Runs `file` if it exists in one directory node. Returns 0 for no match,
// 1 for a launcher opened in a tab, 2 for a batch file (which prints its
// own prompt), 3 for a .COM.
function execIn(fsc, file) {
  for (var i = 0; i < fsc.files.length; i++) {
    var fname = fsc.files[i].name.toLowerCase();
    var fbase = fname.split('.')[0];
    if (fname == file || fbase == file) {
      if (typeof fsc.files[i].link !== 'undefined') {
        var win = window.open(fsc.files[i].link, '_blank');
        if (win) {
          var poll = setInterval(function () {
            if (win.closed) {
              clearInterval(poll);
              enterCmd('menu\n');
            }
          }, 500);
        }
        return 1;
      }
      if (
        typeof fsc.files[i].data !== 'undefined' &&
        fname.split('.')[1] == 'bat'
      ) {
        prompt();
        executeBatch(fsc.files[i].data);
        return 2;
      }
      if (fsc.files[i].com && COM_PROGRAMS[fsc.files[i].com]) {
        COM_PROGRAMS[fsc.files[i].com]();
        return 3;
      }
    }
  }
  return 0;
}

// Resolves a PATH entry such as "C:\" to its directory node, or null.
function dirFromSpec(spec) {
  var parts = spec.replace(/^[a-z]:/i, '').split('\\');
  var node = fs[0];
  for (var i = 0; i < parts.length; i++) {
    if (!parts[i]) continue;
    var found = null;
    for (var j = 0; j < node.directories.length; j++)
      if (node.directories[j].name.toLowerCase() === parts[i].toLowerCase())
        found = node.directories[j];
    if (!found) return null;
    node = found;
  }
  return node;
}

// ============================================================
// The .COM programs on C:
// Each file in the filesystem carries `com: '<key>'` naming the routine
// that runs when you type its name; the key is what makes a .COM a
// program rather than a file, and TYPE keys off the same field to print
// it as header-less noise.
//
// COMMAND.COM is the interpreter announcing itself with its name,
// version and copyright, as DOS's did. The terminal it runs on is not
// our work, so the credit goes where it belongs: the LGR base. The "C"
// of "(C)" is the font sheet's smiley, char code 1 — the sheet is
// indexed by char code, so the character is the sprite. The copyright
// line is indented under the version line, the way MS-DOS set its own
// banner out.
//
// VER.COM is the version line on its own. In real DOS, VER was internal
// to COMMAND.COM rather than a file of its own; here it is a file,
// because every other program on this drive is one.
// ============================================================
var COM_PROGRAMS = {
  banner: function () {
    echo('GenX-DOS Version ' + GENX_VERSION);
    echo('         (\u0001)Copyleft Mike @ LGR - Lazy Game Reviews');
    echo('');
  },
  ver: function () {
    echo('GenX-DOS Version ' + GENX_VERSION);
    echo('');
  },
};

// ============================================================
// FILESYSTEM COMMANDS — cd
// Changes the current directory. Supports absolute paths
// (starting with \), relative paths, . and .. navigation.
// ============================================================
function cd(dir) {
  if (dir.charAt(dir.length - 1) == '\\' && dir.length > 3)
    dir = dir.substr(0, dir.length - 1);

  dir = dir.toLowerCase();
  while (dir.charAt(0) == ' ' && dir.length > 0) dir = dir.substr(1);

  // cd \ — go to drive root
  if (dir.charAt(0) == '\\' && dir.length == 1) {
    path = [0];
    return true;
  }

  // Absolute path from root
  if (dir.charAt(0) == '\\') {
    var dir = dir.split('\\');
    var newPath = [0];
    var fsc = fs[newPath[0]];
    for (var d = 1; d < dir.length; d++) {
      var bFound = false;
      for (var i = 0; i < fsc.directories.length; i++) {
        if (fsc.directories[i].name.toLowerCase() == dir[d]) {
          newPath[d] = i;
          fsc = fsc.directories[newPath[d]];
          bFound = true;
          break;
        }
      }
      if (!bFound) return false;
    }
    path = newPath;
    return true;
  }

  // Relative path
  if (dir == '..' && path.length > 1) {
    path.pop();
    return true;
  }
  if (dir == '.') {
    return true;
  }
  if (dir.substr(0, 3) == '..\\' && path.length > 1) {
    dir = dir.substr(3);
    path.pop();
  }

  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) fsc = fsc.directories[path[i]];
  if (dir.substr(0, 2) == '.\\') dir = dir.substr(2);

  for (var i = 0; i < fsc.directories.length; i++) {
    if (fsc.directories[i].name.toLowerCase() == dir) {
      path[path.length] = i;
      return true;
    }
  }
  return false;
}

// ============================================================
// FILESYSTEM COMMANDS — type
// Prints the contents (data or link) of a file.
// ============================================================
function type(file) {
  file = file.toLowerCase();
  var fsc = fs[path[0]];
  for (var i = 1; i < path.length; i++) fsc = fsc.directories[path[i]];

  for (var i = 0; i < fsc.files.length; i++) {
    var fname = fsc.files[i].name.toLowerCase();
    if (fname == file || fname.split('.')[0] == file) {
      if (typeof fsc.files[i].data !== 'undefined') {
        echo(fsc.files[i].data);
        return true;
      }
      // A launcher is a program, so TYPE treats it as one: DOS printed the
      // raw bytes of an .EXE and honoured Ctrl-Z as end-of-file, which is why
      // you got a short burst of noise rather than pages of it. The bytes are
      // generated, never stored — 351 files of saved junk would bloat fs.js
      // for nothing — and are seeded from the filename, so each program's
      // garbage is stable and its own.
      if (
        typeof fsc.files[i].link !== 'undefined' &&
        (fname.split('.')[1] === 'exe' || fname.split('.')[1] === 'com')
      ) {
        typeExe(fname, fname.split('.')[1] === 'exe' ? 'MZ' : '');
        return true;
      }
      // A .COM is not an .EXE: it has no header at all. DOS loaded one at
      // offset 0x100 and jumped straight into it, so the first byte on
      // screen is already code.
      if (fsc.files[i].com) {
        typeExe(fname, '');
        return true;
      }
      if (typeof fsc.files[i].link !== 'undefined') {
        echo(fsc.files[i].link);
        return true;
      }
    }
  }
  echo('The syntax of the command is incorrect.');
  return false;
}

// ============================================================
// TYPE on a program file — the DOS behaviour, reproduced.
// Real MS-DOS printed the file's bytes to screen; the terminal rendered
// each one as its CP437 glyph, and TYPE stopped dead at the first 0x1A
// (Ctrl-Z), the end-of-file marker. So you saw "MZ", a burst of noise,
// and then the prompt came back.
//
// Deliberately NOT included: "This program cannot be run in DOS mode."
// That string belongs to the Windows PE stub and would be an anachronism
// on a machine pretending to be a DOS box — a real DOS executable is
// just MZ followed by binary. A .COM has no header of any kind, so it
// gets the same noise with nothing in front of it.
// ============================================================
function typeExe(name, header) {
  var seed = 0;
  for (var i = 0; i < name.length; i++)
    seed = (seed * 31 + name.charCodeAt(i)) >>> 0;
  function nextByte() {
    seed = (seed * 1103515245 + 12345) >>> 0;
    return (seed >>> 16) & 0xff;
  }

  var eof = 60 + (nextByte() % 220); // where this file's Ctrl-Z happens to sit
  var line = header; // 'MZ' for an .EXE; a .COM has no header
  for (var n = 0; n < eof; n++) {
    var b = nextByte();
    if (b === 26) break; // Ctrl-Z reached early: DOS stops here too
    // DOS wrote these bytes to the console, which acted on a handful of
    // them instead of drawing a glyph: bell, backspace, tab, linefeed and
    // carriage return. Shift those into printable range so the run stays a
    // solid block; every other control code draws its CP437 glyph, which is
    // exactly what a real screenful of executable looked like.
    if (b === 7 || b === 8 || b === 9 || b === 10 || b === 13) b = 32 + b;
    line += String.fromCharCode(b);
    if (line.length >= 78) {
      echo(line);
      line = '';
    }
  }
  if (line.length) echo(line);
}

// ============================================================
// FILESYSTEM COMMANDS — find
// Search the virtual FS for games (.exe launchers) and emulator
// menus (sub-directories), matching the query against the launcher
// name and against the human title parsed from each menu.bat.
// ============================================================
var FIND_CODE_COL = 11; // width of the leading launcher-name column
var FIND_INDENT = '             '; // 2 + FIND_CODE_COL spaces, for the path line

function find(query) {
  var raw = (query || '').trim();
  if (!raw) {
    echo('Usage:  find <word>');
    echo('        find "<two or more words>"');
    echo('Searches games and emulator menus by name or short code.');
    return;
  }
  if (raw.charAt(0) === '"') {
    if (raw.charAt(raw.length - 1) !== '"' || raw.length < 2) {
      echo('Unmatched quote.  Use: find "<text>"');
      return;
    }
    raw = raw.substr(1, raw.length - 2);
  } else if (/\s/.test(raw)) {
    echo('Multi-word searches must be quoted.  Use: find "' + raw + '"');
    return;
  }
  var q = raw.trim().toLowerCase();
  if (!q) {
    echo('Empty search.');
    return;
  }

  // One pass over node.files collecting:
  //   byNum:         { rowNumber -> title }      menu rows keyed by their N.
  //   launcherTitle: { launcher  -> title }      via the numbered .bat
  //   dirTitle:      { dirName   -> title }      via the numbered .bat
  // Menu rows look like:  echo <pad> º   N.  Title text        (year) º
  // The row number is the only stable key: the title may contain single
  // spaces ("Duke Nukem") and the trailing year is not part of it.
  // Each numbered .bat then says what row N actually does — `smb` runs a
  // launcher, `cd bbc` descends into a directory — which is what turns a
  // row's human title into a title for the thing it points at.
  function parseDir(node) {
    var byNum = {},
      numToLauncher = {},
      numToDir = {};
    for (var i = 0; i < node.files.length; i++) {
      var f = node.files[i];
      if (typeof f.data === 'undefined') continue;
      var lname = f.name.toLowerCase();
      if (lname === 'menu.bat') {
        var lines = f.data.split('\n');
        for (var j = 0; j < lines.length; j++) {
          // The echo is padded out to centre the box, so allow for that.
          var m = lines[j].match(/^echo\s+º\s+(\d+)\.\s+(.+?)\s*º\s*$/);
          if (!m || m[1] === '0') continue;
          // Collapse the column padding, but keep the trailing year: it is
          // what tells two "Demon Attack"s apart in the results.
          var title = m[2]
            .replace(/^\[GAMES\]\s*/i, '')
            .replace(/\s{2,}/g, ' ')
            .trim();
          if (!title) continue;
          byNum[m[1]] = title;
        }
        continue;
      }
      var fbase = lname.split('.')[0];
      if (!/^\d+$/.test(fbase) || fbase === '0') continue;
      var dlines = f.data.split('\n');
      for (var l = 0; l < dlines.length; l++) {
        var line = dlines[l].trim();
        if (!line) continue;
        var bits = line.split(/\s+/);
        var tok = bits[0].toLowerCase();
        if (
          tok === 'echo' ||
          tok === 'echo.' ||
          tok === 'cls' ||
          tok === 'menu'
        )
          continue;
        // `cd bbc` — this row opens a sub-directory. `cd ..` goes back and
        // names nothing, so keep looking.
        if (tok === 'cd') {
          if (bits[1] && bits[1] !== '..' && !numToDir[fbase])
            numToDir[fbase] = bits[1].toLowerCase();
          continue;
        }
        numToLauncher[fbase] = tok;
        break;
      }
    }
    // Invert both maps into name -> title using the menu row each came from.
    var launcherTitle = {},
      dirTitle = {};
    for (var n in numToLauncher) {
      if (byNum[n]) launcherTitle[numToLauncher[n]] = byNum[n];
    }
    for (var dn in numToDir) {
      if (byNum[dn]) dirTitle[numToDir[dn]] = byNum[dn];
    }
    return {
      launcherTitle: launcherTitle,
      dirTitle: dirTitle,
    };
  }

  // Match `needle` (already lowercased) at a word boundary inside `hayLower`.
  // "nes" matches "NES" and "Nintendo Ent. System" but NOT "Cybernes".
  // Menu titles are stored as the font wants them, not as anyone would type
  // them: the sprite sheet is indexed by character code, so a CP437 glyph is
  // written as whatever character sits at that code. "Pokémon" holds char 130
  // and "Odyssey²" holds char 253. Folded back to plain letters here so that
  // `find pokemon` and `find "odyssey 2"` reach them; the displayed title is
  // untouched. Indexed from 128, covering CP437's accented-letter block.
  var CP437_FOLD =
    'cueaaaaceeeiiiaaeAAooouuyOU   f' + // 128-158, then 159 (ƒ)
    'aioun'; // 160-164
  function searchable(str) {
    var outp = '';
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code === 253)
        outp += '2'; // ² — the Odyssey² trick
      else if (code === 252)
        outp += 'n'; // ⁿ
      else if (code >= 128 && code - 128 < CP437_FOLD.length)
        outp += CP437_FOLD.charAt(code - 128);
      else outp += str.charAt(i);
    }
    return outp.toLowerCase();
  }

  function matchesOne(hayLower, needle) {
    var idx = hayLower.indexOf(needle);
    while (idx !== -1) {
      if (idx === 0 || /[^a-z0-9]/.test(hayLower.charAt(idx - 1))) return true;
      idx = hayLower.indexOf(needle, idx + 1);
    }
    return false;
  }

  // Also compared with the spaces taken out of both sides, so that a title
  // the font runs together ("Odyssey²") is still found by the spaced name
  // someone would actually type ("odyssey 2").
  function matches(hayLower, needle) {
    hayLower = searchable(hayLower);
    if (matchesOne(hayLower, needle)) return true;
    return matchesOne(hayLower.replace(/ /g, ''), needle.replace(/ /g, ''));
  }

  var games = [];
  var menus = [];

  function walk(node, currentPath) {
    var meta = parseDir(node);

    for (var i = 0; i < node.files.length; i++) {
      var f = node.files[i];
      if (typeof f.link === 'undefined') continue;
      var fname = f.name.toLowerCase();
      // Launchers carry a link and are .exe, or .com where the entry is the
      // machine's own system prompt rather than a game; .bat is kept for the
      // numbered aliases and menus, which are not games.
      var lext = fname.split('.').pop();
      if (lext !== 'exe' && lext !== 'com') continue;
      // No digit filter here: the numbered aliases carry `data`, not `link`,
      // so the check above has already skipped them — and Capcom's 1942 is a
      // launcher whose name really is a number.
      var code = fname.split('.')[0];
      var title = meta.launcherTitle[code] || code.toUpperCase();
      if (matches(title.toLowerCase(), q) || matches(code, q)) {
        games.push({
          code: code.toUpperCase(),
          title: title,
          path: currentPath,
        });
      }
    }

    for (var di = 0; di < node.directories.length; di++) {
      var d = node.directories[di];
      var dcode = d.name.toLowerCase();
      var dtitle = meta.dirTitle[dcode] || d.name;
      if (matches(dtitle.toLowerCase(), q) || matches(dcode, q)) {
        menus.push({
          code: d.name,
          title: dtitle,
          path: currentPath,
        });
      }
      walk(d, currentPath + '\\' + d.name);
    }
  }

  walk(fs[0], 'C:');

  function printSection(label, items) {
    if (!items.length) return;
    echo(label + ' (' + items.length + ')');
    for (var i = 0; i < items.length; i++) {
      echo('  ' + pad(items[i].code, FIND_CODE_COL, true) + items[i].title);
      echo(FIND_INDENT + items[i].path);
    }
    echo('');
  }

  var total = games.length + menus.length;
  echo('');
  echo('Searching for "' + q + '"...');
  if (total === 0) {
    echo('No matches found.');
    echo('');
    return;
  }
  echo(total + ' match' + (total === 1 ? '' : 'es') + ' found.');
  echo('');
  printSection('GAMES', games);
  printSection('MENUS', menus);
}

// ============================================================
// COMMAND REGISTRY
// Commands are registered by name and dispatched via handleCmd.
// ============================================================
function registerCmd(name, method, replace) {
  if (typeof commands[name] !== 'undefined' && replace !== true) {
    console.log('command ' + name + ' already exists.');
  }
  commands[name] = {
    name: name,
    method: method,
  };
}

function handleCmd(cmd) {
  // A batch line may start with "@", as DOS's could. It is accepted and
  // dropped: the line then runs exactly as it would have without it.
  // In DOS the "@" suppressed the echo of that one line, which is why
  // every batch file opens "@echo off" — the "echo off" line itself would
  // otherwise print before taking effect. Nothing echoes a batch line
  // here, so there is nothing left for it to suppress; it is accepted
  // because that is how a batch file is written.
  if (cmd.charAt(0) === '@') cmd = cmd.substr(1);

  // Handle command chaining with ' && '
  if (cmd.split(' && ').length > 1) {
    var cmds = cmd.split(' && ');
    echo('\n');
    prompt();
    for (var i = 0; i < cmds.length; i++) {
      console.log(cmds[i] + ' |> ' + i);
      prompt(cmds[i]);
      handleCmd(cmds[i]);
    }
    return;
  }

  if (ctxStack.length > 0) {
    ctxStack[ctxStack.length - 1].handleCmd(cmd);
    return;
  }

  if (!bEchoOff) {
    promptMode = true;
    document.onkeypress({
      keyCode: 13,
      stopPropagation: function () {},
      preventDefault: function () {},
    });
    promptMode = false;
  }

  cmdStack[cmdStack.length] = cmd;
  cmdStackIdx = cmdStack.length - 1;

  if (cmd == '' && !bEchoOff) echo('');
  if (cmd.charAt(1) == ':' && cmd.replace(' ', '').length == 2) {
    // Drive change (e.g. A:, D:). Only C: exists in this virtual FS;
    // anything else gets the canonical DOS "Drive not ready." reply
    // followed by a blank line and a fresh prompt.
    var drive = cmd.charAt(0).toUpperCase();
    if (drive !== 'C') {
      echo('Drive not ready.');
      echo('');
    }
    prompt();
    return;
  }

  // Dispatch to registered command handler.
  // Strip the separator space between the command name and its args once
  // here, so individual handlers can treat their input as a clean argstring.
  var c = cmd.toLowerCase().split(/ |\\|\.\\|\.\.|\//i)[0];
  if (typeof commands[c] !== 'undefined') {
    if (typeof commands[c].method === 'function') {
      var arg = cmd.substr(c.length);
      if (arg.charAt(0) === ' ') arg = arg.substr(1);
      if (commands[c].method(arg) !== false) prompt();
      return;
    }
  }

  // Try running a file, or print error
  if (cmd.replace(' ', '') != '') {
    var r = attemptExec(c);
    if (!r) echo('Bad command or file name');
    else if (r == 2) return;
  }
  prompt();
}
