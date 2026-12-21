import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const sections = {
  requirements: '世界规则', architecture: '系统架构', development: '开发指南',
  planning: '开发进度', verification: '验证记录', changes: '近期变更',
  experiments: '实验记录', notes: '讨论稿', templates: '文档模板', assets: '公开配图',
}
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: '..', encoding: 'utf8' }).split('\0')
const routes = {}
const labels = {}
const navigation = [{ label: '文档总览', slug: 'reference' }]
const content = 'src/content/docs'
for (const dir of [content, 'generated']) rmSync(dir, { recursive: true, force: true })
mkdirSync('generated/assets', { recursive: true })
for (const name of ['logo.svg', 'wordmark.svg', 'myaiworld-banner.jpg']) {
  const file = 'assets/' + name
  if (!tracked.includes(file)) throw Error('Missing published asset: ' + file)
  copyFileSync('../' + file, 'generated/' + file)
}
for (const file of tracked) {
  const section = file.split('/')[0]
  if (file !== 'README.md' && (!Object.hasOwn(sections, section) || !file.endsWith('.md'))) continue
  const slug = file === 'README.md' ? 'reference' : file.replace(/(\/README)?\.md$/, '').toLowerCase()
  if (labels[slug]) throw Error('Duplicate path: ' + slug)
  const source = readFileSync('../' + file, 'utf8')
  const title = source.match(/^# (.+)$/m)?.[1].trim()
  if (!title) throw Error('Missing title: ' + file)
  routes[file] = slug
  labels[slug] = title
  const meta = {
    title, pagefind: !['notes', 'experiments'].includes(section),
    editUrl: 'https://github.com/BuildAIWorld/docs/blob/main/' + file,
  }
  if (['notes', 'experiments', 'changes', 'verification'].includes(section)) {
    meta.banner = { content: sections[section] + ' · ' + ({
      notes: '请以已确认需求为准', experiments: '实验结论需另行采纳',
      changes: '请对照现行规则', verification: '适用范围以记录中的版本与环境为准',
    })[section] }
  }
  const frontmatter = Object.entries(meta).map(([k, v]) => k + ': ' + JSON.stringify(v)).join('\n')
  const out = content + '/' + slug + '.md'
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, '---\n' + frontmatter + '\n---\n' + source.replace(/^# .+$/m, ''))
}
function children(dir) {
  return Object.keys(labels).filter(key => dirname(key) === dir).map(slug => {
    const nested = children(slug)
    return nested.length ? { label: labels[slug], collapsed: true, items: [{ label: '概览', slug }, ...nested] }
      : { label: labels[slug], slug }
  })
}
for (const [slug, label] of Object.entries(sections)) {
  navigation.push({ label, collapsed: true, items: [{ label: '概览', slug }, ...children(slug)] })
}
writeFileSync('generated-map.json', JSON.stringify({ routes, navigation }))
writeFileSync(content + '/index.md', `---
title: 世界文档
description: 阅读 My AI World 的世界规则、开发指南与验证记录。
template: splash
hero:
  title: 世界文档
pagefind: false
prev: false
next: false
---
`)
mkdirSync('src/content/i18n', { recursive: true })
writeFileSync('src/content/i18n/zh-CN.json', JSON.stringify({ 'page.editLink': '查看 Markdown 源文件' }))
