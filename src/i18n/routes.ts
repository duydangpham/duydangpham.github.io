// Bản đồ URL tiếng Việt ↔ tiếng Anh.
// Mọi trang tiếng Anh nằm dưới /en/ với đường dẫn tiếng Anh. Thêm một dòng ở đây khi thêm trang mới,
// để nút chuyển ngôn ngữ, thẻ hreflang và sitemap tự nhận.

export type Lang = 'vi' | 'en';

export const routePairs: [vi: string, en: string][] = [
  ['/', '/en/'],
  ['/gioi-thieu/', '/en/about/'],
  ['/dao-tao/', '/en/teaching/'],
  ['/nghien-cuu/', '/en/research/'],
  ['/cong-bo-khoa-hoc/', '/en/publications/'],
  ['/truyen-thong/', '/en/media/'],
  ['/lien-he/', '/en/contact/'],
  ['/tai-nguyen/', '/en/resources/'],

  ['/netiq/', '/en/netiq/'],
  ['/netiq/tu-van-ona/', '/en/netiq/ona-consulting/'],
  ['/netiq/dao-tao-ai/', '/en/netiq/ai-training/'],
  ['/netiq/ai-champion/', '/en/netiq/ai-champion/'],
  ['/netiq/case-study/ona-an-ninh-mang/', '/en/netiq/case-study/ona-cybersecurity/'],

  ['/blue-coral/', '/en/blue-coral/'],
  ['/blue-coral/phat-trien-phan-mem/', '/en/blue-coral/software-development/'],
  ['/blue-coral/it-outsourcing/', '/en/blue-coral/it-outsourcing/'],
  ['/blue-coral/nen-tang-ai/', '/en/blue-coral/ai-platforms/'],
  ['/blue-coral/tich-hop-du-lieu/', '/en/blue-coral/data-integration/'],

  ['/ambrosia/', '/en/ambrosia/'],
  ['/ambrosia/khong-gian/', '/en/ambrosia/spaces/'],
  ['/ambrosia/su-kien-doanh-nghiep/', '/en/ambrosia/corporate-events/'],
  ['/ambrosia/am-thuc/', '/en/ambrosia/dining/'],
  ['/ambrosia/tiec-rieng-tiec-cuoi/', '/en/ambrosia/private-parties-weddings/'],

  ['/khai-niem/', '/en/concepts/'],
  ['/khai-niem/phan-tich-mang-luoi-to-chuc/', '/en/concepts/organizational-network-analysis/'],
  ['/khai-niem/nguoi-tien-phong-ai/', '/en/concepts/ai-champions/'],
  ['/khai-niem/ona/', '/en/concepts/ona/'],
  ['/khai-niem/ona/mat-do-mang-luoi/', '/en/concepts/ona/network-density/'],
  ['/khai-niem/ona/muc-do-tap-trung-mang-luoi/', '/en/concepts/ona/network-centralization/'],
  ['/khai-niem/ona/dyad-va-tinh-tuong-ho/', '/en/concepts/ona/dyads-and-reciprocity/'],
  ['/khai-niem/ona/triad-va-khep-kin/', '/en/concepts/ona/triads-and-closure/'],
  ['/khai-niem/ona/clique-va-community/', '/en/concepts/ona/cliques-and-communities/'],
  ['/khai-niem/ona/do-trung-tam/', '/en/concepts/ona/centrality/'],

  ['/goc-nhin/', '/en/insights/'],
  ['/goc-nhin/chuyen-muc/quan-tri-thay-doi/', '/en/insights/change-management/'],
  ['/goc-nhin/ona-quan-tri-thay-doi/', '/en/insights/ona-for-change-management/'],
  ['/goc-nhin/chon-change-agent/', '/en/insights/choosing-change-agents/'],
  ['/goc-nhin/to-chuc-phi-chinh-thuc/', '/en/insights/informal-organization/'],
  ['/goc-nhin/khang-cu-thay-doi-mang-luoi/', '/en/insights/resistance-to-change-networks/'],
  ['/goc-nhin/ona-adkar-kotter/', '/en/insights/ona-adkar-kotter/'],
  ['/goc-nhin/sap-nhap-tai-co-cau-ona/', '/en/insights/mergers-restructuring-ona/'],
  ['/goc-nhin/do-luong-thay-doi-truoc-sau/', '/en/insights/measuring-change-before-after/'],
];

const viToEn = new Map(routePairs);
const enToVi = new Map(routePairs.map(([vi, en]) => [en, vi]));

const norm = (path: string) => {
  const clean = path.split(/[?#]/)[0] || '/';
  return clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
};

export const langFromPath = (path: string): Lang => (norm(path).startsWith('/en/') ? 'en' : 'vi');

/** Đường dẫn bản ngôn ngữ kia của trang này, nếu có. */
export function alternatePath(path: string): string | undefined {
  const p = norm(path);
  return langFromPath(p) === 'en' ? enToVi.get(p) : viToEn.get(p);
}

/** Cặp đường dẫn {vi, en} của trang, dùng cho hreflang. */
export function pagePair(path: string): { vi?: string; en?: string } {
  const p = norm(path);
  return langFromPath(p) === 'en' ? { en: p, vi: enToVi.get(p) } : { vi: p, en: viToEn.get(p) };
}

/** Đổi một đường dẫn tiếng Việt sang bản tiếng Anh tương ứng (giữ nguyên #anchor). */
export function enPath(viPath: string): string {
  const [path, hash] = viPath.split('#');
  const mapped = viToEn.get(norm(path));
  if (!mapped) return viPath;
  return hash ? `${mapped}#${hash}` : mapped;
}

/** Trả đường dẫn theo ngôn ngữ: giữ nguyên cho tiếng Việt, đổi sang /en/ cho tiếng Anh khi có bản dịch. */
export const localizePath = (viPath: string, lang: Lang) => (lang === 'en' ? enPath(viPath) : viPath);
