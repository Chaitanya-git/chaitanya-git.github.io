export interface Award {
  code: string;
  title: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  imagePosition?: string;
  imageBackground?: string;
}

export const awards: Award[] = [
  {
    code: 'MP-34016',
    title: 'Minor Planet (34016) Chaitanya',
    detail:
      "Named by MIT Lincoln Laboratory's Ceres Connection program, following the Second Place Grand Award in Biomedical Engineering at Intel ISEF 2017.",
    image: '/images/site/minor-planet-34016.jpg',
    imageAlt: 'Certificate naming Minor Planet (34016) Chaitanya, MIT Lincoln Laboratory',
    imageFit: 'contain',
    imageBackground: 'linear-gradient(to bottom, #96908c 0%, #7f807b 100%)',
  },
  {
    code: 'PAT-03',
    title: '3 patents filed',
    detail:
      'Filed for risk assessment and mitigation recommendations in projects, and for better context extraction for task execution.',
    image: '/images/site/patent-award.jpg',
    imageAlt: 'Microsoft Patent Award trophy for "Method and System of Intelligent Risk Analysis and Risk Mitigation for a Project", awarded to Chaitanya',
    imagePosition: 'center 42%',
  },
  {
    code: 'MSFT-HACK×5',
    title: '5× hackathon winner',
    detail: 'Microsoft internal hackathon wins, with multiple ideas adopted into the product roadmap.',
  },
  {
    code: 'ACM-GS',
    title: 'General Secretary, ACM Manipal',
    detail:
      'Student chapter leadership, Aug 2018 – Sep 2020 — organised expert talks, workshops, and competitions.',
  },
];
