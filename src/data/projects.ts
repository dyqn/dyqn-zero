export type Lang = 'zh' | 'en';

type Localized = Record<Lang, string>;

export interface Project {
  slug: string;
  num: string;
  logo: string;
  title: Localized;
  desc: Localized;
  titleI18n: string;
  descI18n: string;
  tag?: Localized;
  tagI18n?: string;
  href: string;
  group: 'featured' | 'oss';
  logoSize?: 'lg';
  logoRounded?: boolean;
  invertDark?: boolean;
}

/** 数组顺序即项目页展示顺序，也是详情页「上一个 / 下一个」的顺序 */
export const projects: Project[] = [
  {
    slug: 'dysearch',
    num: '01',
    logo: '/logos/search.svg',
    title: { zh: '多元搜索', en: 'DySearch' },
    titleI18n: 'work.p1.title',
    tag: { zh: '搜索工具', en: 'Search Tool' },
    tagI18n: 'work.p1.tag',
    desc: {
      zh: '一次提问多个AI与网站',
      en: 'Ask multiple AIs and websites in one question.',
    },
    descI18n: 'work.p1.desc',
    href: 'https://s.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'wemark',
    num: '02',
    logo: '/logos/editor.svg',
    title: { zh: '多元编辑器', en: 'WeMark' },
    titleI18n: 'work.p2.title',
    tag: { zh: '编辑器', en: 'Editor' },
    tagI18n: 'work.p2.tag',
    desc: {
      zh: '轻量好用的在线 Markdown 编辑器，让写作与排版更简单。',
      en: 'A lightweight online Markdown editor that makes writing and formatting effortless.',
    },
    descI18n: 'work.p2.desc',
    href: 'https://md.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'wallpaper-generator',
    num: '03',
    logo: '/logos/wallpaper.svg',
    logoRounded: true,
    title: { zh: '壁纸生成器', en: 'Wallpaper Generator' },
    titleI18n: 'work.p3.title',
    tag: { zh: '壁纸工具', en: 'Wallpaper Tool' },
    tagI18n: 'work.p3.tag',
    desc: {
      zh: '一键上传壁纸，快速生成适配手机、平板、电脑的样机效果图。',
      en: 'Upload a wallpaper and instantly generate mockups for phone, tablet and desktop.',
    },
    descI18n: 'work.p3.desc',
    href: 'https://yj.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'dypuzzle',
    num: '04',
    logo: '/logos/puzzle.svg',
    title: { zh: '多元拼图', en: 'DyPuzzle' },
    titleI18n: 'work.p4.title',
    tag: { zh: '图片工具', en: 'Image Tool' },
    tagI18n: 'work.p4.tag',
    desc: {
      zh: '免费在线拼图与长图拼接，浏览器本地处理，无需登录、无水印。',
      en: 'Free online collage and long-image stitching, processed locally in your browser — no login, no watermark.',
    },
    descI18n: 'work.p4.desc',
    href: 'https://pintu.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'dieline-generator',
    num: '06',
    logo: '/logos/dieline.svg',
    title: { zh: '刀模图生成器', en: 'Dieline Generator' },
    titleI18n: 'work.p6.title',
    tag: { zh: '设计工具', en: 'Design Tool' },
    tagI18n: 'work.p6.tag',
    desc: {
      zh: '输入尺寸即可生成纸盒刀模展开图，一键导出 SVG、DXF、PDF 与 AI。',
      en: 'Enter dimensions to generate box die-line templates, exported as SVG, DXF, PDF and AI.',
    },
    descI18n: 'work.p6.desc',
    href: 'https://dm.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'pixlite',
    num: '05',
    logo: '/logos/pixlite.svg',
    title: { zh: '轻图Pixlite', en: 'Pixlite' },
    titleI18n: 'work.p5.title',
    tag: { zh: '图片工具', en: 'Image Tool' },
    tagI18n: 'work.p5.tag',
    desc: {
      zh: '批量图片压缩与格式转换，浏览器本地处理，安全又高效。',
      en: 'Batch image compression and format conversion, processed locally in your browser for safety and efficiency.',
    },
    descI18n: 'work.p5.desc',
    href: 'https://qt.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'world-flag-archive',
    num: '07',
    logo: '/logos/flags.svg',
    title: { zh: '矢量国旗下载', en: 'World Flag Archive' },
    titleI18n: 'work.p7.title',
    tag: { zh: '素材资源', en: 'Resource' },
    tagI18n: 'work.p7.tag',
    desc: {
      zh: '按国家名称、ISO 代码检索世界国旗，直接预览并下载 SVG 文件。',
      en: 'Search world flags by country name or ISO code, preview and download SVG files instantly.',
    },
    descI18n: 'work.p7.desc',
    href: 'https://flags.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'dyhot',
    num: '09',
    logo: '/logos/hot.svg',
    title: { zh: '今日热榜', en: 'DyHot' },
    titleI18n: 'work.p9.title',
    tag: { zh: '资讯聚合', en: 'Trending' },
    tagI18n: 'work.p9.tag',
    desc: {
      zh: '聚合各大平台实时热榜，一屏掌握全网热议话题。',
      en: 'Real-time trending lists from major platforms, keeping the whole web in one screen.',
    },
    descI18n: 'work.p9.desc',
    href: 'https://hot.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'dymusic',
    num: '10',
    logo: '/logos/music.svg',
    title: { zh: '多元音乐', en: 'DyMusic' },
    titleI18n: 'work.p10.title',
    tag: { zh: '音乐播放', en: 'Music' },
    tagI18n: 'work.p10.tag',
    desc: { zh: '听我想听', en: 'Listen to what I love.' },
    descI18n: 'work.p10.desc',
    href: 'https://music.dyqn.com',
    group: 'featured',
  },
  {
    slug: 'dytools',
    num: '08',
    logo: '/logos/tools.svg',
    title: { zh: '多元工具箱', en: 'DyTools' },
    titleI18n: 'work.p8.title',
    tag: { zh: '效率工具', en: 'Utilities' },
    tagI18n: 'work.p8.tag',
    desc: {
      zh: '集合文本、图片、数据、媒体等在线工具的浏览器工具箱，本地处理，即开即用。',
      en: 'A browser toolbox for text, image, data and media utilities, processed locally and ready to use.',
    },
    descI18n: 'work.p8.desc',
    href: 'https://tools.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'dyzoo',
    num: '11',
    logo: '/logos/zoo.svg',
    title: { zh: '多元动物园', en: 'DyZoo' },
    titleI18n: 'work.p11.title',
    desc: {
      zh: '认识小动物，轻松学双语',
      en: 'Meet little animals and learn bilingual words with ease.',
    },
    descI18n: 'work.p11.desc',
    href: 'https://zoo.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'dyicons',
    num: '12',
    logo: '/logos/icons.svg',
    title: { zh: '多元图标', en: 'DyIcons' },
    titleI18n: 'work.p12.title',
    desc: {
      zh: '丰富好用的矢量图标合集',
      en: 'A growing collection of crisp vector icons.',
    },
    descI18n: 'work.p12.desc',
    href: 'https://icons.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'stickman-website',
    num: '13',
    logo: '/logos/stickman.svg',
    title: { zh: '火柴人网站', en: 'Stickman Website' },
    titleI18n: 'work.p13.title',
    desc: {
      zh: '火柴人风格的创意作品集',
      en: 'A creative portfolio in stickman style.',
    },
    descI18n: 'work.p13.desc',
    href: 'https://two.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'ring-road',
    num: '14',
    logo: '/logos/ringroad.svg',
    logoSize: 'lg',
    title: { zh: '环岛公路', en: 'Ring Road' },
    titleI18n: 'work.p14.title',
    desc: {
      zh: '环岛公路主题的创意作品集',
      en: 'A creative portfolio themed around a ring road.',
    },
    descI18n: 'work.p14.desc',
    href: 'https://one.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'github-favorites',
    num: '15',
    logo: '/logos/github-favorites.svg',
    title: { zh: 'GitHub收藏夹', en: 'GitHub Favorites' },
    titleI18n: 'work.p15.title',
    desc: {
      zh: '收藏有趣的开源项目',
      en: 'Bookmark interesting open-source projects.',
    },
    descI18n: 'work.p15.desc',
    href: 'https://github.dyqn.com',
    group: 'oss',
  },
  {
    slug: 'coverview',
    num: '16',
    logo: '/logos/coverview.svg',
    logoSize: 'lg',
    title: { zh: '封面图生成', en: 'CoverView' },
    titleI18n: 'work.p16.title',
    desc: {
      zh: '快速生成项目封面图',
      en: 'Generate project cover images in seconds.',
    },
    descI18n: 'work.p16.desc',
    href: 'https://cover.dyqn.com',
    group: 'oss',
  },
];

export const featuredProjects = projects.filter((p) => p.group === 'featured');
export const openSourceProjects = projects.filter((p) => p.group === 'oss');
