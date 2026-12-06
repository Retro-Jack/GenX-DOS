// ============================================================
// BUILT-IN COMMANDS
// Each is registered by name with registerCmd and receives whatever was
// typed after the name. The real work of DIR, CD, TYPE and FIND lives in
// commands-core.js; this file holds the thin wrappers, the jokes and the
// help screen.
// ============================================================

// Real DOS commands that would be destructive or meaningless on this
// drive answer with a joke instead of "Bad command or file name".
registerCmd('exit', function () {
  echo("I'm sorry, Dave. I'm afraid I can't do that.");
  echo('');
});
registerCmd('del', function () {
  echo('Sorry, file(s) last seen running away.');
  echo('');
});
registerCmd('rmdir', function () {
  echo('Bad command or go away.');
  echo('');
});
registerCmd('chkdsk', function () {
  echo("*Checking...*  Yep, that's a disk.");
  echo('');
});
registerCmd('help', function () {
  showFullHelp();
});
registerCmd('format', function () {
  echo('Specified drive does not exist. Anarchist.');
  echo('');
});
registerCmd('edlin', function () {
  echo('Whoa now, this is not MS-DOS!');
  echo('');
});
registerCmd('edit', function () {
  echo('Error: Correction fluid mismatch.');
  echo('');
});
registerCmd('debug', function () {
  echo('Program terminated normally (0000)');
  echo('');
});
registerCmd('attrib', function () {
  echo('A ttrib is a terrible thing to waste.');
  echo('');
});
registerCmd('zerocool', function () {
  // A momentary flash: print the line in its colours, then put the palette
  // back so the returning prompt and everything after it stay as they were.
  var bg = txtPal.bg,
    fg = txtPal.fg;
  txtPal.bg = 1;
  txtPal.fg = 11;
  echo('HACK THE PLANET!');
  txtPal.bg = bg;
  txtPal.fg = fg;
  echo('');
});
registerCmd('quit', function () {
  echo("You're just gonna quit, huh? Good luck with that.");
  echo('');
});

// The Dopefish, drawn in text. Every cell is character 220, the lower
// half block, so its background colour paints the top half of the cell
// and its glyph colour the bottom: two pixels per character. The array
// holds 32 rows of 17 palette indices, read in pairs, so each even row
// is a line's backgrounds and the odd row after it that line's glyphs.
registerCmd('dopefish', function () {
  echo('Lives!');
  var dope = [
    1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1,
    0, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 2, 9, 1, 9, 1, 9, 1, 9,
    1, 9, 1, 9, 1, 9, 1, 9, 1, 2, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1,
    0, 0, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 0, 2, 2, 2, 2, 0, 1, 9, 1, 9,
    1, 9, 1, 9, 1, 9, 1, 2, 2, 2, 2, 2, 2, 0, 1, 9, 1, 9, 1, 9, 1, 9, 1, 2, 2,
    2, 2, 2, 2, 2, 2, 9, 1, 9, 1, 9, 1, 9, 1, 9, 2, 0, 15, 15, 8, 2, 2, 2, 2, 9,
    1, 9, 1, 9, 1, 9, 0, 2, 15, 15, 15, 15, 2, 2, 2, 2, 1, 9, 1, 9, 1, 9, 1, 2,
    2, 15, 15, 15, 15, 2, 15, 2, 2, 0, 1, 9, 1, 9, 1, 9, 2, 0, 15, 15, 0, 15,
    15, 15, 15, 2, 2, 9, 2, 0, 1, 9, 1, 2, 15, 15, 0, 0, 0, 15, 15, 15, 2, 2, 1,
    2, 2, 9, 1, 9, 2, 15, 15, 0, 0, 0, 0, 15, 15, 2, 2, 2, 2, 2, 0, 9, 1, 2, 15,
    15, 0, 0, 0, 0, 0, 15, 2, 2, 2, 2, 2, 2, 0, 9, 2, 15, 15, 0, 0, 0, 0, 15,
    15, 2, 0, 8, 2, 2, 2, 2, 0, 2, 15, 15, 15, 0, 0, 15, 15, 2, 2, 2, 0, 2, 2,
    2, 2, 2, 2, 0, 15, 15, 15, 2, 2, 2, 2, 0, 2, 2, 1, 2, 2, 2, 2, 2, 2, 7, 15,
    8, 2, 2, 2, 0, 4, 0, 2, 9, 1, 2, 2, 0, 2, 2, 2, 2, 2, 0, 15, 15, 0, 4, 0, 2,
    2, 9, 8, 2, 1, 2, 2, 2, 15, 15, 15, 15, 15, 0, 0, 0, 2, 2, 1, 9, 0, 9, 2, 2,
    2, 15, 15, 15, 15, 15, 0, 0, 0, 2, 2, 9, 1, 0, 2, 2, 2, 2, 15, 15, 15, 15,
    15, 0, 4, 0, 2, 2, 1, 9, 1, 2, 8, 2, 2, 15, 15, 15, 15, 15, 0, 0, 2, 2, 1,
    9, 1, 9, 2, 9, 2, 2, 15, 15, 15, 15, 15, 0, 2, 2, 8, 9, 1, 9, 1, 9, 1, 2, 2,
    0, 0, 0, 0, 0, 0, 2, 2, 0, 1, 9, 1, 9, 1, 9, 2, 0, 2, 2, 0, 2, 2, 2, 2, 0,
    1, 9, 1, 9, 1, 9, 1, 0, 2, 2, 2, 0, 8, 2, 2, 0, 0, 9, 1, 9, 1, 9, 1, 9, 1,
    2, 0, 2, 2, 0, 0, 0, 0, 9, 1, 9, 1, 9, 1, 9, 1, 9, 0, 2, 0, 0, 0, 0, 8, 9,
    1, 9, 1, 9, 1, 9, 1, 9, 1, 9, 0, 2, 2, 2, 2, 0, 1, 9, 1, 9, 1, 9, 1, 9, 1,
    9, 1, 9, 0, 0, 0, 9, 1, 9, 1, 9, 1, 9,
  ];
  for (var y = 0; y < 32; y += 2) {
    for (var x = 0; x < 17; x++) {
      var c = document.createElement('div');
      addClass(c, 'font');
      addClass(c, 'f-' + 220);
      c.style.backgroundColor = pal[dope[y * 17 + x]];
      c.style.backgroundImage = 'url(' + fontSrc[dope[(y + 1) * 17 + x]] + ')';
      promptEl.insertBefore(c, cursorEl);
    }
    var c = document.createElement('div');
    addClass(c, 'font');
    addClass(c, 'f-n');
    promptEl.insertBefore(c, cursorEl);
  }
  echo('');
});

