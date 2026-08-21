// Unicode "font" styles for Instagram bios, captions and comments.
// The list, its order and every code point mirror the reference generator at
// piliapp.com/instagram/fonts, so the output is identical to what people are
// used to seeing from these tools.

const UPPER_A = 65;
const LOWER_A = 97;
const ZERO = 48;

type Table = Record<string, string>;

/** Glyph lists are plain strings, or space separated when a glyph needs two code points. */
const list = (glyphs: string): string[] => (glyphs.includes(' ') ? glyphs.split(' ') : Array.from(glyphs));

/** Builds a lookup table from the first code point of each Unicode block. */
function alphabet(upperBase: number, lowerBase: number, digitBase?: number, holes: Table = {}): Table {
  const map: Table = {};
  for (let i = 0; i < 26; i++) {
    map[String.fromCharCode(UPPER_A + i)] = String.fromCodePoint(upperBase + i);
    map[String.fromCharCode(LOWER_A + i)] = String.fromCodePoint(lowerBase + i);
  }
  if (digitBase !== undefined) {
    for (let i = 0; i < 10; i++) map[String.fromCharCode(ZERO + i)] = String.fromCodePoint(digitBase + i);
  }
  return { ...map, ...holes };
}

/** Builds a lookup table from explicit glyph lists. */
function glyphs(upper: string, lower: string, digits?: string): Table {
  const map: Table = {};
  const u = list(upper);
  const l = list(lower);
  for (let i = 0; i < 26; i++) {
    map[String.fromCharCode(UPPER_A + i)] = u[i];
    map[String.fromCharCode(LOWER_A + i)] = l[i];
  }
  if (digits) {
    const d = list(digits);
    for (let i = 0; i < 10; i++) map[String.fromCharCode(ZERO + i)] = d[i];
  }
  return map;
}

function digitsOnly(digits: string): Table {
  const map: Table = {};
  const d = list(digits);
  for (let i = 0; i < 10; i++) map[String.fromCharCode(ZERO + i)] = d[i];
  return map;
}

/** Keycap digits, e.g. 5 followed by U+20E3. */
function keycaps(): Table {
  const map: Table = {};
  for (let i = 0; i < 10; i++) {
    map[String.fromCharCode(ZERO + i)] = String.fromCharCode(ZERO + i) + '⃣';
  }
  return map;
}

/** Reverses by grapheme so a letter keeps the combining marks that belong to it. */
function reverseText(text: string): string {
  const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter() : null;
  const clusters = segmenter
    ? Array.from(segmenter.segment(text), (s) => s.segment)
    : text.match(/\P{M}\p{M}*|\p{M}+/gu) ?? [];
  return clusters.reverse().join('');
}

const translate = (map: Table) => (text: string) =>
  Array.from(text)
    .map((c) => map[c] ?? c)
    .join('');

/** Mark before every character plus one closing mark. */
const leadingMark = (mark: string) => (text: string) =>
  text ? Array.from(text).map((c) => mark + c).join('') + mark : '';

/** Mark after every character. */
const trailingMark = (mark: string) => (text: string) =>
  Array.from(text)
    .map((c) => c + mark)
    .join('');

const ZALGO_ABOVE = [
  '̀', '́', '̂', '̃', '̄', '̆', '̇', '̈',
  '̊', '̋', '̌', '̑', '̓', '̔', '̽', '͂',
  '͐', '͒',
];
const ZALGO_BELOW = [
  '̖', '̗', '̘', '̙', '̜', '̝', '̞', '̟',
  '̠', '̤', '̥', '̦', '̩', '̭', '̮', '̰',
  '̱', '̹', '̺', '̻', 'ͅ', '͉', '͍', '͓',
  '͔', '͕', '͖', '͙', '͚',
];

const pick = (marks: string[]) => marks[Math.floor(Math.random() * marks.length)];

const zalgo = (text: string) =>
  Array.from(text)
    .map((c) => {
      if (c === ' ') return c;
      let out = c;
      const above = 2 + Math.floor(Math.random() * 2);
      const below = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < above; i++) out += pick(ZALGO_ABOVE);
      for (let i = 0; i < below; i++) out += pick(ZALGO_BELOW);
      return out;
    })
    .join('');

// Letters missing from a Unicode block live elsewhere and have to be patched in.
const GOTHIC_HOLES: Table = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' };
const OUTLINE_HOLES: Table = {
  C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ',
};
const CURSIVE_HOLES: Table = {
  B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
  e: '\u{1d452}', g: '\u{1d454}', o: '\u{1d45c}',
};

const SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';

const FLIP: Table = {
  ...glyphs(
    'ⱯꓭƆꓷƎℲꓨHIſꓘꓶWNOԀꝹꓤSꓕꓵꓥMX⅄Z',
    'ɐ q ɔ p ǝ ɟ ƃ ɥ ı̣ ɾ̣ ʞ ן ɯ u o d b ɹ s ʇ n ʌ ʍ x ʎ z'
  ),
  '.': '˙',
  ',': "'",
  '!': '¡',
  '&': '⅋',
  '_': '‾',
  ';': '؛',
};

