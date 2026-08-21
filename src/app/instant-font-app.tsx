"use client";

import { Fragment, useMemo, useState } from "react";
import { Check, ChevronDown, Copy, RotateCcw } from "lucide-react";
import { fontStyles, type FontStyle } from "./font-styles";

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
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);

  const selectedStyle = fontStyles.find((s) => s.id === selectedStyleId) ?? fontStyles[0];
  const convertedText = useMemo(() => selectedStyle.convert(text), [selectedStyle, text]);
  const previewSource = text.trim().slice(0, 12) || PREVIEW_SAMPLE;

  const handleCopy = async () => {
    if (!convertedText) return;
    if (!(await writeToClipboard(convertedText))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /** Picking a style copies it straight away — no second click needed. */
  const selectStyle = async (style: FontStyle) => {
    setSelectedStyleId(style.id);

    if (!text || !(await writeToClipboard(style.convert(text)))) {
      setIsDropdownOpen(false);
      return;
    }

    setCopiedRowId(style.id);
    setCopied(true);
    setTimeout(() => {
      setCopiedRowId(null);
      setIsDropdownOpen(false);
    }, 700);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearText = () => {
    setText("");
    setSelectedStyleId(fontStyles[0].id);
    setIsDropdownOpen(false);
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
          <div className="flex flex-col items-center gap-6">

            {/* Input — stays mounted so typing is never interrupted */}
            <div className="w-full">
              <label className="mb-2 block px-1 text-[9px] font-bold uppercase tracking-[0.3em] text-white/25">
                Your Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={2}
                autoFocus
                placeholder="Type your text here..."
                className="w-full bg-[#151515] hover:bg-[#3b82f6]/5 border-2 border-dashed border-white/10 hover:border-[#3b82f6]/40 rounded-2xl p-5 text-base outline-none focus:border-[#3b82f6] transition-all duration-500 resize-none text-white text-center min-h-[96px] placeholder:text-gray-600"
              />
            </div>

            {/* Style dropdown — every row previews the typed text in that style */}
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
                <div className="absolute left-0 top-full z-30 mt-2 w-full max-h-72 overflow-y-auto overflow-x-hidden rounded-xl border border-white/10 bg-[#181818] shadow-2xl custom-scrollbar">
                  <p className="sticky top-0 z-10 bg-[#181818] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.25em] text-white/25">
                    {text ? "Tap a style to copy" : "Type some text first"}
                  </p>
                  {fontStyles.map((s, i) => {
                    const isCopied = copiedRowId === s.id;
                    const startsExtras = s.group === "extra" && fontStyles[i - 1]?.group === "classic";
                    return (
                      <Fragment key={s.id}>
                      {startsExtras && (
                        <p className="border-t border-white/5 px-5 pb-2 pt-4 text-[9px] font-bold uppercase tracking-[0.25em] text-white/25">
                          More Styles
                        </p>
                      )}
                      <button
                        onClick={() => selectStyle(s)}
                        className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                          isCopied
                            ? "bg-[#3b82f6]/20 text-[#3b82f6]"
                            : selectedStyleId === s.id
                              ? "text-[#3b82f6] hover:bg-[#3b82f6]/10"
                              : "text-white/60 hover:bg-[#3b82f6]/10"
                        }`}
                      >
                        <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest">{s.name}</span>
                        <span className="flex min-w-0 flex-1 items-center justify-end gap-3">
                          <span className="truncate text-right text-sm text-white/70">{s.convert(previewSource)}</span>
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#3b82f6]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 shrink-0 text-white/25" />
                          )}
                        </span>
                      </button>
                      </Fragment>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Result */}
            <div className="w-full min-h-[110px] bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-center text-center">
              {text ? (
                <span className="text-xl md:text-2xl font-normal text-white break-all drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  {convertedText}
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
                  Your styled text appears here
                </span>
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

            <button
              onClick={clearText}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
            >
              <RotateCcw className="h-3 w-3 text-[#3b82f6] group-hover:rotate-[-45deg] transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Clear</span>
            </button>

          </div>
        </div>
      </main>
    </div>
  );
}
