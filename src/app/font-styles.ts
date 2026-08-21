// Unicode "font" styles for Instagram / TikTok / X bios.
// Every style is a pure char -> char (or char -> string) mapping, so the output
// is plain text that can be pasted anywhere.

type Mapper = (char: string) => string;

const UPPER_A = 65;
const LOWER_A = 97;
const ZERO = 48;

/** Contiguous Unicode block style (math alphanumerics etc.) with holes patched in. */
const block = (
  upper: number,
  lower: number,
  digit?: number,
  holes: Record<string, string> = {}
): Mapper => (c) => {
  if (holes[c]) return holes[c];
  if (c >= 'A' && c <= 'Z') return String.fromCodePoint(upper + c.charCodeAt(0) - UPPER_A);
  if (c >= 'a' && c <= 'z') return String.fromCodePoint(lower + c.charCodeAt(0) - LOWER_A);
  if (digit && c >= '0' && c <= '9') return String.fromCodePoint(digit + c.charCodeAt(0) - ZERO);
  return c;
};

/** Explicit 26-glyph tables, written space separated so multi-codepoint glyphs are safe. */
const table = (opts: {
  lower?: string;
  upper?: string;
  digits?: string;
  /** Fold uppercase input onto the lowercase table when no uppercase table exists. */
  fold?: boolean;
}): Mapper => {
  const lower = opts.lower ? opts.lower.trim().split(/\s+/) : null;
  const upper = opts.upper ? opts.upper.trim().split(/\s+/) : null;
  const digits = opts.digits ? opts.digits.trim().split(/\s+/) : null;
  const fold = opts.fold ?? true;
  return (c) => {
    if (c >= 'a' && c <= 'z') {
      const i = c.charCodeAt(0) - LOWER_A;
      return lower?.[i] ?? (upper?.[i] || c);
    }
    if (c >= 'A' && c <= 'Z') {
      const i = c.charCodeAt(0) - UPPER_A;
      if (upper?.[i]) return upper[i];
      if (fold && lower?.[i]) return lower[i];
      return c;
    }
    if (digits && c >= '0' && c <= '9') return digits[c.charCodeAt(0) - ZERO] || c;
    return c;
  };
};

/** Adds a combining mark after every visible character (strike, underline, ...). */
const combining = (mark: string): Mapper => (c) => (c === ' ' ? c : c + mark);

const SCRIPT_HOLES = {
  B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
  e: 'ℯ', g: 'ℊ', o: 'ℴ',
};
const FRAKTUR_HOLES = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' };
const DOUBLE_HOLES = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };

const FLIP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ',
  l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ',
  w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ', K: 'ʞ',
  L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ',
  W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': "'", "'": ',', '"': '„', '?': '¿', '!': '¡', '&': '⅋', '(': ')', ')': '(',
  '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '_': '‾',
};

const MIRROR: Record<string, string> = {
  a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ʇ', g: 'ǫ', h: 'ʜ', i: 'i', j: 'ꞁ', k: 'ʞ',
  l: 'l', m: 'm', n: 'n', o: 'o', p: 'q', q: 'p', r: 'ɿ', s: 'ꙅ', t: 'ƚ', u: 'u', v: 'v',
  w: 'w', x: 'x', y: 'ʏ', z: 'ꙅ',
  A: 'A', B: 'ꓭ', C: 'Ɔ', D: 'ꓷ', E: 'Ǝ', F: 'ꓞ', G: 'ꓖ', H: 'H', I: 'I', J: 'Ⴑ', K: 'ꓘ',
  L: '⅃', M: 'M', N: 'И', O: 'O', P: 'ꓑ', Q: 'Ọ', R: 'ꓤ', S: 'Ꙅ', T: 'T', U: 'U', V: 'V',
  W: 'W', X: 'X', Y: 'Y', Z: 'Ƹ',
  '1': '߁', '2': 'S', '3': 'Ɛ', '4': 'ᔨ', '5': 'ᔎ', '6': 'ə', '7': '٢', '9': 'e',
  '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<',
};

/** Reversed styles map each char and then reverse the whole string. */
const REVERSED = new Set(['flipped', 'mirror']);

export type FontStyle = {
  id: string;
  name: string;
  map: Mapper;
  /** Optional clean-up of the finished string. */
  after?: (text: string) => string;
};

