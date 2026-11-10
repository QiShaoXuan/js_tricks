import { defineConfig } from 'vitepress'

const base = '/js_tricks/'
const description = '常用的js方法，js_tricks'

export default defineConfig({
  title: 'js tricks',
  description,
  lang: 'zh-CN',
  base,
  outDir: '../dist',
  appearance: false,
  rewrites: (page) => page.replace(/(^|\/)README\.md$/, '$1index.md'),
  head: [
    ['link', { rel: 'icon', href: `${base}images/favicon.png` }],
    ['meta', { name: 'theme-color', content: '#00adb5' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['meta', { name: 'msapplication-TileColor', content: '#00adb5' }],
    ['meta', { itemprop: 'description', content: description }],
    ['meta', { itemprop: 'name', content: 'js_trick' }],
    ['meta', { itemprop: 'image', content: `${base}images/favicon.png` }],
  ],
  markdown: {
    theme: 'github-dark',
    headers: { level: [2] },
  },
  themeConfig: {
    siteTitle: false,
    nav: [
      { text: 'css tricks', link: 'https://qishaoxuan.github.io/css_tricks/' },
      { text: 'blog', link: 'https://qishaoxuan.github.io/blog/' },
      { text: 'GitHub', link: 'https://github.com/QiShaoXuan/js_tricks' },
    ],
    sidebar: [
      { text: '文档对象 DOM', link: '/dom/' },
      { text: '浏览器对象 BOM', link: '/bom/' },
      { text: '数组 Array', link: '/array/' },
      { text: '日期 date', link: '/date/' },
      { text: '数字 Number', link: '/number/' },
      { text: 'cookie', link: '/cookie/' },
    ],
    outline: { label: '本页目录' },
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    docFooter: { prev: '上一篇', next: '下一篇' },
    search: { provider: 'local' },
  },
})
