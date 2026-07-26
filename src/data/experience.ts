export interface Role {
  range: string;
  org: string;
  title: string;
  detail: string;
  links?: { label: string; url: string }[];
}

export const experience: Role[] = [
  {
    range: '2021 — present',
    org: 'Microsoft',
    title: 'Software Engineer II, Microsoft Planner, building Agents, Evals and Harnesses',
    detail:
      "Core contributor to Team Copilot's multi-agent orchestration engine — task decomposition, agent tooling, enterprise grounding, and LLM-judge eval frameworks across Microsoft 365.",
    links: [
      {
        label: 'Project Manager agent in Teams',
        url: 'https://techcommunity.microsoft.com/blog/plannerblog/power-up-project-management-in-teams-with-the-project-manager-agent/4454813',
      },
      {
        label: 'Status reports in Planner',
        url: 'https://techcommunity.microsoft.com/blog/plannerblog/generate-status-reports-in-minutes-with-project-manager-agent-in-planner/4413783',
      },
      {
        label: 'Planner agent in M365 Copilot',
        url: 'https://techcommunity.microsoft.com/blog/plannerblog/planner-agent-brings-work-management-directly-into-microsoft-365-copilot/4511720',
      },
    ],
  },
  {
    range: '2020 — 2021',
    org: 'Crescer AI',
    title: 'AI Engineer',
    detail:
      'Built and deployed production ML systems across three domains in a fast-moving startup, each owned end-to-end from data to deployment: performance-loss prediction for solar plants (time-series), bathymetric LiDAR segmentation with an active-learning MLOps loop, and video auto-labeling with Siamese networks. The solar system unlocked 1–3% additional power output through optimised maintenance scheduling, and the labeling tool cut annotation costs by over 80%. Also co-authored grant-winning proposals for Indian government AI programs.',
    links: [{ label: 'crescer.ai', url: 'https://www.crescer.ai/' }],
  },
  {
    range: '2020 — 2021',
    org: 'Microsoft',
    title: 'Software Engineer Intern (×2)',
    detail:
      'Client-side caching cut page load time by 73%; built the Planner → Project import flow.',
  },
  {
    range: '2018 — 2020',
    org: 'ACM Manipal Student Chapter',
    title: 'General Secretary',
    detail: 'Organised expert talks, workshops, and competitions for the student chapter.',
  },
];
