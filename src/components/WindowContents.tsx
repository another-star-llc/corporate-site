import { createContext, useContext, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { featuredNews, formatNewsDate, newsItems, newsKey, newsLinkProps } from '../data/news';
import { authorProfiles } from '../data/authors';

import naoyaYasudaImg from '../assets/naoya_yasuda.png';
import saitoImg from '../assets/saito_shinnnosuke.jpeg';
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
    <Heading className="text-[2rem] md:text-[2.625rem] text-white font-extralight tracking-[0.02em] mb-8 leading-tight">{children}</Heading>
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

// メンバー紹介の「経験」の表。見出しの幅は、その人のいちばん長い見出しに合わせて渡す
// （Tailwind が拾えるよう、w-16 などのクラス名をそのまま書く）。
function ExperienceTable({
  items,
  labelWidth = 'w-16',
}: {
  items: { label: string; body: string }[];
  labelWidth?: string;
}) {
  return (
    <div className={`${cardClass} px-4 py-3`}>
      <div className={`${labelClass} mb-2`}>経験</div>
      <dl className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex gap-3">
            <dt className={`text-sm leading-7 text-white/90 shrink-0 ${labelWidth}`}>{item.label}</dt>
            <dd className={subTextClass}>{item.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PersonCard({
  id,
  img,
  name,
  role,
  description,
  detail,
}: {
  /** ブログの著者名からリンクするためのアンカー */
  id?: string;
  img: string;
  name: string;
  role: string;
  description?: string;
  detail?: ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24 py-6 border-b border-white/10 last:border-0 last:pb-0 first:pt-0">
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
          id={authorProfiles.yasuda.anchor}
          img={naoyaYasudaImg}
          name={authorProfiles.yasuda.name}
          role="共同創業者 / 代表取締役CEO 兼 CTO"
          description={authorProfiles.yasuda.description}
          detail={
            <ExperienceTable
              items={[
                { label: '認可', body: 'メガバンクでのAIエージェント認可設計（FDE）' },
                { label: '決済', body: 'ネット銀行のデビットカード領域の開発、数百万ユーザ規模の性能試験' },
                { label: '政策', body: '官公庁系デジタルアナリスト。AIエージェント・エージェント決済をめぐる動向' },
                { label: '研究', body: 'AI検索が特定の企業を優遇して推奨するバイアスの定量評価' },
              ]}
            />
          }
        />
        <PersonCard
          id={authorProfiles.saito.anchor}
          img={saitoImg}
          name={authorProfiles.saito.name}
          role="共同創業者"
          description={authorProfiles.saito.description}
          detail={
            <ExperienceTable
              labelWidth="w-20"
              items={[
                { label: 'R&D', body: 'Copilot Studio のユーザーエージェントから、当社の仲介エージェントを介してカタログ上のエージェントと A2A で対話し、検知・防御までを検証' },
                { label: 'マッチング', body: 'ナレッジグラフで曖昧な条件から商品を選ぶ見積エージェント（受注につなげたPoC）' },
                { label: '商用化', body: '模倣品検知AIの商用化、配置最適化アプリの要件定義から保守運用まで' },
                { label: 'データ基盤', body: 'Snowflakeでの業務データ整備と、自然言語で分析できる環境' },
              ]}
            />
          }
        />
        <PersonCard
          img={satoKojiImg}
          name="佐藤 幸治"
          role="PM / 事業開発"
          description="起業2回。オンチェーン決済を事業にし、金融規制への対応も経験したPM"
          detail={
            <ExperienceTable
              labelWidth="w-20"
              items={[
                { label: '決済', body: 'ステーブルコインの発行と、ガス代を事業者が負担するセルフカストディウォレット' },
                { label: '規制', body: '金融ライセンスの届出、資金決済法の改正への対応' },
                { label: '基盤', body: 'ノードプロバイダーサービスのPM（リリースまで）' },
                { label: '金融機関', body: 'クレジットカード会社・メガバンクの大規模更改' },
                { label: '戦略・政策', body: '複数の外資系コンサル、官公庁系デジタルアナリスト' },
              ]}
            />
          }
        />
        <PersonCard
          img={kannoImg}
          name="菅野 哲"
          role="アドバイザー"
          description="GMOコネクト 執行役員CTO。暗号と認証の国際標準化に携わってきたエンジニア"
          detail={
            <ExperienceTable
              labelWidth="w-24"
              items={[
                { label: '標準化', body: 'Camellia を TLS・IPsec で使うための IETF RFC 4本の共著' },
                { label: '認証・ID', body: 'OpenID Foundation Japan 理事、MIT Kerberos Consortium ボードメンバー（いずれも過去）' },
                { label: '耐量子暗号', body: '耐量子暗号（PQC）への移行についての講演と、官公庁・金融機関サイトの実測調査' },
                { label: '政策', body: '官公庁系チーフテクノロジスト' },
                { label: '当社での役割', body: '第三者レビュー・技術監修・意思決定支援' },
              ]}
            />
          }
        />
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
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-white text-black text-xs tracking-widest font-medium hover:bg-blue-300 transition-colors"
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
    contact: <ContactContent />,
    news: <NewsContent />,
  };
  return map[id] ?? null;
}
