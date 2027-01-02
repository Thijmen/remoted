// OSC 52, `ESC ] 52 ; <selections> ; <base64> BEL`: a program in the shell puts text on the clipboard
// (docs/terminal.md). Programs that take the mouse (Claude Code, tmux, Neovim) copy their own selection this way.
// No DOM, no xterm: unit-tested in clipboard.test.ts.

/**
 * The text an OSC 52 sequence asks to copy, from its data after `52;`. Null when there is nothing to copy: a
 * query (`?`, which would hand the clipboard to the program), another selection than the clipboard, an empty
 * text, or data that is not base64 of UTF-8.
 */
export function osc52Text(data: string): string | null {
  const sep = data.indexOf(';');
  if (sep < 0) return null;
  const selections = data.slice(0, sep);
  // No selection named means the default one; `p` (primary) and the cut buffers have no browser equivalent.
  if (selections !== '' && !selections.includes('c')) return null;
  try {
    const bytes = Uint8Array.from(atob(data.slice(sep + 1)), (ch) => ch.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes) || null;
  } catch {
    return null;
  }
}
