import { createContext, useContext, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { featuredNews, formatNewsDate, newsItems, newsKey, newsLinkProps } from '../data/news';

import naoyaYasudaImg from '../assets/naoya_yasuda.png';
import saitoImg from '../assets/saito_shinnnosuke.jpeg';
import hiromatsuImg from '../assets/hiromatsu.png';
import satoKojiImg from '../assets/sato_koji.png';
import kannoImg from '../assets/Kanno.png';

// ─── 共通パーツ ────────────────────────────────────────────────

const bodyTextClass = 'text-[15px] leading-8 text-slate-200/88';
const subTextClass = 'text-sm leading-7 text-slate-300/78';
const cardClass = 'news-popup-card';
const labelClass = 'news-popup-label';

function ContentShell({ children }: { children: ReactNode }) {
  return <div className="px-6 py-6 sm:px-7 sm:py-7">{children}</div>;
}

// モーダルでは h2、単独ページ（/about など）では h1 として出す。見た目は同じ。
export const ContentHeadingLevelContext = createContext<'h1' | 'h2'>('h2');

function ContentHeading({ children }: { children: ReactNode }) {
  const Heading = useContext(ContentHeadingLevelContext);
  return (
    <Heading className="text-[2rem] text-white font-light tracking-[0.04em] mb-6 leading-tight">{children}</Heading>
  );
}

function InfoBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={`${cardClass} p-4`}>
      <div className={`${labelClass} mb-2`}>{label}</div>
      <div className={bodyTextClass}>{children}</div>
    </div>
  );
}

function PersonCard({
  img,
  name,
  role,
  description,
  detail,
}: {
  img: string;
  name: string;
  role: string;
  description?: string;
  detail?: ReactNode;
}) {
  return (
    <div className="py-6 border-b border-white/10 last:border-0 last:pb-0 first:pt-0">
      <div className="flex items-start gap-4">
        <img
          src={img}
          alt={name}
          className="w-16 h-16 rounded-full ring-1 ring-blue-400/20 object-cover flex-shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
        />
        <div className="min-w-0 flex-1">
          <div className="text-white font-light text-[1.9rem] leading-none tracking-[0.03em]">{name}</div>
          <div className="text-slate-300/72 text-sm tracking-[0.08em] mt-2">{role}</div>
          {description && (
            <p className={`${bodyTextClass} mt-4`}>{description}</p>
          )}
          {detail && <div className="mt-3">{detail}</div>}
        </div>
      </div>
    </div>
  );
}

// ─── コンテンツ ────────────────────────────────────────────────

export function AboutContent() {
  return (
    <ContentShell>
      <ContentHeading>会社概要</ContentHeading>

      <div className={`space-y-4 mb-7 ${bodyTextClass}`}>
        <p>
          Another Star株式会社は、AIエージェント間の安全な連携を実現するセキュリティ基盤を開発するテクノロジー企業です。
        </p>
        <p>
          2025年7月の設立からわずか8ヶ月で、NEDO主催 GENIAC-PRIZEにおいて特別賞「みらいビジョン賞」を受賞。AIエージェント同士の通信に信頼レイヤーを提供する独自のプラットフォームが、新規性・将来性の観点から高く評価されました。
        </p>
        <p>
          今後は公的機関や産官学との連携を深め、AIエージェント連携のグローバルセキュリティ標準の確立を目指します。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <InfoBlock label="設立">2025年7月14日</InfoBlock>
        <InfoBlock label="資本金">50万円</InfoBlock>
      </div>
      <div className="mt-2">
        <InfoBlock label="所在地">〒107-0062 東京都港区南青山３丁目１番３６号 青山丸竹ビル６F</InfoBlock>
      </div>
      {/* 旧社名で書かれた記事やリリースと同じ会社だと分かるよう、組織変更の経緯を本文に残す。
          構造化データの alternateName は「今も使う別名」なので、旧社名はそこではなくここに書く */}
      <div className="mt-2">
        <InfoBlock label="沿革">
          <div>2025年7月14日 Another Star合同会社として設立</div>
          <div>2026年12月1日 Another Star株式会社へ組織変更</div>
        </InfoBlock>
      </div>
    </ContentShell>
  );
}

