'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, RotateCcw, Star } from 'lucide-react';
import { fontStyles, type FontStyle } from './font-styles';
import { UnicornFrame } from './components/UnicornFrame';

const SAMPLE_TEXT = 'New Single Out Now';
const FAV_KEY = 'devee_instant_font_favs_v2';

/** In-app browsers (Instagram, TikTok) often block the async clipboard API. */
async function writeToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // fallback below
  }
  try {
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

type FilterTab = 'all' | 'classic' | 'extra' | 'favorites';

export default function InstantFontApp() {
  const [text, setText] = useState('');
  const [isWorkspace, setIsWorkspace] = useState(false);
  const [tab, setTab] = useState<FilterTab>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const workspaceInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAV_KEY);
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  const enterWorkspace = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsWorkspace(true);
    setTimeout(() => workspaceInputRef.current?.focus(), 60);
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const displaySource = text.trim() || SAMPLE_TEXT;

  const visibleStyles = useMemo(() => {
    if (tab === 'classic') return fontStyles.filter((s) => s.group === 'classic');
    if (tab === 'extra') return fontStyles.filter((s) => s.group === 'extra');
    if (tab === 'favorites') return fontStyles.filter((s) => favorites.includes(s.id));
    return fontStyles;
  }, [tab, favorites]);

  const handleCopyStyle = async (style: FontStyle) => {
    const output = style.convert(displaySource);
    const ok = await writeToClipboard(output);
    if (!ok) return;
    setCopiedId(style.id);
    setTimeout(() => {
      setCopiedId((cur) => (cur === style.id ? null : cur));
    }, 1600);
  };

  return (
    <div
      className="relative z-10 h-[100dvh] bg-black text-[#f4f4f6] flex flex-col overflow-hidden"
      dir="ltr"
    >
      <section
        aria-label="Instant Font Unicode Typography Studio"
        className="h-[100dvh] w-full flex flex-col pt-[72px] px-3 pb-3 sm:px-5 sm:pb-5"
      >
        <div className="relative flex-1 w-full rounded-[6px] bg-[#040407] overflow-hidden flex flex-col">
          <UnicornFrame mode={isWorkspace ? 'editor' : 'hero'} />

          {!isWorkspace ? (
            /* ─────────────── HERO STATE (exact match to all 6 sibling tools) ─────────────── */
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-sm.webp"
                alt="Instant Font"
                width={48}
                height={48}
                decoding="async"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover mb-4 select-none"
              />

              <h1 className="text-[32px] sm:text-[50px] md:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-white">
                Instant{' '}
                <span className="font-editorial font-normal text-[38px] sm:text-[56px] md:text-[64px] tracking-normal text-blue-50">
                  Font
                </span>
              </h1>

              <p className="mt-2.5 text-[12px] sm:text-[14px] text-white/45 max-w-[290px] sm:max-w-[380px] leading-snug">
                Copy-paste fonts for IG &amp; TikTok.
              </p>

              {/* Clean architectural prompt bar + flat Go button */}
              <form
                onSubmit={enterWorkspace}
                className="mt-6 w-full max-w-[268px] sm:max-w-[400px] flex items-center gap-1 p-1 sm:p-1.5 rounded-[6px] bg-[#0b0b0f]/95 border border-white/[0.12] focus-within:border-blue-400/55 transition-colors"
              >
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type your text…"
                  aria-label="Type text to style"
                  className="flex-1 min-w-0 bg-transparent px-2.5 sm:px-3 py-1.5 sm:py-2 text-[13px] sm:text-[14px] text-white placeholder:text-white/30 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-[4px] bg-gradient-to-b from-[#60a5fa] to-[#2563eb] hover:from-[#93c5fd] hover:to-[#3b82f6] border border-blue-200/35 text-white text-[12px] sm:text-[12.5px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_0_rgba(0,0,0,0.45)] active:translate-y-[1px] transition-all duration-150 cursor-pointer shrink-0 flex items-center gap-1"
                >
                  Go
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[1px]" />
                </button>
              </form>

              <p className="mt-3.5 font-mono text-[9.5px] sm:text-[10px] tracking-[0.12em] uppercase text-white/30">
                IG · TIKTOK · SPOTIFY · X
              </p>
            </div>
          ) : (
            /* ─────────────── ACTIVE WORKSPACE STATE ─────────────── */
            <div className="relative z-10 flex flex-col flex-1 px-6 pt-8 pb-10 sm:px-8 sm:pt-9 sm:pb-11 md:px-12 md:pt-11 md:pb-16 min-h-0 gap-3.5">
              {/* Top Controls Bar (no hero logo — identical rhythm to all sibling tools) */}
              <div className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 flex items-center rounded-[6px] bg-[#0b0b0f]/95 border border-white/[0.12] focus-within:border-blue-400/60 transition-colors min-w-0">
                  <input
                    ref={workspaceInputRef}
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type text — tap any style to copy"
                    aria-label="Text to convert into stylized fonts"
                    className="w-full min-w-0 bg-transparent px-3.5 py-2.5 sm:py-3 text-[13.5px] sm:text-[14.5px] text-white placeholder:text-white/30 focus:outline-none"
                  />
                  {text && (
                    <button
                      type="button"
                      onClick={() => setText('')}
                      aria-label="Clear text"
                      className="mr-2 p-1.5 rounded-[4px] text-white/40 hover:text-white hover:bg-white/[0.06] cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex-1 sm:flex-initial grid grid-cols-4 gap-1 rounded-[5px] bg-[#0b0b0f]/95 border border-white/[0.1] p-1">
                    {(
                      [
                        ['all', 'All'],
                        ['classic', 'Classic'],
                        ['extra', 'More'],
                        ['favorites', `★ ${favorites.length}`],
                      ] as [FilterTab, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTab(key)}
                        className={`px-2 py-1.5 rounded-[4px] font-mono text-[10px] transition-colors cursor-pointer whitespace-nowrap ${
                          tab === key
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-400/40'
                            : 'text-white/45 hover:text-white border border-transparent'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Click-to-Copy Font Grid */}
              <div className="flex-1 overflow-y-auto min-h-0 max-w-4xl w-full mx-auto pr-1">
                {visibleStyles.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-white/35 text-[12px] py-10">
                    No favorite fonts yet — click the star on any style to pin it here.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pb-2">
                    {visibleStyles.map((style) => {
                      const converted = style.convert(displaySource);
                      const isCopied = copiedId === style.id;
                      const isFav = favorites.includes(style.id);

                      return (
                        <div
                          key={style.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => void handleCopyStyle(style)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              void handleCopyStyle(style);
                            }
                          }}
                          className={`group rounded-[6px] p-3.5 border transition-colors cursor-pointer flex flex-col justify-between gap-2.5 select-none ${
                            isCopied
                              ? 'bg-blue-500/20 border-blue-400/60'
                              : 'bg-[#0b0b0f]/90 hover:bg-[#10121a] border-white/[0.09] hover:border-blue-400/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/40 truncate">
                              {style.name}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => toggleFavorite(style.id, e)}
                                aria-label={isFav ? 'Remove favorite' : 'Pin favorite'}
                                className={`p-1 rounded-[3px] transition-colors cursor-pointer ${
                                  isFav
                                    ? 'text-blue-400'
                                    : 'text-white/20 hover:text-white/60'
                                }`}
                              >
                                <Star className={`w-3 h-3 ${isFav ? 'fill-current' : ''}`} />
                              </button>
                              <span
                                className={`font-mono text-[9.5px] flex items-center gap-1 ${
                                  isCopied
                                    ? 'text-blue-300'
                                    : 'text-white/30 group-hover:text-blue-300'
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3" /> Copied
                                  </>
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </span>
                            </div>
                          </div>

                          <div className="text-[16px] sm:text-[17px] text-white leading-snug break-words">
                            {converted}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
