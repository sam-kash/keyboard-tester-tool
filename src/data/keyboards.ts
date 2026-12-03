// Physical keyboard layouts. Keys are matched by KeyboardEvent.code, which names the
// physical position — so the test works whatever language layout the OS is set to.

export type Key = {
  code: string;
  label: string;
  shift?: string; // character printed above the main legend
  w?: number; // width in key units (1u = one letter key)
  h?: number; // height in rows (numpad + / Enter span 2)
  untestable?: string; // reason the browser never sees this key
};
export type Gap = { gap: number };
export type Stack = { stack: [Key, Key] }; // two half-height keys in one 1u slot (Mac ↑/↓)
export type Item = Key | Gap | Stack;
export type Row = { h?: number; items: Item[] };
export type Layout = { id: string; name: string; units: number; rows: Row[] };

const k = (code: string, label: string, w = 1, extra: Partial<Key> = {}): Key => ({ code, label, w, ...extra });
const g = (gap: number): Gap => ({ gap });
const letters = (s: string) => [...s].map((c) => k(`Key${c}`, c));
const fkeys = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => k(`F${from + i}`, `F${from + i}`));

const NUMBER_ROW: Key[] = [
  k("Backquote", "`", 1, { shift: "~" }),
  ...["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"].map((s, i) =>
    k(`Digit${(i + 1) % 10}`, String((i + 1) % 10), 1, { shift: s }),
  ),
  k("Minus", "-", 1, { shift: "_" }),
  k("Equal", "=", 1, { shift: "+" }),
];
const BRACKETS = [k("BracketLeft", "[", 1, { shift: "{" }), k("BracketRight", "]", 1, { shift: "}" })];
const HOME_PUNCT = [k("Semicolon", ";", 1, { shift: ":" }), k("Quote", "'", 1, { shift: '"' })];
const BOTTOM_PUNCT = [
  k("Comma", ",", 1, { shift: "<" }),
  k("Period", ".", 1, { shift: ">" }),
  k("Slash", "/", 1, { shift: "?" }),
];

// Full-size ANSI (104 keys): 15u main block + 0.5 + 3u nav + 0.5 + 4u numpad = 23u.
export const windows: Layout = {
  id: "windows",
  name: "Windows",
  units: 23,
  rows: [
    {
      items: [
        k("Escape", "Esc"), g(1), ...fkeys(1, 4), g(0.5), ...fkeys(5, 8), g(0.5), ...fkeys(9, 12), g(0.5),
        k("PrintScreen", "PrtSc"), k("ScrollLock", "ScrLk"), k("Pause", "Pause"),
      ],
    },
    { h: 0.4, items: [] },
    {
      items: [
        ...NUMBER_ROW, k("Backspace", "Backspace", 2), g(0.5),
        k("Insert", "Ins"), k("Home", "Home"), k("PageUp", "PgUp"), g(0.5),
        k("NumLock", "Num"), k("NumpadDivide", "/"), k("NumpadMultiply", "*"), k("NumpadSubtract", "-"),
      ],
    },
    {
      items: [
        k("Tab", "Tab", 1.5), ...letters("QWERTYUIOP"), ...BRACKETS, k("Backslash", "\\", 1.5, { shift: "|" }), g(0.5),
        k("Delete", "Del"), k("End", "End"), k("PageDown", "PgDn"), g(0.5),
        k("Numpad7", "7"), k("Numpad8", "8"), k("Numpad9", "9"), k("NumpadAdd", "+", 1, { h: 2 }),
      ],
    },
    {
      items: [
        k("CapsLock", "Caps Lock", 1.75), ...letters("ASDFGHJKL"), ...HOME_PUNCT, k("Enter", "Enter", 2.25), g(4),
        k("Numpad4", "4"), k("Numpad5", "5"), k("Numpad6", "6"),
      ],
    },
    {
      items: [
        k("ShiftLeft", "Shift", 2.25), ...letters("ZXCVBNM"), ...BOTTOM_PUNCT, k("ShiftRight", "Shift", 2.75), g(1.5),
        k("ArrowUp", "↑"), g(1.5),
        k("Numpad1", "1"), k("Numpad2", "2"), k("Numpad3", "3"), k("NumpadEnter", "Enter", 1, { h: 2 }),
      ],
    },
    {
      items: [
        k("ControlLeft", "Ctrl", 1.25), k("MetaLeft", "Win", 1.25), k("AltLeft", "Alt", 1.25), k("Space", "", 6.25),
        k("AltRight", "Alt", 1.25), k("MetaRight", "Win", 1.25), k("ContextMenu", "Menu", 1.25), k("ControlRight", "Ctrl", 1.25),
        g(0.5), k("ArrowLeft", "←"), k("ArrowDown", "↓"), k("ArrowRight", "→"), g(0.5),
        k("Numpad0", "0", 2), k("NumpadDecimal", "."),
      ],
    },
  ],
};

const FN = "The fn key is handled inside the keyboard itself and never reaches the browser. Hold fn and press a function key instead — if the F-key lights up, fn works.";

// MacBook (ANSI): every row is 14.5u, function row is short.
export const mac: Layout = {
  id: "mac",
  name: "Mac",
  units: 14.5,
  rows: [
    {
      h: 0.6,
      items: [
        k("Escape", "esc", 1.5), ...fkeys(1, 12),
        k("Power", "", 1, { untestable: "Touch ID / power is a hardware button and is never sent to web pages." }),
      ],
    },
    {
      items: [...NUMBER_ROW, k("Backspace", "delete", 1.5)],
    },
    {
      items: [k("Tab", "tab", 1.5), ...letters("QWERTYUIOP"), ...BRACKETS, k("Backslash", "\\", 1, { shift: "|" })],
    },
    {
      items: [k("CapsLock", "caps lock", 1.75), ...letters("ASDFGHJKL"), ...HOME_PUNCT, k("Enter", "return", 1.75)],
    },
    {
      items: [k("ShiftLeft", "shift", 2.25), ...letters("ZXCVBNM"), ...BOTTOM_PUNCT, k("ShiftRight", "shift", 2.25)],
    },
    {
      items: [
        k("Fn", "fn", 1, { untestable: FN }),
        k("ControlLeft", "control", 1, { shift: "⌃" }),
        k("AltLeft", "option", 1, { shift: "⌥" }),
        k("MetaLeft", "command", 1.25, { shift: "⌘" }),
        k("Space", "", 5),
        k("MetaRight", "command", 1.25, { shift: "⌘" }),
        k("AltRight", "option", 1, { shift: "⌥" }),
        k("ArrowLeft", "←"),
        { stack: [k("ArrowUp", "↑"), k("ArrowDown", "↓")] },
        k("ArrowRight", "→"),
      ],
    },
  ],
};

export const layouts = [windows, mac];