export const fontStyles: FontStyle[] = [
  { id: 'bold', name: 'Bold', map: block(0x1d400, 0x1d41a, 0x1d7ce) },
  { id: 'italic', name: 'Italic', map: block(0x1d434, 0x1d44e, undefined, { h: 'ℎ' }) },
  { id: 'boldItalic', name: 'Bold Italic', map: block(0x1d468, 0x1d482) },
  { id: 'sans', name: 'Sans', map: block(0x1d5a0, 0x1d5ba, 0x1d7e2) },
  { id: 'sansBold', name: 'Sans Bold', map: block(0x1d5d4, 0x1d5ee, 0x1d7ec) },
  { id: 'sansItalic', name: 'Sans Italic', map: block(0x1d608, 0x1d622) },
  { id: 'sansBoldItalic', name: 'Sans Bold Italic', map: block(0x1d63c, 0x1d656) },
  { id: 'script', name: 'Script', map: block(0x1d49c, 0x1d4b6, undefined, SCRIPT_HOLES) },
  { id: 'boldScript', name: 'Bold Script', map: block(0x1d4d0, 0x1d4ea) },
  { id: 'fraktur', name: 'Gothic', map: block(0x1d504, 0x1d51e, undefined, FRAKTUR_HOLES) },
  { id: 'boldFraktur', name: 'Bold Gothic', map: block(0x1d56c, 0x1d586) },
  { id: 'doubleStruck', name: 'Outline', map: block(0x1d538, 0x1d552, 0x1d7d8, DOUBLE_HOLES) },
  { id: 'monospace', name: 'Typewriter', map: block(0x1d670, 0x1d68a, 0x1d7f6) },
  {
    id: 'smallCaps',
    name: 'Small Caps',
    map: table({
      lower: 'ᴀ ʙ ᴄ ᴅ ᴇ ꜰ ɢ ʜ ɪ ᴊ ᴋ ʟ ᴍ ɴ ᴏ ᴘ ǫ ʀ ꜱ ᴛ ᴜ ᴠ ᴡ x ʏ ᴢ',
    }),
  },
  {
    id: 'superscript',
    name: 'Superscript',
    map: table({
      lower: 'ᵃ ᵇ ᶜ ᵈ ᵉ ᶠ ᵍ ʰ ᶦ ʲ ᵏ ˡ ᵐ ⁿ ᵒ ᵖ ᑫ ʳ ˢ ᵗ ᵘ ᵛ ʷ ˣ ʸ ᶻ',
      digits: '⁰ ¹ ² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹',
    }),
  },
  {
    id: 'subscript',
    name: 'Subscript',
    map: table({
      lower: 'ₐ b c d ₑ f g ₕ ᵢ ⱼ ₖ ₗ ₘ ₙ ₒ ₚ q ᵣ ₛ ₜ ᵤ ᵥ w ₓ y z',
      digits: '₀ ₁ ₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉',
    }),
  },
  { id: 'fullwidth', name: 'Wide', map: (c) => (c === ' ' ? '　' : c >= '!' && c <= '~' ? String.fromCodePoint(c.charCodeAt(0) + 0xfee0) : c) },
  { id: 'spaced', name: 'Spaced Out', map: (c) => (c === ' ' ? ' ' : c + ' '), after: (t) => t.trimEnd() },
  {
    id: 'circled',
    name: 'Circled',
    map: block(0x24b6, 0x24d0, undefined, {
      '0': '⓪', '1': '①', '2': '②', '3': '③', '4': '④',
      '5': '⑤', '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨',
    }),
  },
  {
    id: 'circledDark',
    name: 'Circled Filled',
    map: block(0x1f150, 0x1f150, undefined, {
      '0': '⓿', '1': '❶', '2': '❷', '3': '❸', '4': '❹',
      '5': '❺', '6': '❻', '7': '❼', '8': '❽', '9': '❾',
    }),
  },
  { id: 'squared', name: 'Squared', map: block(0x1f130, 0x1f130) },
  { id: 'squaredDark', name: 'Squared Filled', map: block(0x1f170, 0x1f170) },
  {
    id: 'parens',
    name: 'Parenthesized',
    map: block(0x1f110, 0x249c, undefined, {
      '1': '⑴', '2': '⑵', '3': '⑶', '4': '⑷', '5': '⑸',
      '6': '⑹', '7': '⑺', '8': '⑻', '9': '⑼',
    }),
  },
  { id: 'bubbleEmoji', name: 'Emoji Letters', map: block(0x1f1e6, 0x1f1e6) },
  { id: 'strike', name: 'Strikethrough', map: combining('̶') },
  { id: 'slash', name: 'Slashed', map: combining('̸') },
  { id: 'underline', name: 'Underline', map: combining('̲') },
  { id: 'doubleUnderline', name: 'Double Underline', map: combining('̳') },
  { id: 'tilde', name: 'Tilde Overlay', map: combining('̴') },
  { id: 'flipped', name: 'Upside Down', map: (c) => FLIP[c] ?? c },
  { id: 'mirror', name: 'Mirrored', map: (c) => MIRROR[c] ?? c },
  {
    id: 'currency',
    name: 'Currency',
    map: table({
      upper: '₳ ฿ ₵ Đ Ɇ ₣ ₲ Ħ ł J ₭ Ⱡ ₥ ₦ Ø ₱ Q Ɽ ₴ ₮ Ʉ V ₩ Ӿ Ɏ Ⱬ',
    }),
  },
  {
    id: 'greek',
    name: 'Faux Greek',
    map: table({
      lower: 'α β ς δ ε ғ γ η ι ϑ κ λ μ π σ ρ ϱ ř ѕ τ υ ν ω χ ψ ζ',
    }),
  },
  {
    id: 'cyrillic',
    name: 'Faux Cyrillic',
    map: table({
      lower: 'а в c ԁ e f g н i j к l м и о р q я ѕ т и v w x у z',
    }),
  },
  {
    id: 'thai',
    name: 'Squiggle',
    map: table({
      lower: 'ค ๒ ς ๔ є f ﻮ ђ เ ן к l ๓ ภ ๏ ק ợ г ร t ย ν ฬ א ץ z',
    }),
  },
  {
    id: 'manga',
    name: 'Manga',
    map: table({
      upper: '卂 乃 匚 刀 乇 下 厶 卄 工 丁 长 乚 从 の ㄖ 尸 㔿 尺 丂 丅 凵 リ 山 乂 丫 乙',
    }),
  },
  {
    id: 'native',
    name: 'Carved',
    map: table({
      upper: 'ᗩ ᗷ ᑕ ᗪ ᗴ ᖴ ᘜ ᕼ I ᒍ ᛕ ᒪ ᗰ ᑎ O ᑭ ᑫ ᖇ ᔕ T ᑌ ᐯ ᗯ ᙭ Y ᘔ',
    }),
  },
  {
    id: 'runic',
    name: 'Runic',
    map: table({
      upper: 'ᚨ ᛒ ᚲ ᛞ ᛖ ᚠ ᚷ ᚺ ᛁ ᛃ ᚲ ᛚ ᛗ ᚾ ᛟ ᛈ ᛩ ᚱ ᛊ ᛏ ᚢ ᚡ ᚹ ᚷ ᛦ ᛉ',
    }),
  },
  {
    id: 'dotted',
    name: 'Dotted',
    map: table({
      lower: 'ȧ ḃ ċ ḋ ė ḟ ġ ḣ ı j ḳ ŀ ṁ ṅ ȯ ṗ q ṙ ṡ ṫ u ṿ ẇ ẋ ẏ ż',
      upper: 'Ȧ Ḃ Ċ Ḋ Ė Ḟ Ġ Ḣ İ J Ḳ Ŀ Ṁ Ṅ Ȯ Ṗ Q Ṙ Ṡ Ṫ U Ṿ Ẇ Ẋ Ẏ Ż',
      fold: false,
    }),
  },
  {
    id: 'accents',
    name: 'Accented',
    map: table({
      lower: 'á ḃ ć d́ é f́ ǵ h́ í ǰ ḱ ĺ ḿ ń ó ṕ q́ ŕ ś t́ ú v́ ẃ x́ ý ź',
      upper: 'Á Ḃ Ć D́ É F́ Ǵ H́ Í J́ Ḱ Ĺ Ḿ Ń Ó Ṕ Q́ Ŕ Ś T́ Ú V́ Ẃ X́ Ý Ź',
      fold: false,
    }),
  },
  {
    id: 'inverted',
    name: 'Stacked',
    map: table({
      lower: 'ą ҍ ç ժ ҽ ƒ ց հ ì ʝ ҟ Ӏ ʍ ղ օ ρ զ ɾ ʂ ե մ ѵ ա ×  վ Հ',
    }),
  },
];

