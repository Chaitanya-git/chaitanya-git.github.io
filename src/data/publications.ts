export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations: number;
  url: string;
}

export const publications: Publication[] = [
  {
    title:
      'A novel framework for the generation of multiple choice question stems using semantic and machine-learning techniques',
    authors: 'Archana Praveen Kumar, Ashalatha Nayak, Manjula Shenoy K, Chaitanya, Kaustav Ghosh',
    venue: 'International Journal of Artificial Intelligence in Education 34(2), 332–375',
    year: 2024,
    citations: 62,
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=c9G0LbEAAAAJ&citation_for_view=c9G0LbEAAAAJ:u-x6o8ySG0sC',
  },
  {
    title: 'A novel approach to generate distractors for Multiple Choice Questions',
    authors: 'Archana Praveen Kumar, Ashalatha Nayak, Manjula Shenoy K., Shashank Goyal, Chaitanya',
    venue: 'Expert Systems with Applications 225, 120022',
    year: 2023,
    citations: 41,
    url: 'https://www.sciencedirect.com/science/article/abs/pii/S0957417423005249',
  },
];
