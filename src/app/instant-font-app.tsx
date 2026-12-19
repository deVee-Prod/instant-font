'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Star } from 'lucide-react';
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
  const [tab, setTab] = useState<FilterTab>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAV_KEY);
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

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
      className="relative z-10 min-h-[100dvh] bg-black text-[#f4f4f6] flex flex-col"
      dir="ltr"
    >
      <section
        aria-label="Instant Font Unicode Typography Studio"
        className="h-[100dvh] min-h-[620px] w-full flex flex-col pt-[72px] px-3 pb-3 sm:px-5 sm:pb-5"
      >
        <div className="relative flex-1 w-full rounded-[6px] bg-[#040407] overflow-hidden flex flex-col">
          <UnicornFrame mode={text.trim() ? 'editor' : 'hero'} />

          <div className="relative z-10 flex flex-col flex-1 px-4 py-5 sm:px-5 sm:py-6 md:px-12 md:py-8 min-h-0 gap-3.5 sm:gap-4">
            {/* Compact Icon + Title + Input Bar (Option 2 — zero badge pill) */}
            <div className="max-w-4xl w-full mx-auto space-y-3">
              <div className="flex flex-col items-center text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-sm.webp"
                  alt="Instant Font"
                  width={44}
                  height={44}
                  decoding="async"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover mb-2.5 select-none"
                />
                <h1 className="text-[26px] sm:text-[36px] font-medium tracking-[-0.03em] leading-[1.06] text-white">
                  Instant{' '}
                  <span className="font-editorial font-normal text-[31px] sm:text-[42px] text-blue-50">
                    Font
                  </span>
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                {/* Crisp Sharp Input Box */}
                <div className="relative flex-1 flex items-center rounded-[6px] bg-[#0b0b0f]/95 border border-white/[0.12] focus-within:border-blue-400/60 transition-colors min-w-0">
                  <input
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

                {/* Filter Tabs */}
                <div className="grid grid-cols-4 gap-1 rounded-[5px] bg-[#0b0b0f]/95 border border-white/[0.1] p-1 shrink-0">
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
                                isCopied ? 'text-blue-300' : 'text-white/30 group-hover:text-blue-300'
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
        </div>
      </section>

      {/* Discreet Below-the-Fold SEO Strip */}
      <footer className="w-full bg-black border-t border-white/[0.07] px-6 py-14 sm:px-10">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-[6px] bg-[#060609] border border-white/[0.08]">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400/90 mb-2">
                01 · Live Grid Preview
              </div>
              <h2 className="text-[15px] font-medium text-white mb-1.5">
                Compare Every Style Instantly
              </h2>
              <p className="text-[12px] text-white/45 leading-relaxed">
                See your Instagram bio, TikTok caption, or track title rendered across all Unicode fonts simultaneously — tap once to copy straight to clipboard.
              </p>
            </div>
            <div className="p-5 rounded-[6px] bg-[#060609] border border-white/[0.08]">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400/90 mb-2">
                02 · Works Everywhere
              </div>
              <h2 className="text-[15px] font-medium text-white mb-1.5">
                Instagram, TikTok, X &amp; Spotify
              </h2>
              <p className="text-[12px] text-white/45 leading-relaxed">
                Built with pure Unicode glyphs and an in-app browser clipboard fallback so copy-paste works smoothly inside Instagram and TikTok mobile browsers.
              </p>
            </div>
            <div className="p-5 rounded-[6px] bg-[#060609] border border-white/[0.08]">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-400/90 mb-2">
                03 · Save Favorites
              </div>
              <h2 className="text-[15px] font-medium text-white mb-1.5">
                Pin Your Artist Brand Fonts
              </h2>
              <p className="text-[12px] text-white/45 leading-relaxed">
                Star your go-to styles so your artist branding stays consistent across every release announcement, story, and caption.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/35">
            <span>Instant Font — Free Aesthetic Unicode Font Generator by deVee Studio</span>
            <a
              href="https://www.devee-music.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 hover:text-blue-400 transition-colors"
            >
              More Free Tools at devee-music.com →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
