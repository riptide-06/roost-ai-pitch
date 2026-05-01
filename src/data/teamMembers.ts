export type TeamMember = {
  name: string;
  role: string;
  blurb: string;
  initials: string;
  accent: string;
  link?: { label: string; href: string };
};

export const TEAM: TeamMember[] = [
  {
    name: 'Adhya Maddukuri',
    role: 'Design & Animation',
    blurb: 'Designed the dragon. Designed the brand. Designed the vibe.',
    initials: 'AM',
    accent: 'var(--blush)',
    link: { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  },
  {
    name: 'Deepak Karani',
    role: 'Architecture & Dev',
    blurb: 'Helping architect this thing from the ground up.',
    initials: 'DK',
    accent: 'var(--success)',
    link: { label: 'GitHub', href: 'https://github.com/' },
  },
  {
    name: 'Sai Pisupati',
    role: 'Engineering',
    blurb: "Wiring LiteRT into Android like it's nothing.",
    initials: 'SP',
    accent: 'var(--gold)',
    link: { label: 'GitHub', href: 'https://github.com/saipisupati' },
  },
  {
    name: 'Tarun Nagaraju',
    role: 'Engineering & Product',
    blurb: 'Wiring the interactive demo and shaping the product story end-to-end.',
    initials: 'TN',
    accent: 'var(--taupe-deep)',
    link: { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  },
];
