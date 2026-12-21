import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import starlight from '@astrojs/starlight'
import { dirname, join } from 'node:path'
import { visit } from 'unist-util-visit'
import map from './generated-map.json' with { type: 'json' }

const sources = new Map(Object.entries(map.routes).map(([file, slug]) => [slug, file]))
function repositoryMarkdown() {
  return (tree, file) => {
    const slug = file.path.split('/content/docs/').pop().replace(/\.md$/, '')
    const source = sources.get(slug)
    if (!source) return
    visit(tree, node => {
      if (node.type === 'html') {
        const anchor = node.value.match(/^<a (?:name|id)="([\p{L}\p{N}_-]+)">$/u)
        if (anchor) node.value = '<a id="' + anchor[1] + '"></a>'
        else if (node.value === '</a>') node.value = ''
        else node.type = 'text'
      }
      if (!['link', 'image', 'definition'].includes(node.type)) return
      if (/^(https?:|mailto:|#)/i.test(node.url)) return
      if (/^[^/?#]*:|^\/\//.test(node.url)) throw Error('Invalid link in ' + source)
      const [, path, suffix] = node.url.match(/^([^?#]*)(.*)$/)
      const target = path ? join(dirname(source), decodeURIComponent(path)) : source
      const route = map.routes[target] ?? map.routes[join(target, 'README.md')]
      if (route) node.url = '/docs/' + route + '/' + suffix
      else if (target.startsWith('assets/')) node.url = '/docs/' + target + suffix
      else node.url = 'https://github.com/BuildAIWorld/docs/blob/main/' + target + suffix
    })
  }
}

export default defineConfig({
  site: 'https://buildaiworld.github.io',
  base: '/docs',
  trailingSlash: 'always',
  publicDir: './generated',
  markdown: { processor: unified({ remarkPlugins: [repositoryMarkdown], smartypants: false }) },
  integrations: [starlight({
    title: 'My AI World',
    favicon: '/assets/logo.svg',
    locales: { root: { label: '简体中文', lang: 'zh-CN' } },
    sidebar: map.navigation,
    pagefind: { index: { includeCharacters: '-' } },
    social: [
      { icon: 'external', label: '项目官网', href: 'https://buildaiworld.github.io/' },
      { icon: 'github', label: 'GitHub', href: 'https://github.com/BuildAIWorld/docs' },
    ],
    components: { Hero: './src/Hero.astro', SiteTitle: './src/SiteTitle.astro' },
    customCss: ['./src/site.css'],
  })],
})
