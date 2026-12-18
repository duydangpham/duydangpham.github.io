export const websiteSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://drduydangpham.com/#website',
  name: 'Dr. Duy Dang-Pham',
  alternateName: 'Dr. Đặng Phạm Thiên Duy',
  url: 'https://drduydangpham.com',
  description:
    'Personal website of Dr. Duy Dang-Pham — Senior Lecturer at RMIT University Vietnam and Co-founder & CEO of NetIQ.',
  inLanguage: ['vi', 'en'],
  author: { '@id': 'https://drduydangpham.com/#person' },
};
