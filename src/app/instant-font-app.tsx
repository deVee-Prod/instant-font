"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, Copy, RotateCcw, Type } from "lucide-react";
import { fontStyles } from "./font-styles";

const PREVIEW_SAMPLE = "Abc 123";

/** In-app browsers (Instagram, TikTok) often block the async clipboard API. */
async function writeToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // fall through to the legacy path
  }
  try {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.setAttribute("readonly", "");
    helper.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

export default function InstantFontApp() {
  const [text, setText] = useState("");
  const [selectedStyleId, setSelectedStyleId] = useState(fontStyles[0].id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedStyle = fontStyles.find((s) => s.id === selectedStyleId) ?? fontStyles[0];
  const convertedText = useMemo(() => selectedStyle.convert(text), [selectedStyle, text]);
  const previewSource = text.trim().slice(0, 10) || PREVIEW_SAMPLE;

  const handleCopy = async () => {
    if (!convertedText) return;
    if (!(await writeToClipboard(convertedText))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearText = () => {
    setText("");
    setSelectedStyleId(fontStyles[0].id);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans" dir="ltr">

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#3b82f6]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-[#3b82f6]/5 rounded-full blur-[100px]" />
      </div>

      <header className="w-full relative z-20 flex flex-col items-center shrink-0 mt-8 mb-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Instant Font" className="w-[100px] h-[100px] mb-2 object-contain" />
        <h1 className="text-[10px] font-bold tracking-[0.5em] uppercase text-white/60">Instant Font</h1>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-xl bg-white/[0.03] backdrop-blur-3xl rounded-[2.5rem] p-6 md:p-10 border border-white/5 shadow-2xl relative z-20">
          <div className="flex flex-col items-center gap-6 md:gap-8">

            <div className="flex flex-col items-center justify-center w-full">
              {text ? (
                <div className="flex flex-col items-center w-full">
                  <div className="w-full min-h-[120px] bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-center text-center">
                    <span className="text-xl md:text-2xl font-normal text-white break-all drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                      {convertedText}
                    </span>
                  </div>

                  <button
                    onClick={clearText}
                    className="mt-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                  >
                    <RotateCcw className="h-3 w-3 text-[#3b82f6] group-hover:rotate-[-45deg] transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Clear</span>
                  </button>
                </div>
              ) : (
                <div className="relative w-full group">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your text here..."
                    className="w-full bg-[#151515] hover:bg-[#3b82f6]/5 border-2 border-dashed border-white/10 hover:border-[#3b82f6]/40 rounded-2xl p-8 md:p-12 text-sm outline-none focus:border-[#3b82f6] transition-all duration-500 resize-none placeholder:text-transparent text-white text-center min-h-[180px] z-20 relative"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-all duration-500">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center transition-all bg-[#151515] group-hover:scale-105 mb-4">
                      <Type className="w-8 h-8 text-[#3b82f6]" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 text-center leading-relaxed">
                      Type text to convert
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="h-px w-full bg-white/5" />

            {/* Font style dropdown */}
            <div className="relative w-full">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex w-full items-center justify-between rounded-xl bg-white/5 px-5 py-4 text-[11px] font-bold uppercase tracking-widest transition-colors hover:bg-white/10"
              >
                <span className="text-white/40 uppercase">Style</span>
                <div className="flex items-center gap-2">
                  <span className="text-white/80">{selectedStyle.name}</span>
                  <ChevronDown className={`h-4 w-4 text-[#3b82f6] transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 bottom-full z-30 mb-2 w-full max-h-64 overflow-y-auto overflow-x-hidden rounded-xl border border-white/10 bg-[#181818] shadow-2xl custom-scrollbar">
                  {fontStyles.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setSelectedStyleId(s.id); setIsDropdownOpen(false); }}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#3b82f6]/10 ${
                        selectedStyleId === s.id ? "text-[#3b82f6]" : "text-white/60"
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest shrink-0">{s.name}</span>
                      <span className="text-sm text-white/70 truncate text-right" dir="ltr">
                        {s.convert(previewSource)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handleCopy}
              disabled={!text}
              className="w-full group relative overflow-hidden rounded-xl bg-[#3b82f6] py-5 text-xs font-black uppercase tracking-[0.2em] text-white transition-all hover:brightness-110 disabled:opacity-30 disabled:grayscale"
            >
              <div className="flex items-center justify-center gap-2">
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied to Clipboard!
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
