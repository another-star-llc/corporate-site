// トップページのお知らせ。
// - featuredNews: GENIAC-PRIZE 受賞。いちばん伝えたい実績なので、NEWS 欄では本文つきの
//   大きなカードで出し（本文は MainInterface.tsx）、最初の画面のお知らせバーでも先頭に出す。
// - newsItems: それ以外のお知らせ。新しいものを配列の先頭に足す。NEWS 欄ではカードの下に
//   全件並べ、お知らせバーには先頭の1件だけ出す。

export interface NewsItem {
  /** プレスリリースの公開日。YYYY-MM-DD で書く（例: 2026-11-12）。<time> の dateTime にそのまま入る */
  date: string;
  title: string;
  /** スマホのお知らせバーに出す短いタイトル。全角15文字ほどに収める。なければ title を省略して出す */
  shortTitle?: string;
  url: string;
}

/** 2026-11-12 → 2026.11.12（GENIAC-PRIZE のカードの日付と同じ表記） */
export function formatNewsDate(date: string): string {
  return date.replace(/-/g, '.');
}

export const featuredNews: NewsItem = {
  date: '2026-03-24',
  title: 'GENIAC-PRIZE みらいビジョン賞（特別賞）を受賞しました',
  shortTitle: 'GENIAC-PRIZE 特別賞を受賞',
  url: 'https://prtimes.jp/main/html/rd/p/000000002.000180278.html',
};

export const newsItems: NewsItem[] = [
  {
    date: '2026-11-12',
    title: '「セキュアエージェント仲介・管理システム」に関する特許3件を出願しました',
    shortTitle: '特許3件を出願しました',
    url: 'https://prtimes.jp/main/html/rd/p/000000003.000180278.html',
  },
];