registerCmd('echo', function (cmd) {
  if (cmd == 'off') {
    bEchoOff = true;
    return;
  }
  if (cmd == 'on') {
    // Re-enable echo. Returning undefined lets the dispatcher redraw the
    // C:\> prompt (handleCmd calls prompt() after a command that doesn't
    // return false), so a batch can end with `echo on` to drop to a live
    // prompt — without printing a blank line the way `echo.` does.
    bEchoOff = false;
    return;
  }
  echo(cmd);
});
registerCmd('echo.', function () {
  bEchoOff = false;
  echo('');
});
registerCmd('type', function (cmd) {
  type(cmd);
});
// Empty the screen by rebuilding #prompt with nothing in it but the cursor.
function clearScreen() {
  promptEl.innerHTML = '<div id="cursor" class="font f-95 f-cursor"></div>';
  cursorEl = document.getElementById('cursor');
}
registerCmd('cls', function () {
  clearScreen();
});
registerCmd('dir', function (cmd) {
  // Return dir's value: with /p it returns false so handleCmd leaves the
  // returning prompt to the pager (pageMore prints it when paging ends).
  return dir(cmd);
});
registerCmd('tree', function (cmd) {
  // Return tree's value: with /p it returns false so handleCmd leaves the
  // returning prompt to the pager (pageMore prints it when paging ends).
  return tree(cmd);
});
registerCmd('cd', function (cmd) {
  if (!cd(cmd.toLowerCase().replace('cd', '')))
    echo('The system cannot find the path specified.');
});
registerCmd('find', function (cmd) {
  find(cmd);
});
// SETCOL <BF>: two hex digits, background then foreground, each a palette
// index 0-F. Applies to text drawn from here on.
registerCmd('setcol', function (cmd) {
  if (cmd.length != 2) {
    echo('invalid command');
  } else {
    var b = Number('0x' + cmd.charAt(0), 16);
    var f = Number('0x' + cmd.charAt(1), 16);
    if (b + '' != 'NaN' && f + '' != 'NaN') {
      txtPal.bg = b;
      txtPal.fg = f;
    } else echo('invalid command');
  }
});

