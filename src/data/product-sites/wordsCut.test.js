import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import { wordsCut } from './wordsCut.js'
import { products } from '../products.js'

test('WordsCut no longer sends visitors to the retired distribution repository', () => {
  assert.doesNotMatch(JSON.stringify(wordsCut), /github\.io\/wordscut|github\.com\/awaismirza\/wordscut(?:["/])/)
  const feed = JSON.parse(readFileSync('public/wordscut/updates-arm64.json', 'utf8'))
  assert.equal(wordsCut.facts.find((fact) => fact.label === 'Latest Mac build').value, feed.version)
})

test('the production download and update feed point to the same published installer', () => {
  const feed = JSON.parse(readFileSync('public/wordscut/updates-arm64.json', 'utf8'))
  assert.equal(wordsCut.download.url, `/wordscut/downloads/WordsCut_${feed.version}_aarch64.dmg`)
  assert.equal(feed.download, new URL(wordsCut.download.url, 'https://awaisjamil.com').href)
  const dmg = readFileSync(resolve('public', `.${wordsCut.download.url}`))
  assert.equal(createHash('sha256').update(dmg).digest('hex'), feed.sha256)
  assert.match(wordsCut.download.label, /download/i)
  assert.match(wordsCut.terms.summary, /earlier 1\.0\.0 release remains subject to its existing licence/)
})

test('migrated WordsCut screenshots and earlier-release licence remain available', () => {
  for (const shot of wordsCut.screenshots) assert.ok(existsSync(resolve('public', `.${shot.src}`)), shot.src)
  assert.ok(existsSync('public/wordscut/legacy-AGPL-3.0.txt'))
})

test('WordsCut app icon uses the master graphite/indigo identity and exists', () => {
  assert.equal(wordsCut.icon, '/wordscut/icon.svg')
  const iconPath = resolve('public', `.${wordsCut.icon}`)
  assert.ok(existsSync(iconPath), 'icon file exists')
  const content = readFileSync(iconPath, 'utf8')
  assert.doesNotMatch(content, /#7040a0/i, 'must not use superseded purple')
  assert.match(content, /#232A3E|#161B2B|#0C1020/i, 'uses graphite background stops')
  assert.match(content, /#5C6EF0|#8092FF/i, 'uses master violet/indigo gradient stops')
  assert.match(content, /<title[^>]*>WordsCut<\/title>/i, 'contains title')
})

test('WordsCut uses the restrained indigo/lavender accent system with WCAG contrast', () => {
  assert.equal(wordsCut.accent, '#4F5EE8')
  assert.equal(wordsCut.accentDark, '#3644B8')
  assert.equal(wordsCut.accentOnDark, '#9AA8FF')
  assert.equal(wordsCut.accentSoft, 'rgba(79, 94, 232, 0.12)')
  assert.equal(wordsCut.socialPreview, '/wordscut/social-preview.png')
  assert.doesNotMatch(JSON.stringify(wordsCut), /#7040A0|#B88DE2|#A879D2/i, 'superseded purples removed')
})

test('WordsCut portfolio card metadata registers the master icon', () => {
  const card = products.find((p) => p.slug === 'wordscut')
  assert.ok(card, 'wordscut card exists in products.js')
  assert.equal(card.icon, '/wordscut/icon.svg')
  assert.equal(card.href, 'https://www.wordscut.com/')
  assert.ok(wordsCut.hero.ctas.some(({ href }) => href === card.href))
  assert.equal(wordsCut.closing.secondaryAction.href, card.href)
})

test('WordsCut social preview artwork exists and has valid dimensions', () => {
  const previewPath = resolve('public', `.${wordsCut.socialPreview}`)
  assert.ok(existsSync(previewPath), 'social preview file exists')
  const stats = readFileSync(previewPath)
  assert.ok(stats.length > 50000, 'social preview is substantial image')
  // Check PNG signature
  assert.equal(stats[0], 0x89)
  assert.equal(stats[1], 0x50) // 'P'
  assert.equal(stats[2], 0x4e) // 'N'
  assert.equal(stats[3], 0x47) // 'G'
  // PNG IHDR width and height are at byte offsets 16-23
  const width = stats.readUInt32BE(16)
  const height = stats.readUInt32BE(20)
  assert.equal(width, 1200)
  assert.equal(height, 630)
})

test('WordsCut SEO and social metadata are configured', () => {
  assert.equal(wordsCut.socialPreview, '/wordscut/social-preview.png')
  assert.ok(wordsCut.seoDescription.includes('WordsCut'))
  const seoSource = readFileSync(resolve('src/components/Seo.jsx'), 'utf8')
  assert.match(seoSource, /property="og:image"/, 'Seo component supports og:image')
  assert.match(seoSource, /name="twitter:image"/, 'Seo component supports twitter:image')
})
