export const netiqSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://drduydangpham.com/#netiq',
  name: 'NetIQ',
  description:
    'Vietnamese consulting and training firm specializing in Organizational Network Analysis (ONA) for people management and organizational change. NetIQ maps informal influence, trust and collaboration to inform decisions about onboarding, cross-team coordination and restructuring. Digital transformation and AI adoption are examples of change initiatives it supports.',
  url: 'https://netiq.vn',
  founder: { '@id': 'https://drduydangpham.com/#person' },
  foundingLocation: { '@type': 'Country', name: 'Vietnam' },
  areaServed: ['Vietnam', 'Southeast Asia'],
  knowsAbout: [
    'Organizational Network Analysis',
    'People Management',
    'Organizational Change Management',
    'AI Champion Identification',
    'AI Strategy Consulting',
    'Network Science',
    'Infomap Community Detection',
    'Betweenness Centrality Analysis',
    'Digital Transformation Advisory',
  ],
  serviceType: [
    'Organizational Network Analysis Consulting',
    'AI Strategy Training',
    'Research and Advisory Services',
    'AI Champion Program Design',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'NetIQ Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Organizational Network Analysis',
          description:
            'Mapping advice, trust, information sharing and collaboration to support people management and organizational change. Additional network layers, such as AI support, can be analyzed for specific initiatives.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Strategy Training',
          description:
            'Executive education programs covering AI assessment, strategic planning, and implementation across three stages.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Champion Program Design',
          description:
            'Designing and deploying AI champion programs using ONA to identify Oracle, Broker, and Silo Buster archetypes within organizations.',
        },
      },
    ],
  },
};
