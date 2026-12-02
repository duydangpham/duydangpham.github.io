import type { APIRoute } from 'astro';

import { changeManagementPath, getPublishedPosts, getPostUrl } from '../utils/posts';
import { getOnaArticles, getOnaArticlePath, onaSeriesPath } from '../utils/ona';

const SITE_URL = 'https://drduydangpham.com';

const staticRoutes = [
  '/',
  '/dao-tao/',
  '/tu-van/',
  '/su-kien/',
  '/thuong-thuc/',
  '/gioi-thieu/',
  '/nghien-cuu/',
  '/netiq/',
  '/goc-nhin/',
  changeManagementPath,
  '/tai-nguyen/',
  '/truyen-thong/',
  '/cong-bo-khoa-hoc/',
  '/lien-he/',
  '/khai-niem/',
  '/khai-niem/phan-tich-mang-luoi-to-chuc/',
  '/khai-niem/nguoi-tien-phong-ai/',
  '/khai-niem/do-trung-tam-trung-gian/',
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
  const allEntries = [...staticEntries, ...postEntries, ...onaEntries];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map((entry) => {
    const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';

    return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${lastmod}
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
