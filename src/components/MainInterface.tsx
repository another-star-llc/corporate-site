import { Component, useState, useCallback, useEffect, useRef, lazy, Suspense, type MouseEvent, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChicWindow } from './ChicWindow';
import { getWindowContent } from './WindowContents';
import { companyPathForWindow } from '../data/companyPages';
import { featuredNews, formatNewsDate, newsItems } from '../data/news';
import { useHeroFadeProgress, useScrollLock } from '../hooks';
import {
  Target,
  Users,
  UserCog,
  Shield,
  Mail,
  Menu,
  X,
  ExternalLink,
  type LucideIcon
} from 'lucide-react';

interface WindowState {
  id: string;
  title: string;
  content: ReactNode;
  icon: LucideIcon;
  position: { x: number; y: number };
  zIndex: number;
}

type FocusPlanetSide = 'left' | 'right' | null;

// 3D 表示（three.js、約 490KB）は別チャンクに分け、ホームの初回読み込みから外す。
// 読み込みはこのモジュールの評価時に始め、マウントまでの待ち時間を減らす。
// 失敗した場合は、lazy の中でもう一度 import する（先に始めた読み込みの失敗を使い回さない）。
const loadSpaceBackground = () => import('./SpaceBackground');
const preloadedSpaceBackground = typeof window === 'undefined' ? undefined : loadSpaceBackground();
preloadedSpaceBackground?.catch(() => {});
const SpaceBackground = lazy(() =>
  (preloadedSpaceBackground ?? Promise.reject())
    .catch(loadSpaceBackground)
    .then((m) => ({ default: m.SpaceBackground })),
);

// 3D の読み込みに失敗しても（回線不良、デプロイ直後の古いファイルなど）、
// ホームのメニュー・本文は表示したままにし、3D だけを出さない。
class SpaceBackgroundBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// メニューは /about などへの通常のリンクとして出し（クローラ・新規タブ用）、
// 修飾キーなしのクリックだけ従来どおりモーダルで開く。
function isModifiedClick(e: MouseEvent<HTMLAnchorElement>) {
  return e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
}

