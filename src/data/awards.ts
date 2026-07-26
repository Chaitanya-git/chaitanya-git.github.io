export interface Award {
  title: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  imagePosition?: string;
  imageBackground?: string;
  links?: { label: string; url: string }[];
  /** Long-form write-up shown in the expanded view. */
  body?: string;
  /** Second figure shown only in the expanded view. */
  figure?: string;
  figureAlt?: string;
  figureCaption?: string;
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
    body: `(34016) Chaitanya is a main-belt asteroid, provisionally designated 2000 OY16 and first observed in 1990. It orbits the Sun once every 3.34 years on a mildly eccentric path that carries it between 1.87 and 2.60 astronomical units — out past Mars, through the asteroid belt, well inside Jupiter.

It was named through the Ceres Connection, a programme run by MIT Lincoln Laboratory that names minor planets discovered by its LINEAR survey after students who place at the Intel International Science and Engineering Fair. The name followed the Second Place Grand Award in Biomedical Engineering at ISEF 2017, for SAMIS.

The orbit below is drawn from the real orbital elements published in JPL's Small-Body Database, projected onto the ecliptic. The marked position is where the asteroid actually is today.`,
    figure: '/images/site/orbit-34016.svg',
    figureAlt:
      'Orbit diagram of minor planet 34016 Chaitanya projected on the ecliptic, showing its elliptical path through the asteroid belt between Mars and Jupiter, with perihelion, aphelion and current position marked',
    figureCaption:
      'FIG. 2 — Orbit projected on the ecliptic from JPL SBDB elements (epoch JD 2461200.5). Inclination is 2.79°, so the projection is accurate to within a line width at this scale. Planet orbits are drawn circular at their semi-major axis.',
  },
  {
    title: '3 patents filed',
    detail:
      'Filed at Microsoft, for risk assessment and mitigation recommendations in projects, and for better context extraction for task execution.',
    image: '/images/site/patent-award.jpg',
    imageAlt: 'Microsoft Patent Award trophy for "Method and System of Intelligent Risk Analysis and Risk Mitigation for a Project", awarded to Chaitanya',
    imagePosition: 'center 42%',
    body: `Three patents filed while at Microsoft. The first, Method and System of Intelligent Risk Analysis and Risk Mitigation for a Project, covers surfacing the risks in a plan and recommending what to do about them rather than simply flagging them. The other two cover contextual task execution — getting an agent to gather the right context before it acts, so that the action it takes is grounded in the actual state of the work rather than the prompt alone.`,
  },
  {
    title: '5× hackathon winner',
    detail: 'Microsoft internal hackathon wins, with multiple ideas adopted into the product roadmap.',
    body: `Five wins across Microsoft's internal hackathons. Several of the ideas did not stop at the hackathon — they were picked up into the product roadmap and shipped, which is the part that actually mattered.`,
  },
  {
    title: '1st Place — Intelligent Ground Vehicle Challenge, 2019',
    detail:
      'IGVC at Oakland University, Michigan, with Project Manas — the team behind Solo, the autonomous ground vehicle.',
    body: `IGVC is an annual competition at Oakland University, Michigan, where teams build fully autonomous ground vehicles and run them through an outdoor obstacle course: lane following, obstacle avoidance, waypoint navigation, all without a driver.

Project Manas took first place in 2019 with Solo. I worked on the perception and navigation side — the parts responsible for making sense of what the cameras and LiDAR were reporting, and turning that into somewhere safe to drive.`,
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
    body: `The Google Science Fair ran globally, with entries judged down to 90 regional finalists worldwide. Magniwear — an AR/VR microscope built on Google Cardboard, operated by voice — made that cut.

The certificate is signed off by Google, LEGO Education, National Geographic, Scientific American and Virgin Galactic, who ran the fair together.`,
  },
];
