const letters = (text) => [...text].map((char) => [`Key${char}`, 1]);
const digits = [...'1234567890'].map((char) => [`Digit${char}`, 1]);
const functions = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => [`F${from + i}`, 1]);

const numberRow = [['Backquote', 1], ...digits, ['Minus', 1], ['Equal', 1], ['Backspace', 2]];
const topRow = [['Tab', 1.5], ...letters('QWERTYUIOP'), ['BracketLeft', 1], ['BracketRight', 1], ['Backslash', 1.5]];
const homeRow = [['CapsLock', 1.75], ...letters('ASDFGHJKL'), ['Semicolon', 1], ['Quote', 1], ['Enter', 2.25]];
const lowerKeys = [...letters('ZXCVBNM'), ['Comma', 1], ['Period', 1], ['Slash', 1]];
const bottomLeft = [['ControlLeft', 1.25], ['MetaLeft', 1.25], ['AltLeft', 1.25], ['Space', 6.25]];

const place = (row, z, x = 0, depth = 1) => {
  let left = x;
  return row.map(([code, w]) => {
    const key = { code, x: left, z, w, d: depth };
    left += w;
    return key;
  }).filter((key) => key.code);
};

const gap = (width) => [null, width];

const block = (z) => [
  ...place(numberRow, z),
  ...place(topRow, z + 1),
  ...place(homeRow, z + 2),
];

const compactLower = (z) => [
  ...place([['ShiftLeft', 2.25], ...lowerKeys, ['ShiftRight', 1.75], ['ArrowUp', 1]], z),
  ...place([...bottomLeft, ['AltRight', 1], ['Fn', 1], ['ControlRight', 1], ['ArrowLeft', 1], ['ArrowDown', 1], ['ArrowRight', 1]], z + 1),
];

const fullLower = (z) => [
  ...place([['ShiftLeft', 2.25], ...lowerKeys, ['ShiftRight', 2.75]], z),
  ...place([...bottomLeft, ['AltRight', 1.25], ['MetaRight', 1.25], ['Fn', 1.25], ['ControlRight', 1.25]], z + 1),
];

const spacedFunctions = place([
  ['Escape', 1], gap(1), ...functions(1, 4), gap(0.5), ...functions(5, 8), gap(0.5), ...functions(9, 12),
], 0);

const numpad = (x, z) => [
  ...place([['NumLock', 1], ['NumpadDivide', 1], ['NumpadMultiply', 1], ['NumpadSubtract', 1]], z, x),
  ...place([['Numpad7', 1], ['Numpad8', 1], ['Numpad9', 1]], z + 1, x),
  { code: 'NumpadAdd', x: x + 3, z: z + 1, w: 1, d: 2 },
  ...place([['Numpad4', 1], ['Numpad5', 1], ['Numpad6', 1]], z + 2, x),
  ...place([['Numpad1', 1], ['Numpad2', 1], ['Numpad3', 1]], z + 3, x),
  { code: 'NumpadEnter', x: x + 3, z: z + 3, w: 1, d: 2 },
];

const size60 = () => [...block(0), ...fullLower(3)];

const size65 = () => [
  ...block(0),
  ...['Home', 'PageUp', 'PageDown'].map((code, i) => ({ code, x: 15, z: i, w: 1, d: 1 })),
  ...compactLower(3),
  { code: 'End', x: 15, z: 3, w: 1, d: 1 },
];

const size75 = () => [
  ...place([['Escape', 1], ...functions(1, 12), ['PrintScreen', 1], ['Delete', 1], ['Insert', 1]], 0),
  ...block(1.15),
  ...['Home', 'PageUp', 'PageDown', 'End'].map((code, i) => ({ code, x: 15, z: i + 1.15, w: 1, d: 1 })),
  ...compactLower(4.15),
];

const navigation = (x, z) => [
  ...place([['PrintScreen', 1], ['ScrollLock', 1], ['Pause', 1]], 0, x),
  ...place([['Insert', 1], ['Home', 1], ['PageUp', 1]], z, x),
  ...place([['Delete', 1], ['End', 1], ['PageDown', 1]], z + 1, x),
  { code: 'ArrowUp', x: x + 1, z: z + 3, w: 1, d: 1 },
  ...place([['ArrowLeft', 1], ['ArrowDown', 1], ['ArrowRight', 1]], z + 4, x),
];

const sizeTkl = () => [
  ...spacedFunctions,
  ...block(1.25),
  ...fullLower(4.25),
  ...navigation(15.25, 1.25),
];

