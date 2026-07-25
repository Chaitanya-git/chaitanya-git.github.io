export interface Role {
  rev: string;
  range: string;
  org: string;
  title: string;
  detail: string;
}

export const experience: Role[] = [
  {
    rev: 'D',
    range: '2021 — present',
    org: 'Microsoft',
    title: 'Software Engineer II, AI Platform & Distributed Systems',
    detail:
      "Core contributor to Team Copilot's multi-agent orchestration engine — task decomposition, agent tooling, enterprise grounding, and LLM-judge eval frameworks across Microsoft 365.",
  },
  {
    rev: 'C',
    range: '2020 — 2021',
    org: 'Crescer AI',
    title: 'AI Engineer',
    detail:
      'Owned three production ML systems end-to-end at an early-stage startup: solar performance-loss prediction, bathymetric LiDAR segmentation, and Siamese-network video auto-labeling.',
  },
  {
    rev: 'B',
    range: '2020 — 2021',
    org: 'Microsoft',
    title: 'Software Engineer Intern (×2)',
    detail:
      'Client-side caching cut page load time by 73%; built the Planner → Project import flow.',
  },
  {
    rev: 'A',
    range: '2018 — 2020',
    org: 'ACM Manipal Student Chapter',
    title: 'General Secretary',
    detail: 'Organised expert talks, workshops, and competitions for the student chapter.',
  },
];
