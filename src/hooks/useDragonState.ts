import { useCallback, useReducer } from 'react';
import { ACTIONS, DRAGON_LINES } from '../data/dragonLines';
import type { DragonAction, DragonActionConfig } from '../data/dragonLines';

const HP_MAX = 100;
const HOARD_MAX = 30;
const XP_PER_LEVEL = 100;
const INITIAL_LINE = 'A sleeping dragon. A small hoard. Make some choices.';

export type DragonState = {
  hp: number;
  hoard: number;
  xp: number;
  level: number;
  thought: string;
  lastAction: DragonAction | null;
  // increments each time the user presses a button — used as a key for ephemeral effects
  tick: number;
  shakeTick: number; // bumps on negative actions
  burstTick: number; // bumps on positive actions
  leveledTick: number; // bumps on level up
};

const INITIAL: DragonState = {
  hp: 72,
  hoard: 14,
  xp: 30,
  level: 1,
  thought: INITIAL_LINE,
  lastAction: null,
  tick: 0,
  shakeTick: 0,
  burstTick: 0,
  leveledTick: 0,
};

type Action = { type: 'apply'; cfg: DragonActionConfig } | { type: 'reset' };

function pickLine(action: DragonAction) {
  const bank = DRAGON_LINES[action];
  return bank[Math.floor(Math.random() * bank.length)];
}

function reducer(state: DragonState, action: Action): DragonState {
  if (action.type === 'reset') return { ...INITIAL, tick: state.tick + 1 };
  const cfg = action.cfg;

  let xp = state.xp + cfg.xp;
  let level = state.level;
  let leveledTick = state.leveledTick;
  if (xp >= XP_PER_LEVEL) {
    xp = xp - XP_PER_LEVEL;
    level += 1;
    leveledTick += 1;
  }

  return {
    hp: clamp(state.hp + cfg.hp, 0, HP_MAX),
    hoard: clamp(state.hoard + cfg.hoard, 0, HOARD_MAX),
    xp,
    level,
    thought: pickLine(cfg.id),
    lastAction: cfg.id,
    tick: state.tick + 1,
    shakeTick: cfg.positive ? state.shakeTick : state.shakeTick + 1,
    burstTick: cfg.positive ? state.burstTick + 1 : state.burstTick,
    leveledTick,
  };
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

export function useDragonState() {
  const [state, dispatch] = useReducer(reducer, INITIAL);

  const apply = useCallback((cfg: DragonActionConfig) => dispatch({ type: 'apply', cfg }), []);
  const reset = useCallback(() => dispatch({ type: 'reset' }), []);

  return {
    state,
    apply,
    reset,
    constants: { HP_MAX, HOARD_MAX, XP_PER_LEVEL, ACTIONS },
  };
}
