import { useEffect, useState } from 'react';

function getFadeProgress(distance: number) {
  if (typeof window === 'undefined') {
    return 0;
  }

  return Math.min(window.scrollY / distance, 1);
}

export function useHeroFadeProgress(distance = 180) {
  // prerender の HTML はスクロール 0 の状態なので、ハイドレーションでは 0 から始めて
  // マウント後に実際の位置へ合わせる。初回から scrollY を読むと、ページの途中で
  // リロードしたときに HTML と食い違い、消えているはずのお知らせバーが表示・クリック可能のまま残る。
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setProgress(getFadeProgress(distance));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [distance]);

  return progress;
}
