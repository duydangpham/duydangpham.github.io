import { getCollection } from 'astro:content';

export const onaSeriesPath = '/khai-niem/ona/';
export const onaSeriesTitle = 'Khái niệm ONA ở ba cấp độ';

export const onaLevels = [
  { id: 'network', label: 'Toàn mạng lưới', english: 'Network', question: 'Các mối quan hệ phân bố thế nào trong toàn bộ tổ chức?' },
  { id: 'subgroup', label: 'Cặp và nhóm nhỏ', english: 'Dyads, triads và cliques', question: 'Ai làm việc trực tiếp với ai, và những nhóm nào gắn kết?' },
  { id: 'node', label: 'Cá nhân', english: 'Node', question: 'Vị trí của một người giúp họ hỗ trợ thay đổi theo cách nào?' },
] as const;

export function getOnaArticlePath(slug: string) {
  return `${onaSeriesPath}${slug}/`;
}

export async function getOnaArticles() {
  const articles = await getCollection('ona');
  return articles.sort((a, b) => a.data.order - b.data.order);
}

export function getOnaBreadcrumbSchema(site: URL, article?: { title: string; path: string }) {
  const trail = [
    { title: 'Tài nguyên', path: '/tai-nguyen/' },
    { title: 'Khái niệm', path: '/khai-niem/' },
    { title: onaSeriesTitle, path: onaSeriesPath },
  ];
  if (article) trail.push(article);

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ title, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: title,
      item: new URL(path, site).href,
    })),
  };
}