export function MissionContent() {
  const items = [
    {
      title: '検知で安全を支える',
      body: '計画外の行動や間接的プロンプトインジェクションなど、AI特有のリスクを捉えて安全な連携を支える。',
    },
    {
      title: '信頼のプラットフォームをつくる',
      body: '外部AIエージェントの真正性や信頼性を見極め、安心してつながれる基盤を実装する。',
    },
    {
      title: 'オープンな標準を広げる',
      body: '産官学と連携し、AIエージェント連携の安全性を支える標準づくりを進める。',
    },
  ];

  return (
    <ContentShell>
      <ContentHeading>ミッション</ContentHeading>
      <div className={`space-y-4 mb-7 ${bodyTextClass}`}>
        <p>
          A2A通信の広がりにより、AIエージェント同士が人の確認を介さずに直接連携する時代が現実になりつつあります。その一方で、外部AIエージェントの真正性や信頼性の不確かさ、間接的プロンプトインジェクションのような新しいリスクへの対応が求められています。Another Starは、この課題に向き合います。
        </p>
      </div>
      <div className="space-y-px">
        {items.map((item) => (
          <div
            key={item.title}
            className="py-5 border-b border-white/10 last:border-0"
          >
            <div className="text-white font-light text-lg tracking-[0.02em] mb-2">{item.title}</div>
            <p className={subTextClass}>{item.body}</p>
          </div>
        ))}
      </div>
    </ContentShell>
  );
}

