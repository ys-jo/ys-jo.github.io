export const brand = {
  name: 'LayerWorks',
  logo: '/brand.svg',
  siteUrl: 'https://ys-jo.github.io',
  githubUrl: 'https://github.com/ys-jo/ys-jo.github.io',
  featuredProduct: 'ai-overlay',
  support: {
    sponsorsUrl: null,
    externalUrl: null,
    feedbackUrl: null,
  },
} satisfies {
  name: string;
  logo: string;
  siteUrl: string;
  githubUrl: string;
  featuredProduct: string;
  support: Record<'sponsorsUrl' | 'externalUrl' | 'feedbackUrl', string | null>;
};
