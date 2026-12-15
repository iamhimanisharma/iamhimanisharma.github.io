// Text and pictures for the Home page.

export const home = {
  // "Designing" stays still. The word after it rolls through this list, in this order.
  headline: 'Designing',
  words: ['Systems', 'Experiences', 'Brands', 'Packaging', 'Publication', 'Exhibits', 'Digital Experiences'],

  // The four tiles under the title. They link to sections of the Work page.
  tiles: [
    { label: 'Branding\n& Strategy', href: '/work#branding', image: '/images/home/tile-branding.webp' },
    { label: 'Exhibition\nDesign', href: '/work#exhibition', image: '/images/home/tile-exhibition.webp' },
    { label: 'Packaging\nDesign', href: '/work#branding', image: '/images/home/tile-packaging.webp' },
    {
      label: 'Illustration\nGallery',
      href: '/work/illustration-gallery',
      image: '/images/home/tile-illustration.webp',
    },
  ],
  featuredTitle: 'Design that speaks',
  photographyTeaser: '/images/home/photography-teaser.webp',
  illustrationFeature: '/images/home/illustration-feature.webp',
};
