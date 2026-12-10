export const siteName = 'KOYO | 統計検定教材';
export const operatorName = 'KOYO';
export const noteProfile = 'https://note.com/world_statistics';
export const siteUrl = 'https://toukei-study.com/';
export const repository = 'https://github.com/cx4c8498fy-cmyk/toukei-site';

export const sections = ['theory', 'exercises', 'past-exams'] as const;
export type Section = typeof sections[number];

export const catalogs = {
  theory: {
    title: '理論解説',
    icon: 'book',
    tone: 'blue',
    description: '確率分布、推定、検定など、統計検定1級に必要な理論を式の導出と具体例から学びます。',
    summary: '公式の導出と具体例をたどり、統計理論の理解を深める。',
  },
  exercises: {
    title: 'オリジナル問題',
    icon: 'pencil',
    tone: 'teal',
    description: '統計検定1級対策の演習問題を分野別・難易度別に探せます。ヒントと詳細解答付きです。',
    summary: '分野・難易度から問題を選び、ヒントと解答で理解を確かめる。',
  },
  quiz: {
    title: '一問一答',
    icon: 'pencil',
    tone: 'sky',
    description: '統計検定1級で使う用語・公式・導出を、一問ずつ短く復習できます。問題をタップすると答えが開きます。',
    summary: '短い問題で、公式や考え方を思い出す。',
  },
  'past-exams': {
    title: '過去問解説',
    icon: 'archive',
    tone: 'indigo',
    description: '統計検定1級の過去問を年度別に整理し、独自解答・難易度評価・出題傾向を掲載するページです。',
    summary: '年度別の独自解答で、出題傾向と論述の進め方をつかむ。',
  },
  guide: {
    title: '受験ガイド',
    icon: 'compass',
    tone: 'sky',
    description: '統計検定1級の試験概要、勉強方法、学習ロードマップをまとめました。',
    summary: '試験の形式を確認し、合格に向けた学習計画を立てる。',
  },
} as const;

export type Catalog = keyof typeof catalogs;
export const navigation: Catalog[] = ['theory', 'exercises', 'quiz', 'past-exams', 'guide'];

export const topics = ['probability', 'estimation', 'testing', 'regression', 'multivariate', 'other'] as const;
export const topicLabels: Record<typeof topics[number], string> = {
  probability: '確率・確率分布',
  estimation: '推定',
  testing: '仮説検定',
  regression: '回帰分析',
  multivariate: '多変量解析',
  other: 'その他の分野',
};

export const levels = ['basic', 'standard', 'advanced'] as const;
export const levelLabels: Record<typeof levels[number], string> = {
  basic: '基礎',
  standard: '標準',
  advanced: '発展',
};

export const examSubjects = ['統計数理', '統計応用（人文科学）', '統計応用（社会科学）', '統計応用（理工学）', '統計応用（医薬生物学）'] as const;

export const corePaths = ['/', '/guide/', '/about/', '/privacy/', '/contact/'];

export function catalogPath(key: Catalog) {
  return `/${key}/`;
}

export function formatDate(date: string) {
  return date.replaceAll('-', '.');
}
