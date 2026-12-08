import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface ContentOverlayProps {
  // 上の帯に出す名前（例：MEMBERS）。見出しの id がないときは、ダイアログの名前にもなる
  title: string;
  // 上の帯で名前の前に出す番号（例：03）。メニューの並び順
  index?: string;
  // 本文の見出しの id。あれば、ダイアログの名前はその見出しになる
  labelledBy?: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}

// 帯の左右の余白。本文の左端（ChicWindow と NEWS の余白）とそろえる
export const overlayInsetClass = 'px-8 sm:px-10 md:px-[52px]';

// トップでメニュー・惑星・NEWS を押したときに、画面に重ねて出す大きなカード。
// 上の帯に「番号 — 名前」と CLOSE を置き、本文は帯の下でスクロールする。
// カードの外のクリックと Esc でも閉じる。AnimatePresence の中で使う。
export function ContentOverlay({ title, index, labelledBy, closeLabel, onClose, children }: ContentOverlayProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  // 親が描き直すたびに onClose が作り直されても、Esc の登録やフォーカスをやり直さない
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);
    // キーボードで操作している人が、開いたカードの中から読み進められるようにする
    cardRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : title}
      // ヘッダー（z-[1000]）より下に置き、開いている間もメニューを使えるようにする。
      // 後ろの宇宙が少し見えるよう、暗くしすぎない
      className="fixed inset-0 z-[900] bg-black/30 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* 上はヘッダーの高さぶん空け、カードは画面に収まる高さまでにする */}
      <div className="flex h-full items-center px-4 pt-24 pb-6 sm:px-6 sm:pb-10">
        <motion.div
          ref={cardRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="content-overlay-card relative mx-auto flex max-h-full w-full max-w-5xl flex-col overflow-hidden outline-none"
        >
          <div className={`flex shrink-0 items-center justify-between border-b border-white/[0.07] py-5 ${overlayInsetClass}`}>
            <p className="text-[11px] tracking-[0.28em] text-slate-400/80 uppercase">
              {index && <span>{index} — </span>}
              <span className="text-white">{title}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="-mr-2 px-2 py-1 text-[11px] tracking-[0.28em] text-slate-300/80 uppercase transition-colors hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/40"
            >
              Close
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain popup-scroll select-text text-left">
            {children}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
