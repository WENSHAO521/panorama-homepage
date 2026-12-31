import type { APIRoute } from 'astro';
import { getAnnouncements } from '@/data/announcements';
import { rssFeeds, site } from '@/data/site';
import { renderRss, rssResponse } from '@/lib/feeds/rss';

// Announcements from the Group, its journals and the Research Institute, the
// same list /news/ shows.
export const GET: APIRoute = () => {
  const announcements = getAnnouncements('en').sort((a, b) => b.date.localeCompare(a.date));

  return rssResponse(renderRss({
    title: `${site.name}: announcements`,
    link: `${site.url}/news/`,
    selfLink: `${site.url}${rssFeeds.announcements}`,
    description: 'Notices, calls for papers and platform updates from Panorama Scholarly Group and its scholarly network.',
    items: announcements.map((item) => ({
      title: item.title,
      link: item.href.startsWith('/') ? `${site.url}${item.href}` : item.href,
      pubDate: item.date,
      description: item.summary,
      categories: [item.sourceLabel, item.type].filter(Boolean),
    })),
  }));
};
