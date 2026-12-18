// Schema cho ba trang trụ cột: NetIQ, Blue Coral, Ambrosia.
// Quy tắc (đã chốt 17/12/2026):
// - NetIQ dùng lại @id đang có trên site (#netiq) để Person và các trang cũ trỏ đúng một thực thể.
// - Blue Coral: thương hiệu chuyên phát triển phần mềm và IT outsourcing, làm việc cùng NetIQ.
//   Không url, không sameAs, không thông tin liên hệ của Blue Coral; không parentOrganization hay brand trỏ về NetIQ.
// - Ambrosia: không nối với Person. Không có thuộc tính nào trỏ từ Duy sang Ambrosia.
// - Không nêu tên phương pháp hay thuật toán cụ thể của NetIQ.

export const SITE = 'https://drduydangpham.com';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;
export const NETIQ_ID = `${SITE}/#netiq`;
export const BLUE_CORAL_ID = `${SITE}/blue-coral/#organization`;
export const AMBROSIA_ID = 'https://ambrosia.vn/#venue';

export const NETIQ_EMAIL = 'hello@netiq.vn';

const abs = (path: string) => new URL(path, SITE).toString();

export interface FaqItem {
  question: string;
  answer: string;
}

export const netiqNode = {
  '@type': 'ProfessionalService',
  '@id': NETIQ_ID,
  name: 'NetIQ',
  alternateName: 'NetIQ Việt Nam',
  description:
    'NetIQ là công ty tư vấn phân tích mạng lưới tổ chức (ONA) và đào tạo AI tại Việt Nam. NetIQ đo mạng lưới quan hệ trong tổ chức bằng dữ liệu để chọn người dẫn dắt thay đổi, thiết kế chương trình đào tạo AI và đo xem thay đổi đã thấm hay chưa.',
  disambiguatingDescription:
    'Công ty tư vấn ONA và đào tạo AI tại Việt Nam; không liên quan tới phần mềm quản trị danh tính NetIQ của OpenText.',
  url: 'https://www.netiq.vn',
  sameAs: ['https://www.netiq.vn'],
  email: NETIQ_EMAIL,
  founder: { '@id': PERSON_ID },
  areaServed: { '@type': 'Country', name: 'Việt Nam' },
  knowsAbout: [
    'Phân tích mạng lưới tổ chức (Organizational Network Analysis)',
    'Quản trị thay đổi (Change Management)',
    'Đào tạo AI cho doanh nghiệp',
    'Chương trình AI Champion',
    'Đo lường thay đổi tổ chức',
  ],
};

export const blueCoralNode = {
  '@type': 'Organization',
  '@id': BLUE_CORAL_ID,
  name: 'Blue Coral',
  description:
    'Blue Coral là thương hiệu chuyên về phát triển phần mềm và IT outsourcing tại TP.HCM, hơn 7 năm hoạt động và hơn 30 chuyên gia, xây phần mềm, hệ thống doanh nghiệp, nền tảng dữ liệu và ứng dụng AI. Blue Coral làm việc cùng NetIQ trong các dự án vừa cần thay đổi con người vừa cần hệ thống mới.',
  areaServed: { '@type': 'Country', name: 'Việt Nam' },
  knowsAbout: [
    'Phát triển phần mềm theo yêu cầu',
    'Hệ thống doanh nghiệp (ERP)',
    'Nền tảng dữ liệu doanh nghiệp',
    'Tích hợp dữ liệu',
    'Ứng dụng AI cho vận hành doanh nghiệp',
    'Dịch vụ vận hành hệ thống',
  ],
};

export const ambrosiaRooms = [
  { slug: 'amber', name: 'Amber', min: 8, max: 10 },
  { slug: 'ruby', name: 'Ruby', min: 20, max: 25 },
  { slug: 'sapphire', name: 'Sapphire', min: 40, max: 50 },
  { slug: 'diamond', name: 'Diamond', min: 80, max: 100 },
];