/** Halfwidth ASCII shifted into the fullwidth block. */
const fullwidth = (text: string) =>
  Array.from(text)
    .map((c) => {
      if (c === ' ') return '　';
      const code = c.charCodeAt(0);
      return code >= 0x21 && code <= 0x7e ? String.fromCharCode(code + 0xfee0) : c;
    })
    .join('');

/** Drops a symbol between the letters of each word, e.g. m♡o♡o♡d. */
const separated = (symbol: string) => (text: string) =>
  text
    .split(' ')
    .map((word) => Array.from(word).join(symbol))
    .join(' ');

export type FontStyle = {
  id: string;
  name: string;
  convert: (text: string) => string;
  /** "classic" is the set every generator shares; "extra" are the additions. */
  group: 'classic' | 'extra';
};

const CLASSIC_STYLES: Omit<FontStyle, 'group'>[] = [
  {
    id: 'squareFilled',
    name: 'Square Filled',
    convert: translate({ ...alphabet(0x1f170, 0x1f170), ...keycaps() }),
  },
  {
    id: 'square',
    name: 'Square',
    convert: translate({ ...alphabet(0x1f130, 0x1f130), ...keycaps() }),
  },
  {
    id: 'gothic',
    name: 'Gothic',
    convert: translate(alphabet(0x1d504, 0x1d51e, 0x1d7f6, GOTHIC_HOLES)),
  },
  {
    id: 'boldGothic',
    name: 'Bold Gothic',
    convert: translate(alphabet(0x1d56c, 0x1d586, 0x1d7ce)),
  },
  {
    id: 'outline',
    name: 'Outline',
    convert: translate(alphabet(0x1d538, 0x1d552, 0x1d7d8, OUTLINE_HOLES)),
  },
  {
    id: 'smallCaps',
    name: 'Small Caps',
    convert: translate({ ...glyphs(SMALL_CAPS, SMALL_CAPS), ...digitsOnly('\u{1d7e2}\u{1d7e3}\u{1d7e4}\u{1d7e5}\u{1d7e6}\u{1d7e7}\u{1d7e8}\u{1d7e9}\u{1d7ea}\u{1d7eb}') }),
  },
  {
    id: 'bubbleFilled',
    name: 'Bubble Filled',
    convert: translate({ ...alphabet(0x1f150, 0x1f150), ...digitsOnly('⓿❶❷❸❹❺❻❼❽❾') }),
  },
  {
    id: 'bubble',
    name: 'Bubble',
    convert: translate({ ...alphabet(0x24b6, 0x24d0), ...digitsOnly('⓪①②③④⑤⑥⑦⑧⑨') }),
  },
  {
    id: 'cursive',
    name: 'Cursive',
    convert: translate(alphabet(0x1d49c, 0x1d4b6, 0x1d7f6, CURSIVE_HOLES)),
  },
  {
    id: 'boldCursive',
    name: 'Bold Cursive',
    convert: translate(alphabet(0x1d4d0, 0x1d4ea, 0x1d7ce)),
  },
  { id: 'upsideDown', name: 'Upside Down', convert: translate(FLIP) },
  {
    id: 'reversed',
    name: 'Reversed',
    convert: (text) => reverseText(translate(FLIP)(text)),
  },
  { id: 'sansBold', name: 'Sans Bold', convert: translate(alphabet(0x1d5d4, 0x1d5ee, 0x1d7ec)) },
  { id: 'bold', name: 'Bold', convert: translate(alphabet(0x1d400, 0x1d41a, 0x1d7ce)) },
  {
    id: 'sansBoldItalic',
    name: 'Sans Bold Italic',
    convert: translate(alphabet(0x1d63c, 0x1d656, 0x1d7ec)),
  },
  { id: 'boldItalic', name: 'Bold Italic', convert: translate(alphabet(0x1d468, 0x1d482, 0x1d7ce)) },
  { id: 'sansItalic', name: 'Sans Italic', convert: translate(alphabet(0x1d608, 0x1d622, 0x1d7e2)) },
  {
    id: 'italic',
    name: 'Italic',
    convert: translate(alphabet(0x1d434, 0x1d44e, 0x1d7f6, { h: 'ℎ' })),
  },
  { id: 'typewriter', name: 'Typewriter', convert: translate(alphabet(0x1d670, 0x1d68a, 0x1d7f6)) },
  { id: 'sans', name: 'Sans', convert: translate(alphabet(0x1d5a0, 0x1d5ba, 0x1d7e2)) },
  { id: 'strikethrough', name: 'Strikethrough', convert: leadingMark('̶') },
  { id: 'slashed', name: 'Slashed', convert: leadingMark('̷') },
  { id: 'invisibleInk', name: 'Invisible Ink', convert: leadingMark('҉') },
  { id: 'zalgo', name: 'Zalgo', convert: zalgo },
  { id: 'overUnder', name: 'Over & Under', convert: trailingMark('͟͞') },
  { id: 'doubleUnderline', name: 'Double Underline', convert: trailingMark('͇') },
  { id: 'underline', name: 'Underline', convert: trailingMark('͟') },
  {
    id: 'superscript',
    name: 'Superscript',
    convert: translate(
      glyphs(
        'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾǫᴿˢᵀᵁⱽᵂˣʸᶻ',
        'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᵠʳˢᵗᵘᵛʷˣʸᶻ',
        '⁰¹²³⁴⁵⁶⁷⁸⁹'
      )
    ),
  },
];

