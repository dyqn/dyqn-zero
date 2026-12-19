export type Lang = 'zh' | 'en';
type Localized = Record<Lang, string>;

export interface BlogPost {
  slug: string;
  category: 'c1' | 'c2' | 'c3';
  date: string;
  titleI18n: string;
  descI18n: string;
  title: Localized;
  desc: Localized;
  /** 正文段落，data-i18n 键，对应 Base.astro 字典 */
  bodyI18n: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'between-design-and-code',
    category: 'c1',
    date: '2026.12.10',
    titleI18n: 'blog.p1.title',
    descI18n: 'blog.p1.desc',
    title: { zh: '设计与代码之间', en: 'Between Design and Code' },
    desc: { zh: '关于如何在设计与开发的交叉点上，找到属于自己的工作方式。', en: 'Finding my own way of working at the intersection of design and code.' },
    bodyI18n: ['blog.p1.b1', 'blog.p1.b2', 'blog.p1.b3'],
  },
  {
    slug: 'astro-esa-edge',
    category: 'c2',
    date: '2026.11.28',
    titleI18n: 'blog.p2.title',
    descI18n: 'blog.p2.desc',
    title: { zh: '把网站搬到边缘：Astro 与 ESA 实践', en: 'Moving to the Edge: Astro and ESA in Practice' },
    desc: { zh: '从静态构建到边缘部署，记录一次完整的迁移过程与踩坑心得。', en: 'From static builds to edge deployment — notes from a full migration.' },
    bodyI18n: ['blog.p2.b1', 'blog.p2.b2', 'blog.p2.b3'],
  },
  {
    slug: 'little-tools-i-built',
    category: 'c3',
    date: '2026.11.05',
    titleI18n: 'blog.p3.title',
    descI18n: 'blog.p3.desc',
    title: { zh: '我做过的那些小工具', en: 'The Little Tools I Built' },
    desc: { zh: '搜索、拼图、壁纸、刀模图——把日常里的小需求做成一个个趁手的工具。', en: 'Search, collage, wallpaper, die-line — turning everyday needs into handy tools.' },
    bodyI18n: ['blog.p3.b1', 'blog.p3.b2', 'blog.p3.b3'],
  },
  {
    slug: 'thoughts-on-color',
    category: 'c1',
    date: '2026.10.16',
    titleI18n: 'blog.p4.title',
    descI18n: 'blog.p4.desc',
    title: { zh: '关于配色的一些取舍', en: 'A Few Thoughts on Color' },
    desc: { zh: '黑白灰之外，如何用一点点主题色让界面保持克制又不失个性。', en: 'How a touch of accent color keeps an interface restrained yet distinctive.' },
    bodyI18n: ['blog.p4.b1', 'blog.p4.b2', 'blog.p4.b3'],
  },
  {
    slug: 'bypassing-reduced-motion',
    category: 'c2',
    date: '2026.09.30',
    titleI18n: 'blog.p5.title',
    descI18n: 'blog.p5.desc',
    title: { zh: '让动画绕过系统的「减少动态效果」', en: 'Bypassing Reduced Motion' },
    desc: { zh: '一次关于 Web Animations API 与 Windows 动效设置的排查笔记。', en: 'A debugging note on the Web Animations API and Windows motion settings.' },
    bodyI18n: ['blog.p5.b1', 'blog.p5.b2', 'blog.p5.b3'],
  },
  {
    slug: 'why-local-processing-matters',
    category: 'c3',
    date: '2026.09.12',
    titleI18n: 'blog.p6.title',
    descI18n: 'blog.p6.desc',
    title: { zh: '浏览器本地处理的意义', en: 'Why Local Processing Matters' },
    desc: { zh: '为什么我越来越倾向于把数据处理放在浏览器里，而不是上传到服务器。', en: 'Why I increasingly prefer processing data in the browser over uploading it.' },
    bodyI18n: ['blog.p6.b1', 'blog.p6.b2', 'blog.p6.b3'],
  },
];

export const categoryI18n: Record<BlogPost['category'], string> = {
  c1: 'blog.c1',
  c2: 'blog.c2',
  c3: 'blog.c3',
};
