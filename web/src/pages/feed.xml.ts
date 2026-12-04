import type { APIRoute } from 'astro';
import articleData from '@/data/articles.json';
import { rssFeeds, site } from '@/data/site';
import { renderRss, rssResponse } from '@/lib/feeds/rss';
import { isRetractedArticle } from '@/lib/articleFilter.mjs';

// New articles across the Group's journals, newest first. Same source as the
// homepage "Latest articles" list (refreshed weekly from each journal's OAI feed).
interface Article {
  title: string;
  authors?: string[];
  journal: string;
  publishedAt: string;
  url: string;
  summary?: string;
}

export const GET: APIRoute = () => {
  const articles = (articleData.articles as Article[])
    .filter((article) => article.url && article.publishedAt && !isRetractedArticle(article))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 50);

  return rssResponse(renderRss({
    title: `${site.name}: new articles`,
    link: `${site.url}/journals/`,
    selfLink: `${site.url}${rssFeeds.articles}`,
    description: 'New peer-reviewed articles from the journals of Panorama Scholarly Group.',
    items: articles.map((article) => ({
      title: article.title,
      link: article.url,
      pubDate: article.publishedAt,
      author: article.authors?.join(', '),
      description: [article.journal, article.summary].filter(Boolean).join('. '),
      categories: [article.journal],
    })),
  }));
};
