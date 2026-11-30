// トップページの NEWS 欄で、GENIAC-PRIZE 受賞の大きなカードの下に並べるお知らせ。
// 新しいものを配列の先頭に足す。GENIAC-PRIZE 受賞は本文つきのカードとして
// MainInterface.tsx に直接書いてあるため、ここには入れない。

export interface NewsItem {
  /** プレスリリースの公開日。YYYY-MM-DD で書く（例: 2026-11-12）。<time> の dateTime にそのまま入る */
  date: string;
  title: string;
  url: string;
}

/** 2026-11-12 → 2026.11.12（GENIAC-PRIZE のカードの日付と同じ表記） */
export function formatNewsDate(date: string): string {
  return date.replace(/-/g, '.');
}

export const newsItems: NewsItem[] = [
  {
    date: '2026-11-12',
    title: '「セキュアエージェント仲介・管理システム」に関する特許3件を出願しました',
    url: 'https://prtimes.jp/main/html/rd/p/000000003.000180278.html',
  },
];
