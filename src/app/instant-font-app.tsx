"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

// Font mappings
const charMap = (text: string, getChar: (c: string) => string) => {
  return text.split('').map(getChar).join('');
};

const mappings = {
  bold: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 119743);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119737);
    if (c >= '0' && c <= '9') return String.fromCodePoint(c.charCodeAt(0) + 120734);
    return c;
  },
  italic: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 119795);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119789);
    return c;
  },
  boldItalic: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 119847);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119841);
    return c;
  },
  script: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 119899);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119893);
    return c;
  },
  boldScript: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 119951);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119945);
    return c;
  },
  fraktur: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 120003);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 119997);
    return c;
  },
  boldFraktur: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 120055);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 120049);
    return c;
  },
  doubleStruck: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 120107);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 120101);
    if (c >= '0' && c <= '9') return String.fromCodePoint(c.charCodeAt(0) + 120744);
    return c;
  },
  monospace: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 120367);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 120361);
    if (c >= '0' && c <= '9') return String.fromCodePoint(c.charCodeAt(0) + 120764);
    return c;
  },
  smallCaps: (c: string) => {
    const map: Record<string, string> = {
      'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ғ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ',
      'j': 'ᴊ', 'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ',
      's': 's', 't': 'ᴛ', 'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ', 'z': 'ᴢ'
    };
    return map[c] || c;
  },
  circled: (c: string) => {
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(c.charCodeAt(0) + 9333);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(c.charCodeAt(0) + 9359);
    if (c >= '1' && c <= '9') return String.fromCodePoint(c.charCodeAt(0) + 9263);
    if (c === '0') return '⓪';
    return c;
  }
};

const fontStyles = [
  { id: 'bold', name: 'Bold', mapper: mappings.bold },
  { id: 'italic', name: 'Italic', mapper: mappings.italic },
  { id: 'boldItalic', name: 'Bold Italic', mapper: mappings.boldItalic },
  { id: 'script', name: 'Script', mapper: mappings.script },
  { id: 'boldScript', name: 'Bold Script', mapper: mappings.boldScript },
  { id: 'fraktur', name: 'Fraktur (Gothic)', mapper: mappings.fraktur },
  { id: 'boldFraktur', name: 'Bold Fraktur', mapper: mappings.boldFraktur },
  { id: 'doubleStruck', name: 'Double Struck', mapper: mappings.doubleStruck },
  { id: 'monospace', name: 'Monospace', mapper: mappings.monospace },
  { id: 'smallCaps', name: 'Small Caps', mapper: mappings.smallCaps },
  { id: 'circled', name: 'Circled', mapper: mappings.circled }
];

export default function InstantFontApp() {
  const [text, setText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (convertedText: string, id: string) => {
    if (!convertedText) return;
    navigator.clipboard.writeText(convertedText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="min-h-screen flex flex-col px-4 pt-32 pb-24 md:py-32 items-center text-white" dir="ltr">
      <div className="w-full max-w-4xl space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-[#FF8800]">Instant Font</h1>
          <p className="text-white/50 text-sm md:text-base tracking-widest uppercase">Generate aesthetic text for Instagram & Social Media</p>
        </div>

        <div className="bg-[#121212] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your text here..."
            className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-6 text-lg outline-none focus:border-[#FF8800] transition-all resize-none placeholder:text-white/20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fontStyles.map((style) => {
            const convertedText = charMap(text, style.mapper);
            return (
              <div
                key={style.id}
                onClick={() => handleCopy(convertedText || style.name, style.id)}
                className="group relative bg-[#121212] border border-white/5 hover:border-[#FF8800]/50 rounded-2xl p-6 flex flex-col justify-center cursor-pointer transition-all overflow-hidden min-h-[100px]"
              >
                <div className="absolute inset-0 bg-[#FF8800]/0 group-hover:bg-[#FF8800]/5 transition-colors" />
                <span className="text-[#FF8800]/50 text-xs font-bold tracking-widest uppercase mb-2 block">{style.name}</span>
                <span className="text-xl md:text-2xl font-light text-white break-words" style={{ fontFamily: 'sans-serif' }}>
                  {convertedText || style.name}
                </span>
                
                <button className="absolute right-6 top-1/2 -translate-y-1/2 p-2 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  {copiedId === style.id ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-white/50 group-hover:text-white" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}