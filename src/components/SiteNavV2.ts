// Menu và chân trang dùng chung cho giao diện v2 (mọi trang).
// Theo sitemap mới: NetIQ · Blue Coral · Ambrosia · Đào tạo · Nghiên cứu · Góc nhìn · Giới thiệu · Liên hệ.
export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

import { enPath, langFromPath, type Lang } from '../i18n/routes';

export const navV2: NavItem[] = [
  {
    label: 'NetIQ',
    href: '/netiq/',
    children: [
      { label: 'Tư vấn ONA', href: '/netiq/tu-van-ona/' },
      { label: 'Đào tạo AI', href: '/netiq/dao-tao-ai/' },
      { label: 'AI Champion', href: '/netiq/ai-champion/' },
      { label: 'Case study an ninh mạng', href: '/netiq/case-study/ona-an-ninh-mang/' },
    ],
  },
  {
    label: 'Blue Coral',
    href: '/blue-coral/',
    children: [
      { label: 'Phát triển phần mềm', href: '/blue-coral/phat-trien-phan-mem/' },
      { label: 'IT outsourcing', href: '/blue-coral/it-outsourcing/' },
      { label: 'Nền tảng AI', href: '/blue-coral/nen-tang-ai/' },
      { label: 'Tích hợp dữ liệu', href: '/blue-coral/tich-hop-du-lieu/' },
    ],
  },
  {
    label: 'Ambrosia',
    href: '/ambrosia/',
    children: [
      { label: 'Không gian', href: '/ambrosia/khong-gian/' },
      { label: 'Sự kiện doanh nghiệp', href: '/ambrosia/su-kien-doanh-nghiep/' },
      { label: 'Ẩm thực', href: '/ambrosia/am-thuc/' },
      { label: 'Tiệc riêng và tiệc cưới', href: '/ambrosia/tiec-rieng-tiec-cuoi/' },
    ],
  },
  { label: 'Đào tạo', href: '/dao-tao/' },
  { label: 'Nghiên cứu', href: '/nghien-cuu/' },
  { label: 'Góc nhìn', href: '/goc-nhin/' },
  { label: 'Giới thiệu', href: '/gioi-thieu/' },
  { label: 'Liên hệ', href: '/lien-he/' },
];

// Nhãn tiếng Anh, theo thứ tự và đường dẫn của navV2.
const enLabels: Record<string, string> = {
  '/netiq/tu-van-ona/': 'ONA consulting',
  '/netiq/dao-tao-ai/': 'AI training',
  '/netiq/ai-champion/': 'AI Champions',
  '/netiq/case-study/ona-an-ninh-mang/': 'Cybersecurity case study',
  '/blue-coral/phat-trien-phan-mem/': 'Software development',
  '/blue-coral/it-outsourcing/': 'IT outsourcing',
  '/blue-coral/nen-tang-ai/': 'AI platforms',
  '/blue-coral/tich-hop-du-lieu/': 'Data integration',
  '/ambrosia/khong-gian/': 'Spaces',
  '/ambrosia/su-kien-doanh-nghiep/': 'Corporate events',
  '/ambrosia/am-thuc/': 'Food & drink',
  '/ambrosia/tiec-rieng-tiec-cuoi/': 'Private parties & weddings',
  '/dao-tao/': 'Teaching',
  '/nghien-cuu/': 'Research',
  '/goc-nhin/': 'Insights',
  '/gioi-thieu/': 'About',
  '/lien-he/': 'Contact',
};

const enItem = (label: string, href: string) => ({ label: enLabels[href] ?? label, href: enPath(href) });

export const navV2En: NavItem[] = navV2.map((item) => ({
  ...enItem(item.label, item.href),
  children: item.children?.map((c) => enItem(c.label, c.href)),
}));

export const getNav = (lang: Lang) => (lang === 'en' ? navV2En : navV2);

// Trang con thuộc mục nào trên menu (để tô đậm mục đang xem).
const sectionOf: Record<string, string> = {
  '/khai-niem/': '/goc-nhin/',
  '/tai-nguyen/': '/goc-nhin/',
  '/cong-bo-khoa-hoc/': '/nghien-cuu/',
  '/truyen-thong/': '/gioi-thieu/',
  '/en/concepts/': '/en/insights/',
  '/en/resources/': '/en/insights/',
  '/en/publications/': '/en/research/',
  '/en/media/': '/en/about/',
};

const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
export const isCurrent = (currentPath: string, href: string) => norm(currentPath) === href;

export const activeNavHref = (currentPath: string) => {
  const path = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;
  const direct = getNav(langFromPath(path)).find((item) => path.startsWith(item.href));
  if (direct) return direct.href;
  const mapped = Object.keys(sectionOf).find((prefix) => path.startsWith(prefix));
  return mapped ? sectionOf[mapped] : undefined;
};

export const footerColsV2 = [
  {
    title: 'Ba trụ cột',
    links: [
      ['NetIQ: Tư vấn ONA và đào tạo AI', '/netiq/'],
      ['Blue Coral: Phần mềm và IT outsourcing', '/blue-coral/'],
      ['Ambrosia: Không gian sự kiện', '/ambrosia/'],
    ],
  },
  {
    title: 'Tài nguyên',
    links: [
      ['Góc nhìn', '/goc-nhin/'],
      ['Khái niệm ONA', '/khai-niem/'],
      ['Công bố khoa học', '/cong-bo-khoa-hoc/'],
      ['Truyền thông', '/truyen-thong/'],
    ],
  },
  {
    title: 'Kết nối',
    links: [
      ['LinkedIn', 'https://www.linkedin.com/in/duydangpham/'],
      ['Google Scholar', 'https://scholar.google.com.vn/citations?user=lkYFFvAAAAAJ'],
      ['ORCID', 'https://orcid.org/0000-0002-7798-6635'],
      ['Liên hệ', '/lien-he/'],
    ],
  },
];

export const footerColsV2En = [
  {
    title: 'Three pillars',
    links: [
      ['NetIQ: ONA consulting and AI training', '/en/netiq/'],
      ['Blue Coral: Software and IT outsourcing', '/en/blue-coral/'],
      ['Ambrosia: Event venue', '/en/ambrosia/'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Insights', '/en/insights/'],
      ['ONA concepts', '/en/concepts/'],
      ['Publications', '/en/publications/'],
      ['Media', '/en/media/'],
    ],
  },
  {
    title: 'Connect',
    links: [
      ['LinkedIn', 'https://www.linkedin.com/in/duydangpham/'],
      ['Google Scholar', 'https://scholar.google.com.vn/citations?user=lkYFFvAAAAAJ'],
      ['ORCID', 'https://orcid.org/0000-0002-7798-6635'],
      ['Contact', '/en/contact/'],
    ],
  },
];

export const getFooterCols = (lang: Lang) => (lang === 'en' ? footerColsV2En : footerColsV2);
