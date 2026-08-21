"use client";

import { useState } from "react";
import { ChevronDown, Copy, Check, Type } from "lucide-react";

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
  const [selectedStyleId, setSelectedStyleId] = useState('bold');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedStyle = fontStyles.find(s => s.id === selectedStyleId) || fontStyles[0];
  const convertedText = charMap(text, selectedStyle.mapper);
  const displayResult = text ? convertedText : charMap("Instagram Font", selectedStyle.mapper);

  const handleCopy = () => {
    if (!convertedText) return;
    navigator.clipboard.writeText(convertedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans" dir="ltr">
      <header className="pt-24 pb-8 flex flex-col items-center relative z-20">
        <img src="/logo.png" alt="Instant Font" className="w-[100px] h-[100px] mb-2 object-contain" />
        <h1 className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/60">Instant Font</h1>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-xl bg-white/[0.03] backdrop-blur-3xl rounded-[2.5rem] p-6 md:p-10 border border-white/5 shadow-2xl relative z-20">
          <div className="flex flex-col items-center gap-6 md:gap-8">
            
            {/* Output Display */}
            <div className="flex flex-col items-center justify-center w-full min-h-[120px]">
              <span className="text-3xl md:text-5xl font-black tracking-tighter text-[#3b82f6] drop-shadow-[0_0_30px_rgba(59,130,246,0.6)] text-center break-all">
                {displayResult}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-white/30 mt-4">Generated Font</span>
            </div>

            <div className="h-px w-full bg-white/5" />

            {/* Font Style Dropdown */}
            <div className="relative w-full">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex w-full items-center justify-between rounded-xl bg-white/5 px-5 py-4 text-[11px] font-bold uppercase tracking-widest transition-colors hover:bg-white/10"
              >
                <span className="text-white/40 uppercase">Font Style</span>
                <div className="flex items-center gap-2">
                  <span className="text-white/80">{selectedStyle.name}</span>
                  <ChevronDown className={`h-4 w-4 text-[#3b82f6] transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 bottom-full z-20 mb-2 w-full max-h-64 overflow-y-auto overflow-x-hidden rounded-xl border border-white/10 bg-[#181818] shadow-2xl custom-scrollbar">
                  {fontStyles.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setSelectedStyleId(s.id); setIsDropdownOpen(false); }}
                      className={`w-full px-5 py-4 text-left text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-[#3b82f6]/10 ${selectedStyleId === s.id ? "text-[#3b82f6]" : "text-white/60"}`}
                    >
                      {s.name} - {charMap("Abc 123", s.mapper)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Text Input */}
            <div className="relative w-full group">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your text here..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-5 text-sm outline-none focus:border-[#3b82f6] transition-all resize-none placeholder:text-white/20 text-white min-h-[100px]"
              />
              {!text && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white/10 group-hover:text-white/20 transition-colors">
                  <Type className="w-12 h-12" />
                </div>
              )}
            </div>

            {/* Action Button */}
            <button
              onClick={handleCopy}
              disabled={!text}
              className="w-full group relative overflow-hidden rounded-xl bg-[#3b82f6] py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:brightness-110 disabled:opacity-30 disabled:grayscale"
            >
              <div className="flex items-center justify-center gap-2">
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Text
                  </>
                )}
              </div>
            </button>

          </div>
        </div>
      </main>
    </div>
  );
}