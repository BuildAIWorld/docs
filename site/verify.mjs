import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { load } from 'cheerio'
import map from './generated-map.json' with { type: 'json' }

const pages = new Map()
const links = []
let indexed = 0
for (const slug of ['', ...Object.values(map.routes)]) {
  const path = '/docs/' + (slug ? slug + '/' : '')
  const $ = load(readFileSync('dist/' + path.slice(6) + 'index.html'))
  const search = !!slug && !/^(notes|experiments)(\/|$)/.test(slug)
  assert.equal($('[data-pagefind-body]').length, Number(search), path)
  indexed += Number(search)
  assert.equal($('main h1').length, 1, path)
  pages.set(path, new Set($('[id]').map((_, el) => el.attribs.id).get()))
  for (const element of $('a[href],link[href],img[src],script[src]')) {
    const { href, src } = element.attribs
    const url = new URL(href ?? src, 'https://buildaiworld.github.io' + path)
    if (url.origin !== 'https://buildaiworld.github.io' || url.pathname === '/') continue
    if (!url.pathname.startsWith('/docs/') && (href ?? src).startsWith('https:')) continue
    links.push([path, decodeURIComponent(url.pathname), decodeURIComponent(url.hash.slice(1))])
  }
}
const errors = new Set()
for (const [from, path, fragment] of links) {
  const ids = pages.get(path)
  if (!path.startsWith('/docs/') || (ids ? fragment && !ids.has(fragment) :
    path.endsWith('/') || !existsSync('dist/' + path.slice(6)))) {
    errors.add(from + ' → ' + path + (fragment ? '#' + fragment : ''))
  }
}
if (errors.size) throw Error([...errors].join('\n'))
const index = JSON.parse(readFileSync('dist/pagefind/pagefind-entry.json'))
assert.equal(index.languages['zh-cn'].page_count, indexed)
console.log(pages.size, 'pages,', links.length, 'links and assets,', indexed, 'searchable pages')
for (const name of ['文档树与职责', '按阶段查找', '按主题查找', '维护约定']) {
  assert.ok(pages.get('/docs/reference/').has(name), name)
}
