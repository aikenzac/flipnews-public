import { CFG } from '../config'
import type { Card } from '../types'

async function fetchWithFallback(url: string): Promise<string> {
  const candidates = [
    // 1) Proxy .env (AllOrigins par défaut)
    (u: string) => `${CFG.CORS_PROXY}${encodeURIComponent(u)}`,
    // 2) r.jina.ai sans CORS (HTTP)
    (u: string) => `https://r.jina.ai/http://${u.replace(/^https?:\/\//, '')}`,
    // 3) r.jina.ai (HTTPS)
    (u: string) => `https://r.jina.ai/https://${u.replace(/^https?:\/\//, '')}`,
  ]
  let lastErr: any
  for (const build of candidates) {
    try {
      const res = await fetch(build(url))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.text()
    } catch (e) {
      lastErr = e
      console.warn('RSS proxy fallback failed:', e)
      continue
    }
  }
  throw lastErr || new Error('RSS fetch failed')
}

function text(el: Element | null | undefined) {
  return el?.textContent?.trim() || undefined
}
function excerpt(it: Element) {
  const raw = text(it.querySelector('description, content, content\\:encoded, summary'))
  if (!raw) return
  const tmp = document.createElement('div')
  tmp.innerHTML = raw
  const clean = tmp.textContent || tmp.innerText || ''
  return clean.replace(/\s+/g, ' ').trim().slice(0, 200) + (clean.length > 200 ? '…' : '')
}
function image(it: Element, title: string, index: number) {
  const enc = it.querySelector('content\\:encoded')
  if (enc) {
    const html = enc.textContent || ''
    const m = html.match(/<img[^>]+src=["']([^"']+)["']/i)
    if (m) return m[1]
  }
  const media = it.querySelector('media\\:content, enclosure')
  const url = media?.getAttribute('url')
  if (url) return url
  return `https://picsum.photos/seed/${encodeURIComponent(title)}-${index}/800/500`
}

function parseRSS(xml: string, sourceUrl: string): Card[] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  const items = Array.from(doc.querySelectorAll('item, entry'))
  const host = new URL(sourceUrl).hostname
  return items.slice(0, 12).map((it, i) => {
    const title = text(it.querySelector('title')) || '(Sans titre)'
    const link = it.querySelector('link')?.getAttribute('href') || text(it.querySelector('link')) || sourceUrl
    const pub = text(it.querySelector('pubDate, updated, published, dc\\:date')) || new Date().toISOString()
    return {
      id: `${host}-${i}-${pub}`,
      title,
      link: (link || sourceUrl).trim(),
      source: host,
      publishedAt: new Date(pub).toISOString(),
      excerpt: excerpt(it),
      image: image(it, title, i),
      kind: 'news' as const,
    }
  })
}

export async function loadRSS(feeds: string[]): Promise<Card[]> {
  const out: Card[] = []
  for (const f of feeds) {
    try {
      const xml = await fetchWithFallback(f)
      out.push(...parseRSS(xml, f))
    } catch (e) {
      console.warn('Erreur RSS pour', f, e)
    }
  }
  return out
}
