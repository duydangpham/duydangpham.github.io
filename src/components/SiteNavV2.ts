// Menu và chân trang dùng chung cho giao diện v2 (mọi trang).
// Theo sitemap mới: NetIQ · Blue Coral · Ambrosia · Đào tạo · Nghiên cứu · Góc nhìn · Giới thiệu · Liên hệ.
export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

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

// Trang con thuộc mục nào trên menu (để tô đậm mục đang xem).
const sectionOf: Record<string, string> = {
  '/khai-niem/': '/goc-nhin/',
  '/tai-nguyen/': '/goc-nhin/',
  '/cong-bo-khoa-hoc/': '/nghien-cuu/',
  '/truyen-thong/': '/gioi-thieu/',
  '/tu-van/': '/netiq/',
  '/su-kien/': '/ambrosia/',
};

const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
export const isCurrent = (currentPath: string, href: string) => norm(currentPath) === href;

export const activeNavHref = (currentPath: string) => {
  const path = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;
  const direct = navV2.find((item) => path.startsWith(item.href));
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
