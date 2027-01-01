// Covers and publication statuses checked against the book platform catalogue (31 December 2026).
// Keep these featured records aligned with the catalogue when a forthcoming title is published.
// Shown on the Books page and on the homepage.
export const bookShelf = [
  { src: '/images/books/bk1.jpg', title: '禅宗与佛教中国化论集', lang: 'zh-Hans', slug: 'chan-buddhism-sinicization-collected-essays-cn', status: 'published' },
  { src: '/images/books/bk2.jpg', title: 'The Weight of Institutions', lang: 'en', slug: 'weight-of-institutions', status: 'forthcoming' },
  { src: '/images/books/bk3.jpg', title: '中国发展战略与政策实践', lang: 'zh-Hans', slug: 'china-development-strategy-policy-practice-cn', status: 'forthcoming' },
  { src: '/images/books/bk4.jpg', title: '中國官僚政治研究', lang: 'zh-Hant', slug: 'chinese-bureaucratic-politics-study-tc', status: 'forthcoming' },
  { src: '/images/books/bk5.jpg', title: '近代中國的百年改革史（1912–2022）', lang: 'zh-Hant', slug: 'century-of-reform-modern-china-1912-2022', status: 'forthcoming' },
] as const;