export function MainInterface() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [highestZIndex, setHighestZIndex] = useState(100);
  const [focusPlanetId, setFocusPlanetId] = useState<string | null>(null);
  const [focusPlanetSide, setFocusPlanetSide] = useState<FocusPlanetSide>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const newsHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasOpenWindow = windows.length > 0;
  const heroFadeProgress = useHeroFadeProgress(144);
  const heroOpacity = hasOpenWindow ? 0 : 1 - heroFadeProgress;
  const overlayOpacity = heroFadeProgress * 0.8;

  useScrollLock(hasOpenWindow);

  // prerender とハイドレーション直後は 3D を描かず、マウント後に差し込む。
  // サーバーの HTML とクライアントの初回描画を一致させるため（どちらも黒背景のみ）。
  const [canRenderSpace, setCanRenderSpace] = useState(false);
  useEffect(() => setCanRenderSpace(true), []);

  const scrollToNews = () => {
    setWindows([]);
    setFocusPlanetId(null);
    setFocusPlanetSide(null);
    setIsMobileMenuOpen(false);

    requestAnimationFrame(() => {
      const heading = newsHeadingRef.current;

      if (window.innerWidth < 768 && heading) {
        const headingRect = heading.getBoundingClientRect();
        const headerOffset = 40;
        const targetTop = window.scrollY
          + headingRect.top
          - ((window.innerHeight - headerOffset - headingRect.height) / 2);

        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        return;
      }

      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    });
  };

  const menuItems = [
    { id: 'about', label: 'ABOUT', icon: Target },
    { id: 'systems', label: 'SYSTEMS', icon: UserCog },
    { id: 'people', label: 'MEMBERS', icon: Users },
    { id: 'contact', label: 'CONTACT', icon: Mail },
    { id: 'mission', label: 'MISSION', icon: Shield },
  ];

  const defaultPlanetSides: Record<string, Exclude<FocusPlanetSide, null>> = {
    about: 'right',
    people: 'right',
    contact: 'right',
    systems: 'left',
    mission: 'left',
  };

  const openWindow = useCallback((itemId: string, clickPos?: { x: number; y: number }) => {
    const item = menuItems.find(m => m.id === itemId);
    if (!item) return;

    const newWindow: WindowState = {
      id: `${itemId}-${Date.now()}`,
      title: item.label,
      content: getWindowContent(itemId),
      icon: item.icon,
      position: { x: 0, y: 0 },
      zIndex: highestZIndex + 1,
    };

    if (clickPos) {
      setFocusPlanetSide(clickPos.x < window.innerWidth / 2 ? 'left' : 'right');
    } else {
      setFocusPlanetSide(defaultPlanetSides[itemId] ?? 'right');
    }

    setWindows([newWindow]);
    setHighestZIndex(highestZIndex + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [defaultPlanetSides, highestZIndex, menuItems]);

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
    setFocusPlanetId(null);
    setFocusPlanetSide(null);
  };

  const bringToFront = (id: string) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, zIndex: highestZIndex + 1 } : w
    ));
    setHighestZIndex(highestZIndex + 1);
  };

  const updateWindowPosition = (id: string, position: { x: number; y: number }) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, position } : w
    ));
  };

  const handleNavClick = useCallback((itemId: string) => {
    setFocusPlanetId(itemId);
    setFocusPlanetSide(defaultPlanetSides[itemId] ?? 'right');
    openWindow(itemId);
  }, [defaultPlanetSides, openWindow]);

  return (
    <motion.div
      className="relative min-h-[100svh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {canRenderSpace && (
        <SpaceBackgroundBoundary>
          <Suspense fallback={null}>
            <SpaceBackground
              onPlanetClick={(id, screenPos) => { setFocusPlanetId(id); openWindow(id, screenPos); }}
              onPlanetHover={() => {}}
              onEmptyClick={() => { setFocusPlanetId(null); setFocusPlanetSide(null); setWindows([]); }}
              focusPlanetId={focusPlanetId}
              focusPlanetSide={focusPlanetSide}
            />
          </Suspense>
        </SpaceBackgroundBoundary>
      )}

      {/* ヘッダーナビゲーション */}
      <header className="fixed top-0 left-0 right-0 z-[1000]">
        {/* スクロールしたら、下の NEWS 欄の文字が会社名やメニューに透けて重ならないよう背景を敷く。
            最初の画面（地球とメッセージ）では透明のままにする。
            header 自体に backdrop-filter をかけると、中のメニュー外クリック用の fixed 要素が
            header の範囲に閉じ込められるため、背景は別の要素にする */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 border-b backdrop-blur-xl transition-[background-color,border-color,opacity] duration-300 ${
            isMobileMenuOpen
              ? 'bg-black/90 border-transparent opacity-100'
              : heroFadeProgress > 0.05
                ? 'bg-black/70 border-white/10 opacity-100'
                : 'bg-transparent border-transparent opacity-0'
          }`}
        />
        <nav className="flex items-center justify-between px-10 py-6">
          <div className="text-white font-light tracking-[0.2em] text-base select-none">
            Another Star
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a
              href="/product"
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-cyan-300 hover:text-cyan-100"
            >
              PRODUCT
            </a>
            <a
              href="/blog/"
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-300 hover:text-blue-100"
            >
              BLOG
            </a>
            {menuItems.map(item => (
              <a
                key={item.id}
                href={companyPathForWindow(item.id)}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`text-xs tracking-[0.15em] uppercase transition-colors duration-200 ${
                  focusPlanetId === item.id
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={scrollToNews}
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-400 hover:text-blue-200 relative"
            >
              NEWS
              <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            </button>
          </div>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
            aria-label="メニューを開く"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
            <motion.div
              className="fixed inset-0 z-[-1]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden relative isolate flex flex-col items-start gap-4 px-10 pb-6 bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            >
              <a
                href="/product"
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-cyan-300 hover:text-cyan-100"
              >
                PRODUCT
              </a>
              <a
                href="/blog/"
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-300 hover:text-blue-100"
              >
                BLOG
              </a>
              {menuItems.map(item => (
                <a
                  key={item.id}
                  href={companyPathForWindow(item.id)}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    handleNavClick(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-xs tracking-[0.15em] uppercase transition-colors duration-200 ${
                    focusPlanetId === item.id
                      ? 'text-white'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={scrollToNews}
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-400 hover:text-blue-200 relative"
              >
                NEWS
                </button>
            </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* ヒーローテキスト */}
      <div
        className="fixed bottom-[28svh] left-0 right-0 z-30 text-center pointer-events-none select-none"
        style={{ opacity: heroOpacity }}
      >
        <h1 className="text-4xl md:text-5xl text-white font-light leading-tight tracking-wide">
          AIエージェントが信頼でつながる<br />世界をつくる。
        </h1>
        <p className="text-gray-400 mt-5 text-sm tracking-[0.15em]">
          Becoming the next stellar force for safe, sustainable AI.
        </p>
      </div>

      {/* 最初の画面のお知らせバー。メッセージと一緒にスクロールで消える。
          消えたあとも固定で残るので、下の NEWS 欄のクリックを奪わないよう、薄くなったら押せなくする */}
      <div
        className="fixed bottom-[6svh] left-0 right-0 z-30 px-4"
        style={{ opacity: heroOpacity, pointerEvents: heroOpacity > 0.5 ? 'auto' : 'none' }}
        aria-hidden={heroOpacity === 0 || undefined}
      >
        <button
          type="button"
          onClick={scrollToNews}
          tabIndex={heroOpacity > 0.5 ? undefined : -1}
          className="group mx-auto flex w-full max-w-2xl items-center gap-4 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 text-left backdrop-blur-md transition-colors hover:border-blue-400/40 hover:bg-black/60"
        >
          {/* スマホでは幅が足りないので、ラベルを上の行に出し、タイトルは短い版にする */}
          <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="relative shrink-0 self-start text-[10px] tracking-[0.2em] text-blue-400 sm:self-auto">
              NEWS
              <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            </span>
            <span className="min-w-0 flex-1 space-y-1">
              {[featuredNews, ...newsItems.slice(0, 1)].map((item) => (
                <span key={item.url} className="flex items-baseline gap-3 text-xs">
                  <time dateTime={item.date} className="shrink-0 tracking-widest font-light text-gray-500">
                    {formatNewsDate(item.date)}
                  </time>
                  <span className="truncate font-light text-gray-200 transition-colors group-hover:text-blue-200">
                    <span className="sm:hidden">{item.shortTitle ?? item.title}</span>
                    <span className="hidden sm:inline">{item.title}</span>
                  </span>
                </span>
              ))}
            </span>
          </span>
        </button>
      </div>

      <div
        aria-hidden
        className="fixed inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(8,14,24,0.04)_0%,rgba(3,7,16,0.14)_32%,rgba(2,4,12,0.42)_62%,rgba(1,2,8,0.82)_100%)]"
        style={{ opacity: overlayOpacity }}
      />

      {/* ウィンドウ */}
      <AnimatePresence>
        {windows.map((w) => (
          <ChicWindow
            key={w.id}
            id={w.id}
            title={w.title}
            icon={w.icon}
            initialPosition={w.position}
            zIndex={w.zIndex}
            onClose={() => closeWindow(w.id)}
            onFocus={() => bringToFront(w.id)}
            onPositionChange={(pos) => updateWindowPosition(w.id, pos)}
          >
            {w.content}
          </ChicWindow>
        ))}
      </AnimatePresence>

      {/* スクロール可能なオーバーレイ */}
      <div
        className="relative z-20 pointer-events-none"
      >
        <div className="relative">
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0)_0vh,rgba(2,6,16,0.08)_38vh,rgba(2,6,16,0.28)_72vh,rgba(0,0,0,0.82)_120vh,rgba(0,0,0,0.96)_100%)]" />

          {/* 最初の画面分のスペーサー */}
          <div className="h-[100svh] pointer-events-none" />

          {/* ニュースセクション */}
          <section id="news" className={`relative px-6 pt-6 pb-8 sm:py-32 transition-opacity duration-300 ${hasOpenWindow ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'}`}>
            <div className="max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 md:p-16 rounded-3xl border border-blue-500/20 bg-[linear-gradient(180deg,rgba(5,10,20,0.72),rgba(2,5,12,0.84))] backdrop-blur-xl overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />

              <div className="relative z-10">
                <div className="text-left">
                  <div className="inline-block px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-[10px] tracking-[0.2em] text-blue-400 mb-6 uppercase">
                    Special Award
                  </div>
                  <h2 ref={newsHeadingRef} className="text-2xl md:text-4xl font-light tracking-wider mb-6 leading-tight text-white">
                    GENIAC-PRIZE <br className="md:hidden" />
                    みらいビジョン賞（特別賞）受賞
                  </h2>
                  <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed mb-8">
                    Another Star合同会社は、経済産業省およびNEDOが主催する「GENIAC（Generative AI Accelerator Challenge）」において、
                    設立わずか8ヶ月で「みらいビジョン賞（特別賞）」を受賞いたしました。
                    急成長するAIエージェントセキュリティ市場において、国産OSSによる安全性確保技術の開発が高く評価されました。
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
                </div>
              </div>
            </motion.div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