// ============================================================
// FULL HELP (F1) — text imported from the wiki Commands page
// (the wiki — docs/wiki/Commands.html).
// ============================================================
// The prompt is a fixed 80x25 grid and rolls up like VGA: the buffer keeps
// growing but only the last 25 rows are ever visible, and there is no
// scrollback to reach the rest. A one-per-line reference ran to 31 rows, so
// its first third had scrolled off before the reader saw it. Two columns fit
// the whole reference on one screen, and the columns are padded here rather
// than typed as spaces so a longer description cannot silently misalign them.
var HELP_LEFT = [
  'NAVIGATION',
  '  dir             List the directory',
  '  dir /w          Wide view',
  '  dir /o          Alphabetical order',
  '  dir /w /o       Wide + sorted',
  '  dir /p          Paged view',
  '  tree            Show the folder tree',
  '  tree /f         Tree, with files',
  '  tree /p         Tree, paged',
  '  cd <dir>        Change directory',
  '  cd ..           Up one level',
  '  cd \\            Jump to drive root',
  '  cls             Clear the screen',
  '',
  'FILES',
  '  <filename>      Execute (.exe, .bat)',
  "  type <file>     Print a file's data",
  '  find <word>     Search games + menus',
  '  find "<words>"  Quote a phrase',
];
// Padded with blanks so each heading sits level with the one beside it:
// DISPLAY opposite NAVIGATION, KEYBOARD opposite FILES.
var HELP_RIGHT = [
  'DISPLAY',
  '  echo <text>     Print text',
  '  echo off        Hide prompt in a batch',
  '  echo on         Show it again',
  '  echo.           Blank line, echo on',
  '  setcol <BF>     Colours, hex bg+fg',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  'KEYBOARD',
  '  Enter           Submit',
  '  Backspace       Delete last character',
  '  Up / Down       Command history',
];
var HELP_COL = 40; // left column width, of the grid's 80

function helpPad(s) {
  while (s.length < HELP_COL) s += ' ';
  return s;
}

var HELP_TEXT = (function () {
  var rule = '';
  while (rule.length < 80) rule += '\u00C4'; // CP437 single horizontal, as the menus use
  var out = [
    'GENX-DOS COMMAND REFERENCE - case-insensitive; chain with " && "',
    rule,
  ];
  var rows = Math.max(HELP_LEFT.length, HELP_RIGHT.length);
  for (var i = 0; i < rows; i++) {
    var left = HELP_LEFT[i] || '';
    var right = HELP_RIGHT[i] || '';
    out.push(right ? helpPad(left) + right : left);
  }
  out.push('');
  out.push('Follow any command with /? for its own help, e.g.  DIR /?');
  return out;
})();

function showFullHelp() {
  // Clear first. The reference fills the screen, so it reads as a page of its
  // own rather than as output pushed up by whatever came before it, and it
  // always lands in the same place. A blank line after it keeps the returning
  // prompt off the last row of the table.
  clearScreen();
  for (var i = 0; i < HELP_TEXT.length; i++) echo(HELP_TEXT[i]);
  echo('');
}

// ============================================================
// PER-COMMAND HELP (/?) — text imported from the Commands wiki page
// ============================================================
// DOS answered "<command> /?" with a short usage summary instead of running
// the command. Each functional command has an entry here; the dispatcher
// (handleCmd) prints it when it sees /? among the arguments. The joke and
// easter-egg commands have no entry, so /? falls through to them and they
// answer the way they always do.
var cmdHelp = {
  dir: [
    'Displays a list of files and subdirectories in a directory.',
    '',
    '  DIR [/W] [/O] [/P]',
    '',
    '  /W   Wide list format.',
    '  /O   List in sorted order.',
    '  /P   Pause after each screenful.',
  ],
  tree: [
    'Graphically displays the folder structure of a drive or path.',
    '',
    '  TREE [/F] [/A] [/P]',
    '',
    '  /F   Also list the files in each folder.',
    '  /A   Use ASCII characters instead of the box-drawing set.',
    '  /P   Pause after each screenful.',
  ],
  cd: [
    'Displays the name of or changes the current directory.',
    '',
    '  CD [path]',
    '  CD ..      Change to the parent directory.',
    '  CD \\       Change to the root of the drive.',
  ],
  cls: ['Clears the screen.', '', '  CLS'],
  type: ['Displays the contents of a file.', '', '  TYPE [file]'],
  find: [
    'Searches the drive for games and emulator menus by name.',
    '',
    '  FIND word',
    '  FIND "two or more words"',
  ],
  echo: [
    'Displays a message, or turns command echo on or off.',
    '',
    '  ECHO [message]',
    '  ECHO [ON | OFF]',
    '  ECHO.          Display a blank line.',
  ],
  setcol: [
    'Sets the screen background and foreground colours.',
    '',
    '  SETCOL BF',
    '',
    '  B   Background colour, one hex digit (0-F).',
    '  F   Foreground colour, one hex digit (0-F).',
  ],
  help: [
    'Provides help information for GenX-DOS commands.',
    '',
    '  HELP           List every command.',
    '  command /?     Show help for one command.',
  ],
};

function showCmdHelp(name) {
  var h = cmdHelp[name];
  for (var i = 0; i < h.length; i++) echo(h[i]);
  echo('');
}
