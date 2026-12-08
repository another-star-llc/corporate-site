import type { ReactNode } from 'react';
import { ContentOverlay } from './ContentOverlay';

interface ChicWindowProps {
  title: string;
  // 上の帯で名前の前に出す番号（例：03）
  index?: string;
  children: ReactNode;
  onClose: () => void;
}

// トップでメニューや惑星を押したときに出すウィンドウ（ABOUT / MEMBERS など）。
// 枠（大きさ・閉じ方・スクロール）は NEWS と共通の ContentOverlay。AnimatePresence の中で使う。
// 本文（WindowContents）は左右に 24〜28px の余白を持つので、ここではその差だけ足して帯の左端にそろえる。
export function ChicWindow({ title, index, children, onClose }: ChicWindowProps) {
  return (
    <ContentOverlay title={title} index={index} closeLabel={`${title} を閉じる`} onClose={onClose}>
      <div className="px-2 pt-4 pb-4 sm:px-3 md:px-6 md:pt-8 md:pb-8">{children}</div>
    </ContentOverlay>
  );
}
