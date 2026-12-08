import { AnimatePresence } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { featuredNews, formatNewsDate, newsItems, newsKey, newsLinkProps } from '../data/news';
import { ContentOverlay, overlayInsetClass } from './ContentOverlay';

interface NewsOverlayProps {
  open: boolean;
  onClose: () => void;
}

// トップでヘッダーの NEWS やお知らせバーを押したときに、画面に重ねて出す NEWS。
// 枠（大きさ・閉じ方・スクロール）はメニューのウィンドウと共通の ContentOverlay。
export function NewsOverlay({ open, onClose }: NewsOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <ContentOverlay
          key="news-overlay"
          title="News"
          labelledBy="news-overlay-heading"
          closeLabel="NEWS を閉じる"
          onClose={onClose}
        >
          <div className={`py-8 md:py-12 ${overlayInsetClass}`}>
            <div className="news-popup-pill mb-6">
              Special Award
            </div>
            <h2
              id="news-overlay-heading"
              className="text-[1.75rem] md:text-[2.625rem] font-extralight tracking-[0.02em] mb-6 leading-tight text-white"
            >
              GENIAC-PRIZE <br />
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
                className="flex items-center gap-2 px-6 py-3 rounded-sm bg-white text-black text-xs tracking-widest font-medium hover:bg-blue-400 transition-colors"
              >
                PRESS RELEASE <ExternalLink size={14} />
              </a>
              <time
                dateTime={featuredNews.date}
                className="flex items-center gap-2 px-6 py-3 rounded-sm border border-white/20 text-xs tracking-widest font-light text-gray-300"
              >
                {formatNewsDate(featuredNews.date)}
              </time>
            </div>

            {newsItems.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-6">
                {/* GENIAC の h2 の小見出しではないので、見出しタグにしない */}
                <p className="news-popup-label mb-2">News</p>
                <ul className="divide-y divide-white/10">
                  {newsItems.map((item) => {
                    // プレスリリースの URL がまだないお知らせは、リンクにせず文字だけ出す
                    const Row = item.url ? 'a' : 'div';
                    return (
                      <li key={newsKey(item)}>
                        <Row
                          {...newsLinkProps(item)}
                          className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                        >
                          <time
                            dateTime={item.date}
                            className="shrink-0 text-xs tracking-widest font-light text-gray-500"
                          >
                            {formatNewsDate(item.date)}
                          </time>
                          <span className={`text-sm md:text-base font-light leading-relaxed text-gray-200 ${item.url ? 'transition-colors group-hover:text-blue-300' : ''}`}>
                            {item.title}
                            {item.url && (
                              <ExternalLink size={13} className="inline-block ml-2 -mt-0.5 text-gray-500 group-hover:text-blue-300" />
                            )}
                          </span>
                        </Row>
                      </li>
                    );
                  })}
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
          </div>
        </ContentOverlay>
      )}
    </AnimatePresence>
  );
}
