export type Lang = 'zh' | 'en';

type Localized = Record<Lang, string>;

export const site = {
  url: 'https://dyqn.com',
  name: {
    zh: '多元青年',
    en: 'DYQN',
  } satisfies Localized,
  tagline: {
    zh: '分享有趣的产品和设计',
    en: 'Sharing interesting products and design',
  } satisfies Localized,
  description: {
    zh: '多元青年的个人网站，这里记录着学习、分享、创造，是探索未来无限可能的起点。',
    en: 'DYQN’s personal site: notes, projects and experiments across design and technology.',
  } satisfies Localized,
  keywords: {
    zh: '多元青年, DYQN, 乔, 设计, 科技, 生活, 个人网站, 作品集, 产品设计, 视觉设计, 交互网站',
    en: 'DYQN, Duoyuan Qingnian, design, technology, portfolio, product design, visual design, interactive website',
  } satisfies Localized,
  ogImage: {
    zh: '/og/dyqn-og-zh.png',
    en: '/og/dyqn-og-en.png',
    alt: {
      zh: '多元青年网官网，这里记录着学习、分享、创造，是探索未来无限可能的起点。',
      en: 'DYQN official site: a place for learning, sharing and creating — the starting point for exploring endless possibilities.',
    } satisfies Localized,
    width: 1200,
    height: 630,
  },
  icons: {
    favicon: '/favicon.svg',
    appleTouchIcon: '/icons/apple-touch-icon.png',
    icon192: '/icons/icon-192.png',
    icon512: '/icons/icon-512.png',
  },
  themeColor: '#f2f4f7',
} as const;

export type PageKey = 'home' | 'project' | 'blog' | 'about' | 'contact' | 'tools';

export interface SeoPage {
  path: string;
  schemaType: 'WebPage' | 'CollectionPage' | 'ProfilePage' | 'ContactPage';
  title: Localized;
  description: Localized;
}

export const seoPages: Record<PageKey, SeoPage> = {
  home: {
    path: '/',
    schemaType: 'WebPage',
    title: {
      zh: '多元青年 - 分享有趣的产品和设计',
      en: 'DYQN - Sharing interesting products and design',
    },
    description: site.description,
  },
  project: {
    path: '/project/',
    schemaType: 'CollectionPage',
    title: {
      zh: '项目 - 多元青年',
      en: 'Projects - DYQN',
    },
    description: {
      zh: '精选项目：多元搜索、多元编辑器、壁纸生成器、多元拼图、轻图 Pixlite、刀模图生成器、矢量国旗下载、多元工具箱、今日热榜与多元音乐。',
      en: 'Selected projects: search, Markdown editor, wallpaper mockups, collage, image compression, die-line generator, SVG flags, utility toolbox, trending lists and music player.',
    },
  },
  blog: {
    path: '/blog/',
    schemaType: 'CollectionPage',
    title: {
      zh: '博客 - 多元青年',
      en: 'Blog - DYQN',
    },
    description: {
      zh: '多元青年的博客：关于设计、代码以及介于两者之间的一切，记录学习、思考与创造的过程。',
      en: 'DYQN’s blog: notes on design, code, and everything in between — documenting learning, thinking and making.',
    },
  },
  about: {
    path: '/about/',
    schemaType: 'ProfilePage',
    title: {
      zh: '关于 - 多元青年',
      en: 'About - DYQN',
    },
    description: {
      zh: '了解多元青年：产品设计师与视觉设计师，专注于设计系统、界面与交互，记录学习、分享与创造的过程。',
      en: 'About DYQN: a product and visual designer focused on design systems, interfaces and interaction.',
    },
  },
  contact: {
    path: '/contact/',
    schemaType: 'ContactPage',
    title: {
      zh: '联系 - 多元青年',
      en: 'Contact - DYQN',
    },
    description: {
      zh: '有项目想讨论，或者只是想打个招呼？通过邮箱、WhatsApp、Telegram 或 Discord 联系多元青年。',
      en: 'Have a project in mind or just want to say hello? Reach DYQN by email, WhatsApp, Telegram or Discord.',
    },
  },
  tools: {
    path: '/tools/',
    schemaType: 'CollectionPage',
    title: {
      zh: '工具 - 多元青年',
      en: 'Tools - DYQN',
    },
    description: {
      zh: '多元青年常用的设计与开发工具：设计、建站与开发，以及介于两者之间的一切。',
      en: 'Design, web and development tools DYQN uses every day, and everything in between.',
    },
  },
};

export const projectLinks = [
  { name: '多元搜索', url: 'https://s.dyqn.com' },
  { name: '多元编辑器', url: 'https://md.dyqn.com' },
  { name: '壁纸生成器', url: 'https://yj.dyqn.com' },
  { name: '多元拼图', url: 'https://pintu.dyqn.com' },
  { name: '轻图 Pixlite', url: 'https://qt.dyqn.com' },
  { name: '刀模图生成器', url: 'https://dm.dyqn.com' },
  { name: '矢量国旗下载', url: 'https://flags.dyqn.com' },
  { name: '多元工具箱', url: 'https://tools.dyqn.com' },
  { name: '今日热榜', url: 'https://hot.dyqn.com' },
  { name: '多元音乐', url: 'https://music.dyqn.com' },
  { name: '多元动物园', url: 'https://zoo.dyqn.com' },
  { name: '多元图标', url: 'https://icons.dyqn.com' },
  { name: '火柴人网站', url: 'https://two.dyqn.com' },
  { name: '环岛公路', url: 'https://one.dyqn.com' },
  { name: 'GitHub收藏夹', url: 'https://github.dyqn.com' },
  { name: '封面图生成', url: 'https://cover.dyqn.com' },
] as const;
