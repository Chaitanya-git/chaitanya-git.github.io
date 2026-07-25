export interface Project {
  title: string;
  section: 'Featured builds' | 'Software & tools' | 'Hardware';
  summary: string;
  image?: string;
  imageAlt?: string;
  links?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    title: 'Solo',
    section: 'Featured builds',
    summary:
      'An autonomous unmanned ground vehicle built with Project Manas for the Intelligent Ground Vehicle Competition (IGVC) at Oakland University. Helped win IGVC 2019 and several other awards.',
    image: '/images/projects/solo.jpg',
    imageAlt: 'Solo, an autonomous ground vehicle, navigating an obstacle course',
    links: [
      {
        label: 'Instagram: reel',
        url: 'https://www.instagram.com/reel/CXCAxF9hKak/?igsh=MW1paDU5MGh4NWV2Mg==',
      },
      {
        label: 'Instagram: post',
        url: 'https://www.instagram.com/p/B00gfpIBI9B/?igsh=MXEwaXo1MDVlZ3Nsag==c',
      },
    ],
  },
  {
    title: 'SAMIS',
    section: 'Featured builds',
    summary:
      'A smartphone-based vein-imaging system that uses visible-spectrum image processing to visualize subcutaneous veins without IR hardware, aimed at making IV access easier for nurses. Won Second Place Grand Award in Biomedical Engineering at Intel ISEF 2017 and the Grand Award at IRIS 2016.',
    image: '/images/projects/samis_real_time.gif',
    imageAlt: 'Real-time vein visualization output from SAMIS',
    links: [
      {
        label: 'Intel: feature story',
        url: 'https://www.intel.com/content/www/us/en/corporate-responsibility/impact/smartphone-aided-vein-imaging.html',
      },
      {
        label: 'IRIS National (X)',
        url: 'https://x.com/IRISNational/status/873073786504986625?s=20',
      },
      {
        label: 'The Hindu: coverage',
        url: 'https://www.thehindu.com/news/national/karnataka/little-rock-students-win-second-place-at-isef-in-los-angeles/article19033471.ece',
      },
    ],
  },
  {
    title: 'Magniwear',
    section: 'Featured builds',
    summary:
      'An AR/VR microscope on the Google Cardboard platform, operated hands-free by voice while exploring biological samples, doubling as a dental loupe and a live-streaming tool for remote guidance. Selected top 90 globally, Google Science Fair 2015.',
    image: '/images/projects/magniwear.jpg',
    imageAlt: 'Magniwear AR/VR microscope headset',
  },
  {
    title: 'ProxyTalk',
    section: 'Featured builds',
    summary:
      'A real-time voice-agent platform: a streaming ASR → LLM → TTS pipeline over SIP/WebSocket with VAD, turn-taking, and barge-in, built on the OpenAI APIs. Sub-1,000ms p95 end-to-end latency.',
    image: '/images/projects/proxytalk-trace.svg',
    imageAlt:
      'Illustrative conversation trace: user and agent speech envelopes, a barge-in where the agent yields, and an ASR/LLM/TTS latency budget',
    links: [
      {
        label: 'GitHub: proxytalk_service',
        url: 'https://github.com/Chaitanya-git/proxytalk_service',
      },
    ],
  },
  {
    title: 'IntelliDetect',
    section: 'Software & tools',
    summary:
      'A Qt/C++ GUI and neural-network library for training and deploying networks from a config file, with training statistics, visualizations, and inference built in.',
    image: '/images/projects/intellidetect.jpg',
    imageAlt: 'IntelliDetect GUI showing training statistics',
    links: [{ label: 'GitHub repo', url: 'https://github.com/Chaitanya-git/Intellidetect' }],
  },
  {
    title: 'CloneLab',
    section: 'Software & tools',
    summary:
      'A CLI tool that clones and pulls updates for every repo in a GitLab group at once, since GitLab has no native way to do that.',
    image: '/images/projects/clonelab-trace.svg',
    imageAlt:
      'Illustrative group tree: nested GitLab groups expanded to repositories, each marked cloned, pulled or skipped, with a run summary',
    links: [{ label: 'GitHub repo', url: 'https://github.com/Chaitanya-git/CloneLab' }],
  },
  {
    title: 'ObjectTracker',
    section: 'Software & tools',
    summary:
      'A Kalman-filter based tracking module for pre-segmented objects in video, handling objects moving in and out of frame and tolerating positional noise.',
    image: '/images/projects/objecttracker-trace.svg',
    imageAlt:
      'Illustrative tracking figure: noisy measurements, Kalman-filtered tracks with covariance gates, and one track coasting through an occlusion',
  },
  {
    title: 'DocumentSummarizer',
    section: 'Software & tools',
    summary:
      'A reusable Python library for unsupervised topic modelling (LDA) combined with extractive summarisation.',
    image: '/images/projects/docsummarizer-trace.svg',
    imageAlt:
      'Illustrative topic-modelling figure: per-topic term weight bars beside a document of sentence blocks shaded by dominant topic, five selected as the summary',
    links: [{ label: 'GitHub repo', url: 'https://github.com/Chaitanya-git/DocumentSummarizer' }],
  },
  {
    title: 'Torrid',
    section: 'Software & tools',
    summary:
      "Heatwave prediction and notification: tracks weather data to predict onset, and can detect an adverse response in the user's body via a wearable and call for help automatically.",
    image: '/images/projects/torrid-trace.svg',
    imageAlt:
      'Illustrative forecast figure: ambient temperature crossing a heatwave threshold, with a wearable heart-rate lane showing an adverse response and an alert dispatch',
    links: [{ label: 'GitHub repo', url: 'https://github.com/Chaitanya-git/torrid-app' }],
  },
  {
    title: 'Dental Assessment App',
    section: 'Software & tools',
    summary:
      'An iOS app to digitize treatment history, appointments, and department visits for a local dental hospital, built as a final project for an iOS course.',
    image: '/images/projects/dentalapp-trace.svg',
    imageAlt:
      'Illustrative patient-flow figure: anonymous patients moving through hospital department lanes over time, with the paper forms the app replaces listed underneath',
  },
  {
    title: 'BreatheSafe',
    section: 'Hardware',
    summary:
      'A low-cost indoor air-quality monitor using an Arduino Uno and an MQ-35 sensor to track CO2 and VOC levels. Won a model-making competition at St. Aloysius College, Mangalore.',
    image: '/images/projects/breathesafe.jpg',
    imageAlt: 'BreatheSafe indoor air quality monitor',
  },
  {
    title: 'Robaldo 2016 bot',
    section: 'Hardware',
    summary:
      'A Bluetooth-controlled soccer-playing bot built from scratch for the Robo Soccer Challenge at PESIT University against 68 teams — reached the quarterfinals.',
    image: '/images/projects/soccerbot.jpg',
    imageAlt: 'Robaldo soccer-playing robot',
  },
  {
    title: 'Digital Clinometer',
    section: 'Hardware',
    summary:
      'A Raspberry Pi device that measures building heights using an ultrasonic sensor and an MPU-6050 accelerometer/gyroscope — the first project I ever built, in 10th grade.',
    image: '/images/projects/Clinometer.jpg',
    imageAlt: 'Digital clinometer device',
  },
];
