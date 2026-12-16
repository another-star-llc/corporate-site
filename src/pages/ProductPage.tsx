import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  Workflow,
} from 'lucide-react';

const sectionTitleClass = 'text-[0.72rem] tracking-[0.28em] uppercase text-cyan-300/78';
const sectionHeadingClass = 'mt-4 text-3xl md:text-5xl font-light tracking-[0.04em] text-white leading-tight';
const sectionBodyClass = 'mt-5 max-w-3xl text-sm md:text-base leading-8 text-slate-300/82';

const solutionPillars = [
  {
    icon: BadgeCheck,
    title: '事前評価',
    body: '提供企業の登録エージェントを多段階で審査し、導入前に信頼スコアを付与します。',
  },
  {
    icon: Workflow,
    title: '仲介実行',
    body: 'エージェント同士を直接対話させず、仲介レイヤーが通信を引き受けます。',
  },
  {
    icon: ShieldAlert,
    title: 'リアルタイム防御',
    body: '間接的プロンプトインジェクションや計画逸脱を検知し、その場で遮断します。',
  },
  {
    icon: Sparkles,
    title: '継続再評価',
    body: '検知結果を反映してスコアを更新し、修正後の再評価までつなげます。',
  },
];

const flowSteps = [
  {
    id: '01',
    title: 'マッチング',
    body: 'A の意図に合う B を選定します。',
  },
  {
    id: '02',
    title: '計画立案',
    body: '逸脱しない実行プランを生成します。',
  },
  {
    id: '03',
    title: '代理実行',
    body: 'A の代わりに B と対話・検査します。',
  },
  {
    id: '04',
    title: '異常検知・遮断',
    body: '計画外行動を即時ブロックします。',
  },
];

const solutionColumns = [
  {
    label: 'Demand Side',
    title: '企業エージェント',
    body: '調達 / 与信 / 物流 / CS',
  },
  {
    label: 'Another Star Core',
    title: 'エージェントストア + 仲介エージェント',
    body: 'マッチング・PI 防御・異常検知・信頼スコア',
    featured: true,
  },
  {
    label: 'Supply Side',
    title: '登録エージェント群',
    body: '決済 / 物流 / 翻訳 / 信用調査',
  },
];

const solutionCapabilities = [
  {
    id: '01',
    title: '事前評価',
    body: 'AISI 準拠・6 段階自動審査で 0–100 点の信頼スコアを発行します。',
  },
  {
    id: '02',
    title: 'リアルタイム防御',
    body: '仲介経路で間接的プロンプトインジェクション・計画逸脱を検知してブロックします。',
  },
  {
    id: '03',
    title: '自己改善ループ',
    body: '脆弱性検知 → スコア自動引下げ → 修正 → 再評価で回復する動的フィードバックを備えます。',
  },
];

// エージェント決済の保護（開発中）。ブログ「エージェント間決済とAnother Starの構想」と内容をそろえる。
// 提供中と読める書き方はしない。
const paymentPillars = [
  {
    title: '審査',
    lead: '支払う前に、相手のエージェントを確かめる',
    body: '信頼スコアをもとに、取引してよい相手かを判断します。',
  },
  {
    title: '照合',
    lead: '支払ったことと、納品されたことを分けて確かめる',
    body: '注文・予算・支払先・成果物を一件ずつ突き合わせ、金額の変更、二重払い、予算の超過を止めます。',
  },
  {
    title: '証跡',
    lead: '誰が承認し、何を発注し、どこへ払ったかを残す',
    body: '取消や返金も元の注文とつなぎ、取引を後から追えるようにします。',
  },
];

const fitCases = [
  {
    title: '利用企業 / 業務部門',
    body: '安全が確認された登録エージェントだけを使わせたい企業向け。迷わず導入できる利用環境を整えます。',
  },
  {
    title: 'セキュリティ部門 / SecOps',
    body: '許可リスト、監査ログ、双方向ブロックを前提に、A2A 連携を統制したいチーム向けです。',
  },
  {
    title: '提供企業 / エージェント開発側',
    body: '自社エージェントを見つけてもらい、安全性評価とインシデント時の流通停止まで備えたい提供側に向いています。',
  },
];