export const ambrosiaNode = {
  '@type': 'EventVenue',
  '@id': AMBROSIA_ID,
  name: 'Ambrosia Venue & Dining',
  alternateName: 'Ambrosia Sài Gòn',
  description:
    'Biệt thự kiến trúc Đông Dương ở trung tâm Sài Gòn với bốn không gian riêng cho họp, hội thảo, tiếp khách và tiệc từ 8 đến 100 khách, cùng ẩm thực Việt đương đại.',
  url: 'https://ambrosia.vn',
  sameAs: ['https://ambrosia.vn'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '29/9 D-E-F Nguyễn Bỉnh Khiêm',
    addressLocality: 'Phường Sài Gòn',
    addressRegion: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 10.7890149, longitude: 106.7026 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:30',
      closes: '22:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:30',
      closes: '16:00',
    },
  ],
  maximumAttendeeCapacity: 100,
  containsPlace: ambrosiaRooms.map((room) => ({
    '@type': 'Place',
    '@id': `${AMBROSIA_ID}-${room.slug}`,
    name: `Phòng ${room.name}`,
    maximumAttendeeCapacity: room.max,
  })),
};

const isEnPath = (path: string) => path.startsWith('/en/');

export function breadcrumbNode(pageUrl: string, trail: { title: string; path: string }[]) {
  const items = [isEnPath(pageUrl) ? { title: 'Home', path: '/en/' } : { title: 'Trang chủ', path: '/' }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(pageUrl)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      item: abs(item.path),
    })),
  };
}

export function faqNode(pageUrl: string, items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(pageUrl)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function webPageNode(
  pageUrl: string,
  name: string,
  description: string,
  extra: Record<string, unknown> = {},
) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(pageUrl)}#webpage`,
    url: abs(pageUrl),
    name,
    description,
    inLanguage: isEnPath(pageUrl) ? 'en' : 'vi',
    isPartOf: { '@id': WEBSITE_ID },
    breadcrumb: { '@id': `${abs(pageUrl)}#breadcrumb` },
    ...extra,
  };
}

export function serviceNode(
  pageUrl: string,
  key: string,
  name: string,
  description: string,
  providerId: string,
) {
  return {
    '@type': 'Service',
    '@id': `${abs(pageUrl)}#${key}`,
    name,
    description,
    provider: { '@id': providerId },
    areaServed: { '@type': 'Country', name: isEnPath(pageUrl) ? 'Vietnam' : 'Việt Nam' },
  };
}

export function graph(nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Ẩn câu trả lời còn chờ Duy bổ sung khỏi schema, để máy đọc không gặp chữ giữ chỗ. */
export const isFilled = (item: FaqItem) => !item.answer.includes('[DUY BỔ SUNG SAU]');

// ── Bản tiếng Anh của các node (cùng @id, mô tả bằng tiếng Anh cho trang /en/). ──
export const netiqNodeEn = {
  ...netiqNode,
  alternateName: 'NetIQ Vietnam',
  description:
    'NetIQ is an organizational network analysis (ONA) and AI training consultancy in Vietnam. It uses data to map the relationships inside an organization, so companies can choose who should lead a change, design AI training programs and measure whether the change has taken hold.',
  disambiguatingDescription:
    'An ONA and AI training consultancy in Vietnam; not related to the NetIQ identity and access management software from OpenText.',
  areaServed: { '@type': 'Country', name: 'Vietnam' },
  knowsAbout: [
    'Organizational Network Analysis',
    'Change Management',
    'Corporate AI Training',
    'AI Champion Programs',
    'Measuring Organizational Change',
  ],
};

export const blueCoralNodeEn = {
  ...blueCoralNode,
  description:
    'Blue Coral is a software development and IT outsourcing brand based in Ho Chi Minh City, with more than seven years in business and a team of 30+ specialists. It builds software, business systems, data platforms and AI applications, and works with NetIQ on projects that need both people change and new systems.',
  areaServed: { '@type': 'Country', name: 'Vietnam' },
  knowsAbout: [
    'Custom Software Development',
    'Enterprise Resource Planning (ERP) Systems',
    'Enterprise Data Platforms',
    'Data Integration',
    'AI for Business Operations',
    'Managed IT Services',
  ],
};

export const ambrosiaNodeEn = {
  ...ambrosiaNode,
  alternateName: 'Ambrosia Saigon',
  description:
    'An Indochine-style villa in central Saigon with four private spaces for meetings, conferences, client dinners and parties of 8 to 100 guests, and contemporary Vietnamese cuisine.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '29/9 D-E-F Nguyen Binh Khiem',
    addressLocality: 'Sai Gon Ward',
    addressRegion: 'Ho Chi Minh City',
    addressCountry: 'VN',
  },
  containsPlace: ambrosiaRooms.map((room) => ({
    '@type': 'Place',
    '@id': `${AMBROSIA_ID}-${room.slug}`,
    name: `${room.name} Room`,
    maximumAttendeeCapacity: room.max,
  })),
};
