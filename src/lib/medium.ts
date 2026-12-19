import { XMLParser } from 'fast-xml-parser';

export const MEDIUM_FEED = 'https://medium.com/feed/@thomaskidu';

export type MediumPost = {
  title: string;
  url: string;
  date: Date;
  excerpt: string;
  image?: string;
  tags: string[];
};

let cache: Promise<MediumPost[]> | undefined;

const text = (v: unknown): string => {
  if (v == null) return '';
  if (typeof v === 'object' && '#text' in (v as Record<string, unknown>)) return String((v as Record<string, unknown>)['#text']);
  return String(v);
};

const stripHtml = (html: string) =>
  html
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;/g, '’')
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

async function load(): Promise<MediumPost[]> {
  try {
    const res = await fetch(MEDIUM_FEED, {
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio build)' },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const parser = new XMLParser({ ignoreAttributes: false });
    const data = parser.parse(xml);
    const raw = data?.rss?.channel?.item ?? [];
    const items = Array.isArray(raw) ? raw : [raw];

    return items.map((it: Record<string, unknown>) => {
      const html = text(it['content:encoded']);
      const image = html.match(/<img[^>]+src="([^"]+)"/i)?.[1];
      const excerpt = stripHtml(html).slice(0, 220).replace(/\s+\S*$/, '') + '…';
      const cats = it.category ? (Array.isArray(it.category) ? it.category : [it.category]).map(text) : [];
      return {
        title: stripHtml(text(it.title)),
        url: text(it.link).split('?')[0],
        date: new Date(text(it.pubDate)),
        excerpt,
        image,
        tags: cats.slice(0, 3),
      };
    });
  } catch (err) {
    console.warn(`[blog] Could not load the Medium feed (${(err as Error).message}). Using local posts only.`);
    return [];
  }
}

/** Fetched once per build and shared by every page that needs it. */
export const getMediumPosts = () => (cache ??= load());
