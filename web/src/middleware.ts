import { defineMiddleware } from 'astro:middleware';
import { wrapChineseWords } from '@/lib/text/chineseWords';

// Chinese pages: every line of text breaks between words, never inside one.
// No browser can do this for Chinese, so the word boundaries go into the HTML.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!context.currentLocale?.startsWith('zh')) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  return new Response(wrapChineseWords(await response.text()), { status: response.status, headers: response.headers });
});