export function PeopleContent() {
  return (
    <ContentShell>
      <ContentHeading>メンバー紹介</ContentHeading>
      <div>
        <PersonCard
          img={naoyaYasudaImg}
          name="安田 直也"
          role="共同創業者 / 代表取締役CEO 兼 CTO"
          description="メガバンクでAIエージェントの認可設計を担うFDE。ネット銀行のデビットカード領域では、数百万ユーザ規模の開発を経験した。2024年からは公正取引委員会のデジタルアナリストとして、AIエージェントをめぐる国内外の規制動向や、エージェント決済など新しい市場の論点に触れている。大学の研究では、AI検索が特定の企業を優遇して推奨するバイアスを定量評価した。"
          detail={
            <div className="grid grid-cols-1 gap-2">
              <div className={`${cardClass} px-4 py-3`}>
                <div className={`${labelClass} mb-1`}>専門</div>
                <p className={subTextClass}>AIエージェントの認可・決済・信頼性評価</p>
              </div>
              <div className={`${cardClass} px-4 py-3`}>
                <div className={`${labelClass} mb-2`}>経験</div>
                <dl className="space-y-2">
                  {[
                    { label: '認可', body: 'メガバンクでのAIエージェント認可設計（FDE）' },
                    { label: '決済', body: 'ネット銀行のデビットカード領域の開発・数百万ユーザ規模の性能試験' },
                    { label: '競争政策', body: '公正取引委員会 デジタルアナリスト（2024年〜）：AIエージェント・エージェント決済をめぐる動向' },
                    { label: '研究', body: '卒業研究：AI検索の推奨バイアスの定量評価' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <dt className="text-sm leading-7 text-blue-300/88 shrink-0 w-16">{item.label}</dt>
                      <dd className={subTextClass}>{item.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          }
        />
        <PersonCard
          img={saitoImg}
          name="齊藤 慎之介"
          role="共同創業者"
          description="大手SIerにて全社の技術戦略や先端技術を推進。現在はデータ基盤構築やAIを活用した商用アプリ開発に従事。"
          detail={
            <div className="grid grid-cols-2 gap-2">
              <div className={`${cardClass} px-4 py-3`}>
                <div className={`${labelClass} mb-1`}>専門</div>
                <p className={subTextClass}>セキュリティ、AI、データ基盤</p>
              </div>
              <div className={`${cardClass} px-4 py-3`}>
                <div className={`${labelClass} mb-1`}>経験</div>
                <p className={subTextClass}>AI・データ活用の戦略立案から実装</p>
              </div>
            </div>
          }
        />
        <PersonCard
          img={hiromatsuImg}
          name="広松 太一"
          role="開発メンバー / テックリード"
          description="大手SIerのR&D部門で総合商社向けAI・DXプロジェクトを推進。企画から設計・開発まで担当。"
        />
        <PersonCard
          img={satoKojiImg}
          name="佐藤 幸治"
          role="開発メンバー / 戦略担当"
          description="複数の外資系コンサルを経て公正取引委員会のデジタルアナリストを務める。事業戦略・市場展開を担当。"
        />
        <PersonCard
          img={kannoImg}
          name="菅野 哲"
          role="アドバイザー"
          description="公正取引委員会デジタルアナリスト兼GMOコネクト執行役員CTO。第三者レビュー・技術監修・意思決定支援担当。"
        />
      </div>
    </ContentShell>
  );
}

export function SystemsContent() {
  return (
    <ContentShell>
      <ContentHeading>システム・技術紹介</ContentHeading>

      {/* 受賞バッジ */}
      <div className="mb-6 border-b border-white/10 pb-6">
        <div className={`mb-3 flex flex-wrap items-center gap-x-3 gap-y-1`}>
          <div className={labelClass}>
            GENIAC-PRIZE 領域3
          </div>
          <div className="text-sm tracking-[0.08em] text-slate-300/78">
            みらいビジョン賞 受賞
          </div>
        </div>
        <div className="text-white font-light text-lg mb-3">AIエージェント間セキュアマッチング・連携基盤</div>
        <p className={subTextClass}>
          外部AIエージェントの真正性とセキュリティを多段階で評価しスコア化するエージェントストアと、仲介エージェントを組み合わせた国産OSSプラットフォーム。計画逸脱や不正を検知した場合は即座にブロックし、自己改善ループにより安全性を継続向上させます。
        </p>
      </div>

      <div className="space-y-4">
        {/* Browser Agent Detector */}
        <div className="border-b border-white/10 pb-5">
          <div className="text-white font-light text-lg mb-1.5">Browser Agent Detector</div>
          <div className="text-slate-300/68 text-xs tracking-[0.12em] mb-3">機械学習モデルによるブラウザ操作検知システム</div>
          <p className={`${subTextClass} mb-4`}>
            会員制サイトを対象に「会員のペルソナからの逸脱度」「操作ログやブラウザ属性」による多段検知システム
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {['Comet', 'ChatGPT Atlas', 'Playwright MCP', 'Gemini Computer Use'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full border border-blue-400/15 bg-blue-500/[0.08] text-slate-200/86 text-xs tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className={labelClass}>提供形態 - API提供サービス</div>
        </div>

        {/* AI Bias Watcher */}
        <div>
          <div className="text-white font-light text-lg mb-1.5">AI Bias Watcher</div>
          <div className="text-slate-300/68 text-xs tracking-[0.12em] mb-3">AI検索サービスの企業バイアス検知</div>
          <p className={`${subTextClass} mb-4`}>
            PerplexityなどのAI検索サービスに企業評価クエリを定期送信し、回答の偏りを時系列で可視化する監視ダッシュボード。
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              '定期クエリと自動収集',
              '指標別バイアストラッキング',
              '時系列ダッシュボード解析',
              'SNS投稿&レポート生成',
            ].map((item) => (
              <div key={item} className={`${cardClass} px-3 py-2.5 text-slate-200/80 text-xs leading-5`}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ContentShell>
  );
}

export function ContactContent() {
  return (
    <ContentShell>
      <ContentHeading>お問い合わせ</ContentHeading>

      <p className={`${bodyTextClass} mb-6`}>
        受託開発のご依頼を承っております。詳細はメールにてお問い合わせください。
      </p>

      <div className="space-y-2">
        <a
          href="mailto:contact@another-star.jp"
          className={`flex items-center justify-between p-4 transition-colors group ${cardClass} hover:bg-white/[0.09]`}
        >
          <div>
            <div className={`${labelClass} mb-1.5`}>Email</div>
            <div className="text-white text-base group-hover:text-white transition-colors">
              contact@another-star.jp
            </div>
          </div>
          <span className="text-slate-300/70 group-hover:text-white group-hover:translate-x-0.5 transition-all text-base">
            →
          </span>
        </a>

        <div className="grid grid-cols-2 gap-2">
          <InfoBlock label="Business">受託開発・コンサルティング・技術提携</InfoBlock>
          <InfoBlock label="Location">〒107-0062 東京都港区南青山３丁目１番３６号青山丸竹ビル６Ｆ</InfoBlock>
        </div>
      </div>
    </ContentShell>
  );
}

// 本文の見出し（ContentHeading）の1段下の見出し。モーダルでは h3、単独ページでは h2。
function ContentSubHeading({ className, children }: { className: string; children: ReactNode }) {
  const SubHeading = useContext(ContentHeadingLevelContext) === 'h1' ? 'h2' : 'h3';
  return <SubHeading className={className}>{children}</SubHeading>;
}

export function NewsContent() {
  return (
    <ContentShell>
      <ContentHeading>お知らせ</ContentHeading>

      {/* GENIAC-PRIZE 受賞はいちばん伝えたい実績なので、本文つきで一番上に出す */}
      <div className={`${cardClass} p-5 mb-8`}>
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className={labelClass}>Special Award</span>
          <time dateTime={featuredNews.date} className="text-xs tracking-widest text-slate-400">
            {formatNewsDate(featuredNews.date)}
          </time>
        </div>
        <ContentSubHeading className="text-xl text-white font-light tracking-[0.03em] leading-snug mb-4">
          GENIAC-PRIZE みらいビジョン賞（特別賞）受賞
        </ContentSubHeading>
        <p className={`${bodyTextClass} mb-5`}>
          {featuredNews.body}
        </p>
        <a
          href={featuredNews.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs tracking-widest font-medium hover:bg-blue-300 transition-colors"
        >
          PRESS RELEASE <ExternalLink size={14} />
        </a>
      </div>

      <div className={`${labelClass} mb-1`}>News</div>
      <ul className="divide-y divide-white/10 mb-6">
        {newsItems.map((item) => {
          // プレスリリースの URL がまだないお知らせは、リンクにせず文字だけ出す
          const Row = item.url ? 'a' : 'div';
          return (
            <li key={newsKey(item)}>
              <Row {...newsLinkProps(item)} className="group flex flex-col gap-1 py-4">
                <time dateTime={item.date} className="text-xs tracking-widest text-slate-400">
                  {formatNewsDate(item.date)}
                </time>
                <span className={`${bodyTextClass} ${item.url ? 'transition-colors group-hover:text-blue-200' : ''}`}>
                  {item.title}
                  {item.url && (
                    <ExternalLink size={13} className="inline-block ml-2 -mt-0.5 text-slate-400 group-hover:text-blue-200" />
                  )}
                </span>
              </Row>
            </li>
          );
        })}
      </ul>

      <a
        href="/blog/"
        className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-blue-300 transition-colors hover:text-white"
      >
        A2A INSIGHTS を読む →
      </a>
    </ContentShell>
  );
}

// ─── エントリポイント ────────────────────────────────────────────

export function getWindowContent(id: string): ReactNode {
  const map: Record<string, ReactNode> = {
    about: <AboutContent />,
    mission: <MissionContent />,
    people: <PeopleContent />,
    systems: <SystemsContent />,
    contact: <ContactContent />,
    news: <NewsContent />,
  };
  return map[id] ?? null;
}
