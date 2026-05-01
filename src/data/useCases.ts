export type UseCase = {
  title: string;
  body: string;
  icon: 'receipt' | 'bell' | 'dragon-heart';
};

export const USE_CASES: UseCase[] = [
  {
    title: 'Track daily spending with receipt scanning',
    body: 'Quickly scan receipts to log and categorize expenses automatically.',
    icon: 'receipt',
  },
  {
    title: 'Stay within budget using real-time alerts',
    body: 'Get notified before overspending and adjust habits instantly.',
    icon: 'bell',
  },
  {
    title: 'Gamify saving by feeding your dragon',
    body: 'Save money to grow your dragon and stay motivated.',
    icon: 'dragon-heart',
  },
];
