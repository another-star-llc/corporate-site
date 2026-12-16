// トップページのお知らせ。
// - featuredNews: GENIAC-PRIZE 受賞。いちばん伝えたい実績なので、NEWS（NewsOverlay と /news）では
//   本文つきの大きなカードで一番上に出し、最初の画面のお知らせバーでも先頭に出す。
// - newsItems: それ以外のお知らせ。新しいものを配列の先頭に足す。NEWS ではカードの下に
//   全件並べ、お知らせバーには先頭の1件だけ出す。

export interface NewsItem {
  /** お知らせの日付（プレスリリースがあればその公開日）。YYYY-MM-DD で書く（例: 2026-11-12）。<time> の dateTime にそのまま入る */
  date: string;
  title: string;
  /** スマホのお知らせバーに出す短いタイトル。全角15文字ほどに収める。なければ title を省略して出す */
  shortTitle?: string;
  /** 本文。GENIAC-PRIZE 受賞のように、カードで詳しく出すお知らせだけに書く */
  body?: string;
  /** プレスリリースの URL。まだ公開されていないときは省き、一覧ではリンクなしで出す */
  url?: string;
}

/** 一覧の key。URL がないお知らせもあるので、日付とタイトルで作る */
export function newsKey(item: NewsItem): string {
  return `${item.date}:${item.title}`;
}

/** 一覧の行をリンクにするときの属性。URL がなければ何も付けない */
export function newsLinkProps(item: NewsItem) {
  return item.url ? { href: item.url, target: '_blank', rel: 'noopener noreferrer' } : {};
}

/** 2026-11-12 → 2026.11.12（GENIAC-PRIZE のカードの日付と同じ表記） */
export function formatNewsDate(date: string): string {
  return date.replace(/-/g, '.');
}

export const featuredNews: NewsItem & { url: string } = {
  date: '2026-03-24',
  title: 'GENIAC-PRIZE みらいビジョン賞（特別賞）を受賞しました',
  shortTitle: 'GENIAC-PRIZE 特別賞を受賞',
  // 受賞時（合同会社のとき）の発表文なので、社名は当時のままにする
  body:
    'Another Star合同会社は、経済産業省およびNEDOが主催する「GENIAC（Generative AI Accelerator Challenge）」において、' +
    '設立わずか8ヶ月で「みらいビジョン賞（特別賞）」を受賞いたしました。' +
    '急成長するAIエージェントセキュリティ市場において、国産OSSによる安全性確保技術の開発が高く評価されました。',
  url: 'https://prtimes.jp/main/html/rd/p/000000002.000180278.html',
};

export const newsItems: NewsItem[] = [
  {
    date: '2026-12-01',
    title: 'Another Star株式会社に組織変更しました',
    shortTitle: '株式会社に組織変更しました',
    url: 'https://prtimes.jp/main/html/rd/p/000000004.000180278.html',
  },
  {
    date: '2026-11-12',
    title: '「セキュアエージェント仲介・管理システム」に関する特許3件を出願しました',
    shortTitle: '特許3件を出願しました',
    url: 'https://prtimes.jp/main/html/rd/p/000000003.000180278.html',
  },
];
