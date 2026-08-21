"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RotateCcw, Search, Type } from "lucide-react";
import { convert, decoStyles, fontStyles } from "./font-styles";

const SAMPLE = "Instant Font";

type Row = { id: string; name: string; text: string };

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
  const [filter, setFilter] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const source = text || SAMPLE;

  const rows = useMemo<Row[]>(() => {
    const fonts = fontStyles.map((s) => ({ id: s.id, name: s.name, text: convert(s, source) }));
    const decos = decoStyles.map((d) => ({ id: d.id, name: d.name, text: d.decorate(source) }));
    const all = [...fonts, ...decos];
    const q = filter.trim().toLowerCase();
    return q ? all.filter((r) => r.name.toLowerCase().includes(q)) : all;
  }, [source, filter]);

  const copy = async (row: Row) => {
    if (!(await writeToClipboard(row.text))) return;
    setCopiedId(row.id);
    setTimeout(() => setCopiedId((c) => (c === row.id ? null : c)), 1600);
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

      <main className="flex-1 flex flex-col items-center p-6 pb-20 relative z-10">
        <div className="w-full max-w-xl bg-white/[0.03] backdrop-blur-3xl rounded-[2.5rem] p-6 md:p-10 border border-white/5 shadow-2xl relative z-20">
          <div className="flex flex-col gap-6">

            {/* INPUT */}
            <div className="relative w-full group">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                placeholder="Type your text here..."
                className="w-full bg-[#151515] hover:bg-[#3b82f6]/5 border-2 border-dashed border-white/10 hover:border-[#3b82f6]/40 rounded-2xl p-6 text-base outline-none focus:border-[#3b82f6] transition-all duration-500 resize-none placeholder:text-transparent text-white text-center min-h-[120px] z-20 relative"
              />
              {!text && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[#151515] group-hover:scale-105 transition-all mb-3">
                    <Type className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Type text to convert
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-white/5 px-4 py-3 focus-within:bg-white/10 transition-colors">
                <Search className="h-3.5 w-3.5 text-[#3b82f6] shrink-0" />
                <input
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="SEARCH STYLE"
                  className="w-full bg-transparent text-[10px] font-bold uppercase tracking-widest text-white/80 outline-none placeholder:text-white/25"
                />
              </div>
              <button
                onClick={() => { setText(""); setFilter(""); }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group shrink-0"
              >
                <RotateCcw className="h-3 w-3 text-[#3b82f6] group-hover:rotate-[-45deg] transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Clear</span>
              </button>
            </div>

            <div className="h-px w-full bg-white/5" />

            {/* RESULTS */}
            <div className="flex flex-col gap-2">
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/25 px-1">
                {rows.length} Styles — Tap To Copy
              </p>

              {rows.map((row) => {
                const isCopied = copiedId === row.id;
                return (
                  <button
                    key={row.id}
                    onClick={() => copy(row)}
                    className={`w-full text-left rounded-2xl border px-5 py-4 transition-all ${
                      isCopied
                        ? "border-[#3b82f6]/50 bg-[#3b82f6]/10"
                        : "border-white/5 bg-white/[0.03] hover:border-[#3b82f6]/30 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/30 mb-1.5">
                          {row.name}
                        </p>
                        <p className={`text-lg leading-relaxed break-words ${text ? "text-white" : "text-white/40"}`}>
                          {row.text}
                        </p>
                      </div>
                      <span className={`shrink-0 flex items-center gap-1.5 rounded-full px-3 py-2 text-[9px] font-bold uppercase tracking-widest transition-colors ${
                        isCopied ? "bg-[#3b82f6] text-white" : "bg-white/5 text-white/50"
                      }`}>
                        {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {isCopied ? "Copied" : "Copy"}
                      </span>
                    </div>
                  </button>
                );
              })}

              {rows.length === 0 && (
                <p className="text-center text-[10px] font-bold uppercase tracking-widest text-white/30 py-10">
                  No style matches that search
                </p>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
