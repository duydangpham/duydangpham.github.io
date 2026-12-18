import type { APIRoute } from 'astro';

import { changeManagementPath, getPublishedPosts, getPostUrl } from '../utils/posts';
import { getOnaArticles, getOnaArticlePath, onaSeriesPath } from '../utils/ona';
import { pagePair } from '../i18n/routes';

const SITE_URL = 'https://drduydangpham.com';

const staticRoutes = [
  '/',
  '/dao-tao/',
  '/netiq/',
  '/netiq/tu-van-ona/',
  '/netiq/dao-tao-ai/',
  '/netiq/ai-champion/',
  '/netiq/case-study/ona-an-ninh-mang/',
  '/blue-coral/',
  '/blue-coral/phat-trien-phan-mem/',
  '/blue-coral/it-outsourcing/',
  '/blue-coral/nen-tang-ai/',
  '/blue-coral/tich-hop-du-lieu/',
  '/ambrosia/',
  '/ambrosia/khong-gian/',
  '/ambrosia/su-kien-doanh-nghiep/',
  '/ambrosia/am-thuc/',
  '/ambrosia/tiec-rieng-tiec-cuoi/',
  '/gioi-thieu/',
  '/nghien-cuu/',
  '/goc-nhin/',
  changeManagementPath,
  '/tai-nguyen/',
  '/truyen-thong/',
  '/cong-bo-khoa-hoc/',
  '/lien-he/',
  '/khai-niem/',
  '/khai-niem/phan-tich-mang-luoi-to-chuc/',
  '/khai-niem/nguoi-tien-phong-ai/',
  onaSeriesPath,
];

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function toAbsoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export const GET: APIRoute = async () => {
  const [posts, onaArticles] = await Promise.all([getPublishedPosts(), getOnaArticles()]);

  const staticEntries = staticRoutes.map((path) => {
    return {
      loc: toAbsoluteUrl(path),
    };
  });

  const postEntries = posts.map((post) => {
    const lastModified = post.data.updatedDate ?? post.data.date;

    return {
      loc: toAbsoluteUrl(getPostUrl(post)),
      lastmod: lastModified.toISOString(),
    };
  });

  const onaEntries = onaArticles.map((article) => ({
    loc: toAbsoluteUrl(getOnaArticlePath(article.id)),
    lastmod: article.data.published.toISOString().slice(0, 10),
  }));
  const viEntries: { loc: string; lastmod?: string; alternates?: [string, string][] }[] = [...staticEntries, ...postEntries, ...onaEntries];
  // Trang có bản tiếng Anh: thêm URL /en/ và khai báo hreflang cho cả hai bản.
  const allEntries = viEntries.flatMap((entry) => {
    const pair = pagePair(new URL(entry.loc).pathname);
    if (!pair.vi || !pair.en) return [entry];
    const alternates: [string, string][] = [
      ['vi', toAbsoluteUrl(pair.vi)],
      ['en', toAbsoluteUrl(pair.en)],
      ['x-default', toAbsoluteUrl(pair.vi)],
    ];
    return [
      { ...entry, alternates },
      { loc: toAbsoluteUrl(pair.en), lastmod: entry.lastmod, alternates },
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allEntries
  .map((entry) => {
    const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
    const links = (entry.alternates ?? [])
      .map(([code, href]) => `\n    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(href)}"/>`)
      .join('');

    return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${lastmod}${links}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