/** Symbol frames applied to the finished word, in the spirit of piliapp's decorated fonts. */
export type DecoStyle = {
  id: string;
  name: string;
  decorate: (text: string) => string;
};

const between = (sep: string) => (text: string) =>
  text.split('').join(sep);

export const decoStyles: DecoStyle[] = [
  { id: 'hearts', name: 'Hearts', decorate: (t) => `♡${between('♡')(t)}♡` },
  { id: 'stars', name: 'Stars', decorate: (t) => `★${between('★')(t)}★` },
  { id: 'sparkles', name: 'Sparkles', decorate: (t) => `✧${between('･ﾟ')(t)}✧` },
  { id: 'flowers', name: 'Flowers', decorate: (t) => `✿${between('✿')(t)}✿` },
  { id: 'dots', name: 'Dots', decorate: between('•') },
  { id: 'arrows', name: 'Arrows', decorate: (t) => `➤ ${t} ➤` },
  { id: 'brackets', name: 'Brackets', decorate: (t) => `『${t}』` },
  { id: 'wings', name: 'Wings', decorate: (t) => `¸,ø¤º°'${t}'°º¤ø,¸` },
  { id: 'fire', name: 'Fire', decorate: (t) => `🔥 ${t} 🔥` },
  { id: 'crown', name: 'Royal', decorate: (t) => `♛ ${t} ♛` },
];

export function convert(style: FontStyle, text: string): string {
  let out = Array.from(text).map(style.map).join('');
  if (REVERSED.has(style.id)) out = Array.from(out).reverse().join('');
  return style.after ? style.after(out) : out;
}
