// ブログ記事の著者と、メンバー紹介の経歴をつなぐ。
// 記事の著者名を、メンバー紹介の該当箇所へのリンクと、JSON-LD の Person（肩書き・一言の経歴・所属）にする。
// 一言の経歴はメンバー紹介（WindowContents.tsx）もここから読むので、両者は食い違わない。
// HP の表記ルールに従い、公正取引委員会の名前はここに書かない（「官公庁系」とする）。

import { SITE_URL } from './companyPages';

export interface AuthorProfile {
  name: string;
  /** メンバー紹介ページでのアンカー（/members#xxx） */
  anchor: string;
  jobTitle: string;
  /** メンバー紹介の一言と同じ文 */
  description: string;
  /** 当社の役員・社員なら true。外部協力のメンバーは所属を付けない */
  worksForCompany: boolean;
}

export const authorProfiles = {
  yasuda: {
    name: '安田 直也',
    anchor: 'yasuda',
    jobTitle: '代表取締役CEO 兼 CTO',
    description: 'AIエージェントの認可と決済を実装し、政策の視点も持つエンジニア。',
    worksForCompany: true,
  },
  saito: {
    name: '齋藤 慎之介',
    anchor: 'saito',
    jobTitle: '共同創業者',
    description: '顧客の課題からAIエージェントを作り、受注から商用運用までやり切るエンジニア。',
    worksForCompany: false,
  },
} satisfies Record<string, AuthorProfile>;

const normalize = (name: string) => name.replace(/[\s　]+/g, '');

/** 著者名からメンバーの経歴を引く。メンバー紹介に載っていない人（離任した人など）は undefined */
export function findAuthorProfile(name: string): AuthorProfile | undefined {
  return Object.values(authorProfiles).find((profile) => normalize(profile.name) === normalize(name));
}

/** 著者名のリンク先。メンバー紹介に載っていない人はリンクしない */
export function authorHref(name: string): string | undefined {
  const profile = findAuthorProfile(name);
  return profile && `/members#${profile.anchor}`;
}

/** 記事の JSON-LD に入れる著者（Person） */
export function authorJsonLd(name: string) {
  const profile = findAuthorProfile(name);
  if (!profile) return { '@type': 'Person', name };
  return {
    '@type': 'Person',
    name: profile.name,
    url: `${SITE_URL}/members#${profile.anchor}`,
    jobTitle: profile.jobTitle,
    description: profile.description,
    ...(profile.worksForCompany && {
      worksFor: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Another Star株式会社' },
    }),
  };
}