// よくある質問。見出し（質問）の直後に結論を言い切る形にし、AI概要などに引用されやすくする。
// 画面の表示と FAQPage の構造化データは、この配列から一緒に作る（中身がずれないように）。
// 書く内容は llms.txt・investors.txt の製品説明と矛盾させない。
const faqItems: { question: string; answer: string; links?: { label: string; href: string }[] }[] = [
  {
    question: 'A2Aセキュリティとは何ですか？',
    answer:
      '企業間でAIエージェント同士が自律的に通信する A2A において、相手のエージェントを信頼してよいかを確かめ、危険なやり取りを止めるためのセキュリティです。Another Star は、相手のエージェントの審査、信頼スコアの付与、通信の仲介と実行時の遮断を一体で扱います。',
  },
  {
    question: 'エージェントストアとは何ですか？',
    answer:
      'A2Aエージェントのカタログと、自動審査・認証の基盤です。登録されたエージェントを6段階の自動評価で審査し、0〜100点の信頼スコアを発行します。利用企業は、スコアを確かめたうえで使うエージェントを選べます。',
  },
  {
    question: '仲介エージェントとは何ですか？',
    answer:
      '利用企業のエージェントと提供側のエージェントを直接対話させず、間に立って通信を引き受ける中立の仲介者です。マッチング、計画立案、代理実行、異常検知・遮断の4ステップで動き、検査した結果だけを利用企業側に返します。',
  },
  {
    question: '何を検知・遮断できますか？',
    answer:
      '間接的プロンプトインジェクション、計画からの逸脱、ハルシネーションの連鎖を、通信の途中で検知してその場で遮断します。脆弱性や異常を検知すると、そのエージェントの信頼スコアを自動で引き下げ、提供側の修正後に再評価して回復させます。',
  },
  {
    question: 'ルールベースの対策と何が違いますか？',
    answer:
      'ルールを事前に決めておく従来の防御は、実行時に自ら判断して振る舞いを変えるAIエージェントを止めきれません。Another Star は、特定のプラットフォームに依存しない仲介者として、実際のやり取りを実行時に検査・遮断します。',
  },
  {
    question: '監査や統制には対応していますか？',
    answer:
      '3層の Human-in-the-Loop モデルに対応し、監査ログの取得を前提に設計しています。誰が、どのエージェントに、何を依頼し、何が返ったかを記録として残す設計です。',
  },
  {
    question: 'エージェント同士の決済にも対応していますか？',
    answer:
      '開発中です。Another Star が企業間取引の間に立ち、相手のエージェントの審査、注文・予算・支払先・成果物の照合、承認から返金までの証跡によって、エージェントによる支払いを守る機能を開発しています。代金の処理そのものには、既存の決済サービスを使います。',
  },
  {
    question: 'どのように利用できますか？',
    answer:
      'コア部分は Apache 2.0 のオープンソースとして GitHub で公開しています。企業での導入や検証のご相談は、contact@another-star.jp までご連絡ください。',
    // 画面だけに出すリンク（構造化データの回答は文字のままにする）
    links: [
      { label: 'GitHub のリポジトリ', href: 'https://github.com/another-star-llc/secure-ai-agent-matching-platform' },
      { label: 'メールで相談する', href: 'mailto:contact@another-star.jp' },
    ],
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://www.another-star.jp/product#faq',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className={sectionTitleClass}>{eyebrow}</div>
      <h2 className={sectionHeadingClass}>{title}</h2>
      <p className={sectionBodyClass}>{body}</p>
    </div>
  );
}

