import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import { featuredNews, formatNewsDate, newsItems } from '../data/news';

interface NewsOverlayProps {
  open: boolean;
  onClose: () => void;
}

// トップでヘッダーの NEWS やお知らせバーを押したときに、画面に重ねて出す NEWS。
// 中身は長くなるので、重ねた面の中でスクロールできるようにする。
// ✕・カードの外のクリック・Esc で閉じる。
export function NewsOverlay({ open, onClose }: NewsOverlayProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    // キーボードで操作している人が、開いた NEWS の中から読み進められるようにする
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="news-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-overlay-heading"
          // ヘッダー（z-[1000]）より下に置き、開いている間もメニューを使えるようにする
          className="fixed inset-0 z-[900] overflow-y-auto overscroll-contain bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex min-h-full items-center px-4 pt-24 pb-10 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto w-full max-w-5xl p-8 md:p-16 rounded-3xl border border-blue-500/20 bg-[linear-gradient(180deg,rgba(5,10,20,0.92),rgba(2,5,12,0.96))] overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="NEWS を閉じる"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-white/40 hover:text-white md:top-6 md:right-6"
              >
                <X size={18} />
              </button>

              <div className="relative z-10 text-left">
                <div className="inline-block px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-[10px] tracking-[0.2em] text-blue-400 mb-6 uppercase">
                  Special Award
                </div>
                <h2
                  id="news-overlay-heading"
                  className="text-2xl md:text-4xl font-light tracking-wider mb-6 leading-tight text-white"
                >
                  GENIAC-PRIZE <br className="md:hidden" />
                  みらいビジョン賞（特別賞）受賞
                </h2>
                <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed mb-8">
                  {featuredNews.body}
                </p>
                <div className="flex flex-wrap justify-start gap-4">
                  <a
                    href={featuredNews.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs tracking-widest font-medium hover:bg-blue-400 transition-colors"
                  >
                    PRESS RELEASE <ExternalLink size={14} />
                  </a>
                  <time
                    dateTime={featuredNews.date}
                    className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-xs tracking-widest font-light text-gray-300"
                  >
                    {formatNewsDate(featuredNews.date)}
                  </time>
                </div>

                {newsItems.length > 0 && (
                  <div className="mt-10 border-t border-white/10 pt-6">
                    {/* GENIAC の h2 の小見出しではないので、見出しタグにしない */}
                    <p className="text-[10px] tracking-[0.2em] text-blue-400 uppercase mb-2">News</p>
                    <ul className="divide-y divide-white/10">
                      {newsItems.map((item) => (
                        <li key={item.url}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                          >
                            <time
                              dateTime={item.date}
                              className="shrink-0 text-xs tracking-widest font-light text-gray-500"
                            >
                              {formatNewsDate(item.date)}
                            </time>
                            <span className="text-sm md:text-base font-light leading-relaxed text-gray-200 transition-colors group-hover:text-blue-300">
                              {item.title}
                              <ExternalLink size={13} className="inline-block ml-2 -mt-0.5 text-gray-500 group-hover:text-blue-300" />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8 border-t border-white/10 pt-6">
                  <a
                    href="/blog/"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-blue-300 transition-colors hover:text-white"
                  >
                    A2A INSIGHTS を読む <ExternalLink size={14} />
                  </a>
                </div>

                {/* 下までスクロールすると右上の ✕ が見えなくなるので、最後にも閉じるボタンを置く */}
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-xs tracking-widest text-gray-300 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <X size={14} /> 閉じる
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