const size100 = () => [
  ...sizeTkl(),
  ...numpad(18.5, 1.25),
  ...place([['Numpad0', 2], ['NumpadDecimal', 1]], 5.25, 18.5),
];

const size96 = () => [
  ...place([['Escape', 1], ...functions(1, 12), ['PrintScreen', 1], ['Delete', 1], ['Home', 1], ['End', 1], ['PageUp', 1], ['PageDown', 1]], 0),
  ...block(1.15),
  ...compactLower(4.15).filter((key) => key.code !== 'ArrowUp'),
  { code: 'ArrowUp', x: 14, z: 4.15, w: 1, d: 1 },
  ...numpad(15, 1.15),
  ...place([['Numpad0', 1], ['NumpadDecimal', 1]], 5.15, 16),
];

const sizeHhkb = () => [
  ...place([['Escape', 1], ...digits, ['Minus', 1], ['Equal', 1], ['Backslash', 1], ['Backquote', 1]], 0),
  ...place([['Tab', 1.5], ...letters('QWERTYUIOP'), ['BracketLeft', 1], ['BracketRight', 1], ['Backspace', 1.5]], 1),
  ...place([['ControlLeft', 1.75], ...letters('ASDFGHJKL'), ['Semicolon', 1], ['Quote', 1], ['Enter', 2.25]], 2),
  ...place([['ShiftLeft', 2.25], ...lowerKeys, ['ShiftRight', 1.75], ['Fn', 1]], 3),
  ...place([['AltLeft', 1], ['MetaLeft', 1.5], ['Space', 6], ['MetaRight', 1.5], ['AltRight', 1]], 4, 1.5),
];

const sizeMagic = () => [
  ...place([['Escape', 1.5], ...functions(1, 12), ['TouchId', 1]], 0),
  ...place([['Backquote', 1], ...digits, ['Minus', 1], ['Equal', 1], ['Backspace', 1.5]], 1),
  ...place([['Tab', 1.5], ...letters('QWERTYUIOP'), ['BracketLeft', 1], ['BracketRight', 1], ['Backslash', 1]], 2),
  ...place([['CapsLock', 1.75], ...letters('ASDFGHJKL'), ['Semicolon', 1], ['Quote', 1], ['Enter', 1.75]], 3),
  ...place([['ShiftLeft', 2.25], ...lowerKeys, ['ShiftRight', 2.25]], 4),
  ...place([['Fn', 1], ['ControlLeft', 1], ['AltLeft', 1], ['MetaLeft', 1.25], ['Space', 5], ['MetaRight', 1.25], ['AltRight', 1], ['ArrowLeft', 1]], 5),
  { code: 'ArrowUp', x: 12.5, z: 5, w: 1, d: 0.5 },
  { code: 'ArrowDown', x: 12.5, z: 5.5, w: 1, d: 0.5 },
  { code: 'ArrowRight', x: 13.5, z: 5, w: 1, d: 1 },
];

export const layouts = {
  60: size60,
  65: size65,
  75: size75,
  tkl: sizeTkl,
  96: size96,
  100: size100,
  hhkb: sizeHhkb,
  magic: sizeMagic,
};

const symbols = {
  Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\',
  Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backspace: 'Backspace', Tab: 'Tab',
  CapsLock: 'Caps', Enter: 'Enter', ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl',
  ControlRight: 'Ctrl', MetaLeft: 'Win', MetaRight: 'Win', AltLeft: 'Alt', AltRight: 'Alt', Fn: 'Fn',
  Space: '', Escape: 'Esc', Delete: 'Del', Insert: 'Ins', Home: 'Home', End: 'End', PageUp: 'PgUp',
  PageDown: 'PgDn', PrintScreen: 'Prt', ScrollLock: 'Scr', Pause: 'Pse', ArrowUp: '↑', ArrowDown: '↓',
  ArrowLeft: '←', ArrowRight: '→', NumLock: 'Num', NumpadDivide: '/', NumpadMultiply: '*',
  NumpadSubtract: '-', NumpadAdd: '+', NumpadEnter: 'Ent', NumpadDecimal: '.', TouchId: '',
};

export const legend = (code) =>
  symbols[code] ?? code.replace(/^(Key|Digit|Numpad)/, '');

export const isAlpha = (code) =>
  /^(Key|Digit|Space$|Minus|Equal|Bracket|Semicolon|Quote|Comma|Period|Slash|Backquote|Backslash)/.test(code);

export const isNumpad = (code) => /^Num/.test(code);

export const isFunction = (code) => /^F\d/.test(code);
