export type Feature = {
  num: string;
  title: string;
  body: string;
  decor: 'frond' | 'sparkles' | 'wing' | 'coins';
};

export const FEATURES: Feature[] = [
  {
    num: '01',
    title: 'Receipt Tracking',
    body: 'Automatically logs and categorizes receipts so users can easily see where their money is going.',
    decor: 'frond',
  },
  {
    num: '02',
    title: 'Budget Monitoring',
    body: "Tracks spending against set budgets in real time and alerts users when they're close to overspending.",
    decor: 'sparkles',
  },
  {
    num: '03',
    title: 'Dragon Rewards System',
    body: 'Users "feed" and grow their dragon by saving money, turning financial discipline into a fun, visual experience.',
    decor: 'wing',
  },
  {
    num: '04',
    title: 'Smart Financial Advice',
    body: 'Provides personalized tips based on spending habits to help users save more and make better decisions.',
    decor: 'coins',
  },
];
