// Minimal RSS 2.0 writer for the site's two feeds (/feed.xml and
// /news/feed.xml). Feeds are built at build time from the same JSON the pages
// read, so they refresh whenever the weekly data job rebuilds the site.

export interface RssItem {
  title: string;
  link: string;
  description?: string;
  pubDate: string; // YYYY-MM-DD
  categories?: string[];
  author?: string;
}

export interface RssChannel {
  title: string;
  link: string;
  selfLink: string;
  description: string;
  items: RssItem[];
}

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c] ?? c);
}

function rfc822(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

export function renderRss(channel: RssChannel): string {
  const lastBuild = channel.items[0]?.pubDate;
  const items = channel.items.map((item) => [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.link)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
    `      <pubDate>${rfc822(item.pubDate)}</pubDate>`,
    item.author ? `      <dc:creator>${escapeXml(item.author)}</dc:creator>` : '',
    item.description ? `      <description>${escapeXml(item.description)}</description>` : '',
    ...(item.categories ?? []).map((category) => `      <category>${escapeXml(category)}</category>`),
    '    </item>',
  ].filter(Boolean).join('\n'));

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${escapeXml(channel.title)}</title>`,
    `    <link>${escapeXml(channel.link)}</link>`,
    `    <atom:link href="${escapeXml(channel.selfLink)}" rel="self" type="application/rss+xml"/>`,
    `    <description>${escapeXml(channel.description)}</description>`,
    '    <language>en</language>',
    lastBuild ? `    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>` : '',
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].filter(Boolean).join('\n');
}

export function rssResponse(body: string): Response {
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
