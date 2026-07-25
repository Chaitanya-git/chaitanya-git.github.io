export interface Project {
  code: string;
  title: string;
  section: 'Featured builds' | 'Software & tools' | 'Hardware';
  summary: string;
  image?: string;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    code: 'ROB-SOLO',
    title: 'Solo',
    section: 'Featured builds',
    summary:
      'An autonomous unmanned ground vehicle built with Project Manas for the Intelligent Ground Vehicle Competition (IGVC) at Oakland University. Helped win IGVC 2019 and several other awards.',
    image: '/images/projects/solo.jpg',
    imageAlt: 'Solo, an autonomous ground vehicle, navigating an obstacle course',
  },
  {
    code: 'BIO-SAMIS',
    title: 'SAMIS',
    section: 'Featured builds',
    summary:
      'A smartphone-based vein-imaging system that uses visible-spectrum image processing to visualize subcutaneous veins without IR hardware, aimed at making IV access easier for nurses. Won Second Place Grand Award in Biomedical Engineering at Intel ISEF 2017 and the Grand Award at IRIS 2016.',
    image: '/images/projects/samis_real_time.gif',
    imageAlt: 'Real-time vein visualization output from SAMIS',
  },
  {
    code: 'ARV-MAGNIWEAR',
    title: 'Magniwear',
    section: 'Featured builds',
    summary:
      'An AR/VR microscope on the Google Cardboard platform, operated hands-free by voice while exploring biological samples, doubling as a dental loupe and a live-streaming tool for remote guidance. Selected top 90 globally, Google Science Fair 2015.',
    image: '/images/projects/magniwear.jpg',
    imageAlt: 'Magniwear AR/VR microscope headset',
  },
  {
    code: 'SW-INTELLIDETECT',
    title: 'IntelliDetect',
    section: 'Software & tools',
    summary:
      'A Qt/C++ GUI and neural-network library for training and deploying networks from a config file, with training statistics, visualizations, and inference built in.',
    image: '/images/projects/intellidetect.jpg',
    imageAlt: 'IntelliDetect GUI showing training statistics',
  },
  {
    code: 'SW-CLONELAB',
    title: 'CloneLab',
    section: 'Software & tools',
    summary:
      'A CLI tool that clones and pulls updates for every repo in a GitLab group at once, since GitLab has no native way to do that.',
  },
  {
    code: 'SW-OBJTRACKER',
    title: 'ObjectTracker',
    section: 'Software & tools',
    summary:
      'A Kalman-filter based tracking module for pre-segmented objects in video, handling objects moving in and out of frame and tolerating positional noise.',
  },
  {
    code: 'SW-TORRID',
    title: 'Torrid',
    section: 'Software & tools',
    summary:
      "Heatwave prediction and notification: tracks weather data to predict onset, and can detect an adverse response in the user's body via a wearable and call for help automatically.",
  },
  {
    code: 'SW-DENTALAPP',
    title: 'Dental Assessment App',
    section: 'Software & tools',
    summary:
      'An iOS app to digitize treatment history, appointments, and department visits for a local dental hospital, built as a final project for an iOS course.',
  },
  {
    code: 'HW-BREATHESAFE',
    title: 'BreatheSafe',
    section: 'Hardware',
    summary:
      'A low-cost indoor air-quality monitor using an Arduino Uno and an MQ-35 sensor to track CO2 and VOC levels. Won a model-making competition at St. Aloysius College, Mangalore.',
    image: '/images/projects/breathesafe.jpg',
    imageAlt: 'BreatheSafe indoor air quality monitor',
  },
  {
    code: 'HW-ROBALDO',
    title: 'Robaldo 2016 bot',
    section: 'Hardware',
    summary:
      'A Bluetooth-controlled soccer-playing bot built from scratch for the Robo Soccer Challenge at PESIT University against 68 teams — reached the quarterfinals.',
    image: '/images/projects/soccerbot.jpg',
    imageAlt: 'Robaldo soccer-playing robot',
  },
  {
    code: 'HW-CLINOMETER',
    title: 'Digital Clinometer',
    section: 'Hardware',
    summary:
      'A Raspberry Pi device that measures building heights using an ultrasonic sensor and an MPU-6050 accelerometer/gyroscope — the first project I ever built, in 10th grade.',
    image: '/images/projects/Clinometer.jpg',
    imageAlt: 'Digital clinometer device',
  },
];
