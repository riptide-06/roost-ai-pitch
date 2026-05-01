export type DragonAction = 'save' | 'grocery' | 'gas' | 'doordash' | 'impulse';

export const DRAGON_LINES: Record<DragonAction, string[]> = {
  save: [
    'A new gem joins the pile.',
    'SnapDragon stirs, pleased.',
    'The hoard glints a little brighter.',
  ],
  grocery: [
    'Reasonable. The dragon approves quietly.',
    'A small coin clinks onto the pile.',
    'Nodded approval, eyes still closed.',
  ],
  gas: [
    'Necessary. The hoard holds steady.',
    'A practical choice.',
    "The dragon doesn't move.",
  ],
  doordash: [
    'A coin rolls off the pile.',
    "SnapDragon's tail flicks.",
    'The dragon side-eyes you, just barely awake.',
  ],
  impulse: [
    'The hoard shrinks. The dragon sighs audibly.',
    'A wing twitches. Was that disapproval?',
    "Several coins disappear. So does the dragon's patience.",
  ],
};

export type DragonActionConfig = {
  id: DragonAction;
  label: string;
  amount: number;
  hp: number;
  hoard: number;
  xp: number;
  positive: boolean;
};

export const ACTIONS: DragonActionConfig[] = [
  { id: 'save', label: 'Save $20', amount: 20, hp: 8, hoard: 4, xp: 10, positive: true },
  {
    id: 'grocery',
    label: 'Smart grocery $32',
    amount: 32,
    hp: 4,
    hoard: 2,
    xp: 5,
    positive: true,
  },
  { id: 'gas', label: 'Necessary gas $40', amount: 40, hp: 1, hoard: 1, xp: 2, positive: true },
  {
    id: 'doordash',
    label: 'DoorDash $28',
    amount: 28,
    hp: -6,
    hoard: -2,
    xp: 0,
    positive: false,
  },
  {
    id: 'impulse',
    label: 'Impulse buy $87',
    amount: 87,
    hp: -15,
    hoard: -5,
    xp: 0,
    positive: false,
  },
];
