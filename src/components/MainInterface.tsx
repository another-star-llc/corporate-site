import { Component, useState, useCallback, useEffect, lazy, Suspense, type MouseEvent, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChicWindow } from './ChicWindow';
import { NewsOverlay } from './NewsOverlay';
import { getWindowContent } from './WindowContents';
import { companyPathForWindow } from '../data/companyPages';
import { featuredNews, formatNewsDate, newsItems } from '../data/news';
import { useScrollLock } from '../hooks';
import {
  Target,
  Users,
  UserCog,
  Shield,
  Mail,
  Menu,
  X,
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

// ヘッダーの NEWS は /news への通常のリンクとして出し（クローラ・新規タブ用）、
// 修飾キーなしのクリックでは NewsOverlay を開く
const newsPath = companyPathForWindow('news');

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
  const [isNewsOpen, setIsNewsOpen] = useState(false);
  const hasOpenWindow = windows.length > 0;
  // ウィンドウか NEWS を開いている間は、メッセージとお知らせバーを隠す
  const isContentOpen = hasOpenWindow || isNewsOpen;

  useScrollLock(isContentOpen);

  // prerender とハイドレーション直後は 3D を描かず、マウント後に差し込む。
  // サーバーの HTML とクライアントの初回描画を一致させるため（どちらも黒背景のみ）。
  const [canRenderSpace, setCanRenderSpace] = useState(false);
  useEffect(() => setCanRenderSpace(true), []);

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

    setIsNewsOpen(false);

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

  // NEWS に対応する惑星はないので、ウィンドウと惑星のフォーカスを外して NEWS だけ開く
  const openNews = useCallback(() => {
    setWindows([]);
    setFocusPlanetId(null);
    setFocusPlanetSide(null);
    setIsMobileMenuOpen(false);
    setIsNewsOpen(true);
  }, []);

  const closeNews = useCallback(() => setIsNewsOpen(false), []);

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
        {/* スマホでメニューを開いたときと NEWS を開いているときは、会社名の行にも背景を敷き、
            後ろの文字（メニュー・NEWS の本文）と重ならないようにする。
            header 自体に backdrop-filter をかけると、中のメニュー外クリック用の fixed 要素が
            header の範囲に閉じ込められるため、背景は別の要素にする */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-black/90 backdrop-blur-xl transition-opacity duration-300 ${
            isMobileMenuOpen || isNewsOpen ? 'opacity-100' : 'opacity-0'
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
            <a
              href={newsPath}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                openNews();
              }}
              className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-400 hover:text-blue-200 relative"
            >
              NEWS
              <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            </a>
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
              <a
                href={newsPath}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  openNews();
                }}
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 text-blue-400 hover:text-blue-200 relative"
              >
                NEWS
              </a>
            </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* ヒーローテキスト */}
      <div
        className="fixed bottom-[28svh] left-0 right-0 z-30 text-center pointer-events-none select-none"
        style={{ opacity: isContentOpen ? 0 : 1 }}
      >
        <h1 className="text-4xl md:text-5xl text-white font-light leading-tight tracking-wide">
          AIエージェントが信頼でつながる<br />世界をつくる。
        </h1>
        <p className="text-gray-400 mt-5 text-sm tracking-[0.15em]">
          Becoming the next stellar force for safe, sustainable AI.
        </p>
      </div>

      {/* お知らせバー。押すと NEWS を開く。ウィンドウや NEWS を開いている間は、メッセージと一緒に隠す */}
      <div
        className={`fixed bottom-[6svh] left-0 right-0 z-30 px-4 transition-opacity duration-300 ${
          isContentOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        aria-hidden={isContentOpen || undefined}
      >
        <button
          type="button"
          onClick={openNews}
          tabIndex={isContentOpen ? -1 : undefined}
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

      <NewsOverlay open={isNewsOpen} onClose={closeNews} />
    </motion.div>
  );
}