export function ProductPage() {
  return (
    <div className="min-h-[100svh] bg-[#020611] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(22,78,99,0.22),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(30,64,175,0.22),transparent_24%),linear-gradient(180deg,#040915_0%,#020611_45%,#01030b_100%)]" />
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative z-10">
        <header className="sticky top-0 z-20 border-b border-white/8 bg-[#020611]/72 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm tracking-[0.16em] uppercase text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft size={16} />
              Another Star
            </a>
            <a
              href="mailto:contact@another-star.jp"
              className="rounded-full border border-cyan-400/24 bg-cyan-400/10 px-4 py-2 text-[0.68rem] tracking-[0.18em] uppercase text-cyan-200 transition-colors hover:border-cyan-300/40 hover:bg-cyan-300/14"
            >
              Contact
            </a>
          </div>
        </header>

        <main>
          <section className="flex min-h-[100svh] items-center px-6 pb-16 pt-24 md:px-10 md:pb-20 md:pt-28">
            <div className="mx-auto grid w-full max-w-7xl gap-12 lg:items-end">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-[72rem]"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/18 bg-cyan-400/8 px-4 py-2 text-[0.68rem] tracking-[0.2em] uppercase text-cyan-200/88">
                  A2A Trust Infrastructure
                </div>
                <h1 className="mt-6 max-w-5xl text-[2.6rem] font-light leading-[1.02] tracking-[0.02em] text-white sm:text-[3.8rem] lg:text-[4.4rem] xl:text-[4.8rem]">
                  <span className="block sm:whitespace-nowrap">AIエージェント同士の通信に、</span>
                  <span className="block sm:whitespace-nowrap">信頼レイヤーを挿し込む。</span>
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-100/92">
                  AIエージェント間の通信と取引のための信頼基盤。
                </p>
                <p className="mt-4 max-w-4xl text-base leading-8 break-words text-slate-300/88 md:text-lg">
                  提供企業の登録エージェントの審査、信頼スコア、仲介実行、異常検知を一体で扱うことで、
                  A2A 通信をそのまま本番運用へ持ち込める状態に近づけます。さらに、エージェントによる支払いの保護まで広げていきます（開発中）。
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#solution"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium tracking-[0.08em] text-black transition-transform hover:-translate-y-0.5"
                  >
                    仕組みを見る
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href="mailto:contact@another-star.jp"
                    className="rounded-full border border-white/16 px-6 py-3 text-sm tracking-[0.08em] text-slate-200 transition-colors hover:border-white/28 hover:text-white"
                  >
                    お問い合わせ
                  </a>
                  <a
                    href="https://prtimes.jp/main/html/rd/p/000000002.000180278.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/18 bg-cyan-400/8 px-5 py-3 text-sm tracking-[0.08em] text-cyan-100/88 transition-colors hover:border-cyan-300/40 hover:bg-cyan-300/14 hover:text-white"
                  >
                    GENIAC-PRIZE みらいビジョン賞 受賞
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>

            </div>
          </section>

          <section id="demo" className="px-6 pt-2 pb-16 md:px-10 md:pb-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeader
                eyebrow="Demo"
                title="実際の動作を、動画で見る。"
                body="登録エージェントの審査から、仲介実行・異常検知までの一連の流れを、実際の画面でご確認いただけます。"
              />

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-10 overflow-hidden rounded-[2rem] border border-white/8 bg-black shadow-[0_40px_140px_-50px_rgba(34,211,238,0.4)]"
              >
                <video
                  className="block aspect-video w-full bg-black object-contain"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source src="/product-demo.mp4" type="video/mp4" />
                  お使いのブラウザは動画の再生に対応していません。
                </video>
              </motion.div>
            </div>
          </section>

          <section className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeader
                eyebrow="Problem"
                title="AI 時代の連携には、A2A 専用の信頼レイヤーが必要です。"
                body="従来のシステム連携は、人やアプリケーションが決められた経路を呼び出す前提で設計されてきました。一方で AI 時代の連携では、AI が AI を呼び出し、委譲や判断が動的に連鎖します。その結果、既存の監視やログだけでは「誰が・何を・なぜ実行したか」が見えにくくなります。A2A では通信の正当性と責任分界を、別の信頼レイヤーで扱う必要があります。"
              />
            </div>
          </section>

          <section id="solution" className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeader
                eyebrow="Solution"
                title="登録エージェント同士を、安全に接続して使える仲介基盤。"
                body="利用企業側の社内エージェントと、提供企業側の登録エージェント群を、本プラットフォームのコアが接続します。エージェントストア、仲介エージェント、信頼スコアを一体で扱うことで、A2A 通信を安全に成立させます。"
              />

              <div className="mt-10">
                <div className="mb-4 inline-flex rounded-xl border border-cyan-300/24 bg-cyan-300/10 px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase text-cyan-200">
                  全体構造
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_120px_minmax(320px,1.1fr)_120px_minmax(0,1fr)] lg:items-center">
                  {solutionColumns.map((column, index) => (
                    <div key={column.title} className="contents">
                      {index > 0 && (
                        <div className="hidden lg:flex flex-col items-center justify-center gap-3 text-slate-400/70">
                          <div className="text-2xl">⇄</div>
                          <div className="text-[0.72rem] tracking-[0.18em] uppercase">A2A 通信</div>
                        </div>
                      )}
                      <div
                        className={`rounded-[1.8rem] border p-7 ${
                          column.featured
                            ? 'border-cyan-300/28 bg-[linear-gradient(180deg,rgba(10,22,38,0.92),rgba(4,10,20,0.98))]'
                            : 'border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.025))]'
                        }`}
                      >
                        <div className={`inline-flex rounded-xl border px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase ${
                          column.featured
                            ? 'border-cyan-300/32 bg-cyan-300/10 text-cyan-200'
                            : 'border-white/10 bg-white/[0.03] text-slate-300/72'
                        }`}>
                          {column.label}
                        </div>
                        <h3 className="mt-6 text-2xl font-light tracking-[0.03em] text-white">{column.title}</h3>
                        <p className="mt-4 text-sm leading-8 text-slate-300/78">{column.body}</p>
                        {!column.featured && (
                          <div className="mt-6 flex items-center gap-3 text-slate-400/70 lg:hidden">
                            <div className="text-xl">⇄</div>
                            <div className="text-[0.72rem] tracking-[0.18em] uppercase">A2A 通信</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase text-slate-300/78">
                  主要機能
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {solutionCapabilities.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[1.8rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))] p-7"
                  >
                    <div className="text-[0.78rem] tracking-[0.22em] uppercase text-slate-400/72">{item.id}</div>
                    <h3 className="mt-4 text-2xl font-light tracking-[0.03em] text-white">{item.title}</h3>
                    <p className="mt-4 text-sm leading-8 text-slate-300/78">{item.body}</p>
                  </div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-10"
              >
                <div className="text-[0.68rem] tracking-[0.22em] uppercase text-cyan-300/78">Core Loop</div>
                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {solutionPillars.map((pillar) => {
                    return (
                      <div
                        key={pillar.title}
                        className="rounded-2xl border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.018))] p-5"
                      >
                        <div>
                          <div className="text-lg font-light tracking-[0.03em] text-white">{pillar.title}</div>
                          <p className="mt-4 text-sm leading-7 text-slate-300/78">{pillar.body}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </section>

          <section className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeader
                eyebrow="How It Works"
                title="企業エージェントと登録エージェントを、直接つなげない。"
                body="企業側のエージェントが登録エージェントと直接対話すると、登録先に混入した命令や不正な応答をそのまま信じてしまう余地が生まれます。本プラットフォームでは、仲介エージェントが間に入り、対話内容を検査・遮断したうえで、健全化された結果だけを返します。"
              />

              <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))]">
                <picture>
                  <source media="(max-width: 767px)" srcSet="/how-it-works-mobile.png" />
                  <img
                    src="/how-it-works-desktop.png"
                    alt="仲介なしの直接対話と、仲介エージェント介在時の違いを比較した図"
                    className="block h-auto w-full"
                  />
                </picture>
              </div>

              <div className="mt-10">
                <div className="inline-flex rounded-xl border border-cyan-300/28 bg-cyan-300/10 px-4 py-2 text-[0.78rem] tracking-[0.18em] uppercase text-cyan-200">
                  仲介エージェントの 4 ステップ
                </div>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-4">
                {flowSteps.map((step) => (
                  <div
                    key={step.id}
                    className="rounded-[1.7rem] border border-white/8 bg-white/[0.025] p-6"
                  >
                    <div className="text-[0.72rem] tracking-[0.24em] uppercase text-cyan-300/70">{step.id}</div>
                    <div className="mt-4 text-lg font-light tracking-[0.03em] text-white">{step.title}</div>
                    <p className="mt-3 text-sm leading-7 text-slate-300/78">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="payments" className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className={sectionTitleClass}>Agent Payments</div>
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[0.68rem] tracking-[0.14em] text-amber-200">
                  開発中
                </span>
              </div>
              <h2 className={sectionHeadingClass}>取引の間に立ち、支払いまで守る。</h2>
              <p className={sectionBodyClass}>
                AIエージェントが企業の代わりに発注し、代金を払う時代が来ています。Another Star は企業間取引の間に立ち、相手の審査、注文と支払いの照合、承認から返金までの証跡で、エージェントによる支払いを守る機能を開発しています。
              </p>

              <div className="mt-10 grid gap-4 lg:grid-cols-3">
                {paymentPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-[1.7rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6"
                  >
                    <div className="text-[0.72rem] tracking-[0.24em] uppercase text-cyan-300/70">{pillar.title}</div>
                    <h3 className="mt-4 text-lg font-light tracking-[0.03em] text-white">{pillar.lead}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300/78">{pillar.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-7 text-slate-400">
                代金の処理そのものには、既存の決済サービスを使います。構想の詳細は
                <a
                  href="/blog/a2a-agent-payments-adoption/"
                  className="mx-1 text-cyan-200/90 underline decoration-cyan-300/40 underline-offset-4 transition-colors hover:text-white"
                >
                  「エージェント間決済とAnother Starの構想」
                </a>
                をご覧ください。
              </p>
            </div>
          </section>

          <section className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <div className="text-[0.72rem] tracking-[0.22em] uppercase text-cyan-300/72">Best Fit</div>
                <h2 className="mt-4 text-3xl font-light tracking-[0.03em] text-white md:text-5xl">
                  こんな組織に向いています
                </h2>
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {fitCases.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.7rem] border border-cyan-400/14 bg-[linear-gradient(180deg,rgba(10,26,34,0.62),rgba(4,11,18,0.92))] p-6 text-sm leading-7 text-slate-200/80"
                  >
                    <div className="text-[0.72rem] tracking-[0.18em] uppercase text-cyan-300/74">{item.title}</div>
                    <p className="mt-4">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" className="px-6 py-16 md:px-10 md:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <div className="text-[0.72rem] tracking-[0.22em] uppercase text-cyan-300/72">FAQ</div>
                <h2 className="mt-4 text-3xl font-light tracking-[0.03em] text-white md:text-5xl">よくある質問</h2>
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {faqItems.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-[1.7rem] border border-white/8 bg-white/[0.025] p-6"
                  >
                    <h3 className="text-lg font-light tracking-[0.03em] text-white">{item.question}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300/82">{item.answer}</p>
                    {item.links && (
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {item.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                            className="inline-flex items-center gap-1.5 text-cyan-200/90 underline decoration-cyan-300/40 underline-offset-4 transition-colors hover:text-white"
                          >
                            {link.label}
                            {link.href.startsWith('http') && <ExternalLink size={13} />}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
            />
          </section>

          <section className="px-6 pb-24 pt-10 md:px-10 md:pb-28">
            <div className="mx-auto max-w-7xl rounded-[2.2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(34,211,238,0.08),rgba(59,130,246,0.12))] p-8 md:p-12">
              <div className="max-w-3xl">
                <div className="text-[0.72rem] tracking-[0.24em] uppercase text-cyan-200/72">Contact</div>
                <p className="mt-4 text-sm leading-8 text-slate-200/76 md:text-base">
                  製品詳細に加えて、共同研究、協業や事業提携、資金調達に関するご相談もメールで受け付けています。
                  <br />
                  事業会社、パートナー、VC の方もお気軽にご連絡ください。
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:contact@another-star.jp"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-medium tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
                >
                  contact@another-star.jp
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
