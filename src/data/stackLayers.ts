export type StackLayer = {
  num: string;
  title: string;
  body: string;
  icon: 'compose' | 'gemma' | 'eye' | 'chip';
};

export const STACK_LAYERS: StackLayer[] = [
  {
    num: '01',
    title: 'Jetpack Compose + Room',
    body: 'Local-first foundation. Every dragon, every coin, every transaction lives in a Room database that never sees a network socket.',
    icon: 'compose',
  },
  {
    num: '02',
    title: 'LiteRT-LM running Gemma',
    body: "The dragon's voice. A compact LLM running on the Snapdragon NPU writes budgeting advice that sounds like a friend, not a chatbot.",
    icon: 'gemma',
  },
  {
    num: '03',
    title: 'FastVLM via LiteRT',
    body: "The dragon's eyes. Point your camera at a receipt, the vision model extracts merchant, amount, and category in one pass.",
    icon: 'eye',
  },
  {
    num: '04',
    title: 'Qualcomm Snapdragon NPU',
    body: 'The silicon heart. Every inference, every token, every receipt parse handled by the chip in your pocket. No round trips. No subscriptions.',
    icon: 'chip',
  },
];
