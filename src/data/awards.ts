export interface Award {
  title: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  imagePosition?: string;
  imageBackground?: string;
  links?: { label: string; url: string }[];
}

export const awards: Award[] = [
  {
    title: 'Minor Planet (34016) Chaitanya',
    detail:
      "Named by MIT Lincoln Laboratory's Ceres Connection program, following the Second Place Grand Award in Biomedical Engineering at Intel ISEF 2017.",
    image: '/images/site/minor-planet-34016.jpg',
    imageAlt: 'Certificate naming Minor Planet (34016) Chaitanya, MIT Lincoln Laboratory',
    imageFit: 'contain',
    imageBackground: 'linear-gradient(to bottom, #96908c 0%, #7f807b 100%)',
    links: [
      {
        label: 'JPL Small-Body Database',
        url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=34016&view=VOP',
      },
    ],
  },
  {
    title: '3 patents filed',
    detail:
      'Filed at Microsoft, for risk assessment and mitigation recommendations in projects, and for better context extraction for task execution.',
    image: '/images/site/patent-award.jpg',
    imageAlt: 'Microsoft Patent Award trophy for "Method and System of Intelligent Risk Analysis and Risk Mitigation for a Project", awarded to Chaitanya',
    imagePosition: 'center 42%',
  },
  {
    title: '5× hackathon winner',
    detail: 'Microsoft internal hackathon wins, with multiple ideas adopted into the product roadmap.',
  },
  {
    title: '1st Place — Intelligent Ground Vehicle Challenge, 2019',
    detail:
      'IGVC at Oakland University, Michigan, with Project Manas — the team behind Solo, the autonomous ground vehicle.',
  },
  {
    title: 'Top 90 Globally — Google Science Fair, 2015',
    detail:
      'Named a Regional Finalist — one of 90 selected worldwide — for Magniwear, the Google Cardboard AR/VR microscope.',
    image: '/images/site/google-science-fair-2015.jpg',
    imageAlt:
      'Google Science Fair 2015 certificate naming Chaitanya K.S a Regional Finalist',
    imageFit: 'contain',
    imageBackground: 'linear-gradient(140deg, #0463df 0%, #055cb1 55%, #0944a5 100%)',
  },
];