// Extras beyond the shared set. Every one of these is a plain single-code-point
// swap from a long established Unicode block — no combining marks and no emoji
// sequences — which is the kind Instagram leaves alone.
const EXTRA_STYLES: Omit<FontStyle, 'group'>[] = [
  { id: 'wide', name: 'Wide', convert: fullwidth },
  {
    id: 'carved',
    name: 'Carved',
    convert: translate(
      glyphs('ᗩᗷᑕᗪᗴᖴᘜᕼᓰᒍᛕᒪᗰᑎᗝᑭᑫᖇᔕᖶᑌᐯᗯ᙭ᖻᘔ', 'ᗩᗷᑕᗪᗴᖴᘜᕼᓰᒍᛕᒪᗰᑎᗝᑭᑫᖇᔕᖶᑌᐯᗯ᙭ᖻᘔ')
    ),
  },
  {
    id: 'manga',
    name: 'Manga',
    convert: translate(glyphs('卂乃匚刀乇千厶卄工丁长乚从几ㄖ卩㔿尺丂丅凵ᐯ山乂丫乙', '卂乃匚刀乇千厶卄工丁长乚从几ㄖ卩㔿尺丂丅凵ᐯ山乂丫乙')),
  },
  {
    id: 'currency',
    name: 'Currency',
    convert: translate(glyphs('₳฿₵ĐɆ₣₲ĦłJ₭Ⱡ₥₦Ø₱QɌ₴₮ɄV₩ӾɎⱫ', '₳฿₵ĐɆ₣₲ĦłJ₭Ⱡ₥₦Ø₱QɌ₴₮ɄV₩ӾɎⱫ')),
  },
  {
    id: 'cyrillic',
    name: 'Faux Cyrillic',
    convert: translate(glyphs('АВСԀЕFGНІЈКLМИОРQЯЅТЦVШХУZ', 'авсԁеfgніјкlмиорqяѕтцvшхуz')),
  },
  {
    id: 'greek',
    name: 'Faux Greek',
    convert: translate(glyphs('ΑΒΣΔΕΦΓΗΙΞΚΛΜΝΟΠΘΡΣΤΥΩΨΧƔΖ', 'αβςδεφγηιξκλμνοπθρστυωψχɣζ')),
  },
  {
    id: 'squiggle',
    name: 'Squiggle',
    convert: translate(glyphs('ค๒ς๔єŦɠђเʝкl๓ภ๏ρợгรՇยνฬжყչ', 'ค๒ς๔єŦɠђเʝкl๓ภ๏ρợгรՇยνฬжყչ')),
  },
  {
    id: 'runic',
    name: 'Runic',
    convert: translate(glyphs('ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᛩᚱᛊᛏᚢᚡᚹᛪᛦᛉ', 'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᛩᚱᛊᛏᚢᚡᚹᛪᛦᛉ')),
  },
  {
    id: 'dotted',
    name: 'Dotted',
    convert: translate(glyphs('ȦḂĊḊĖḞĠḢİJḲĿṀṄȮṖQṘṠṪUṾẆẊẎŻ', 'ȧḃċḋėḟġḣıjḳŀṁṅȯṗqṙṡṫuṿẇẋẏż')),
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized',
    convert: translate({
      ...alphabet(0x249c, 0x249c),
      ...digitsOnly('0⑴⑵⑶⑷⑸⑹⑺⑻⑼'),
    }),
  },
  {
    id: 'subscript',
    name: 'Subscript',
    convert: translate(glyphs('ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz', 'ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz', '₀₁₂₃₄₅₆₇₈₉')),
  },
  {
    id: 'spaced',
    name: 'Spaced Out',
    convert: (text) =>
      text
        .split(' ')
        .map((word) => Array.from(word).join(' '))
        .join('   '),
  },
  { id: 'hearts', name: 'Hearts', convert: separated('♡') },
  { id: 'stars', name: 'Stars', convert: separated('★') },
  { id: 'sparkles', name: 'Sparkles', convert: separated('✧') },
  { id: 'flowers', name: 'Flowers', convert: separated('✿') },
];

export const fontStyles: FontStyle[] = [
  ...CLASSIC_STYLES.map((s) => ({ ...s, group: 'classic' as const })),
  ...EXTRA_STYLES.map((s) => ({ ...s, group: 'extra' as const })),
];
