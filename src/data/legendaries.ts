import type { LegendaryInfo, LegendaryMinionId, RuneCost } from '../state/types.ts';

/**
 * ============================================================================
 * NECROMERGER LEGENDARY MINIONS CONFIGURATION
 * ============================================================================
 * 
 * Contains all metadata, fixed rune requirements, and base Wobular rewards
 * for each Legendary minion in the game.
 * 
 * Wobular Rule:
 *   - Feeding a legendary craving grants its minion's baseWobular
 *   - PLUS +1 additional Wobular from Mother's Handbag.
 */
export const MOTHERS_ACCENT_COLORS = ['#38bdf8', '#4ade80', '#c084fc'];

export const LEGENDARIES: Record<LegendaryMinionId, LegendaryInfo> = {
  lich: {
    id: 'lich',
    name: 'Lich',
    group: 1,
    baseWobular: 2,
    runeCosts: {
      ice: 640,
    },
    recipeDescription: '2x Lv5 Grave',
    accentColor: '#38bdf8', // Ice Cyan
  },
  gorgon: {
    id: 'gorgon',
    name: 'Gorgon',
    group: 1,
    baseWobular: 2,
    runeCosts: {
      poison: 640,
    },
    recipeDescription: '2x Lv5 Cupboard',
    accentColor: '#4ade80', // Poison Green
  },
  harpy: {
    id: 'harpy',
    name: 'Harpy',
    group: 1,
    baseWobular: 2,
    runeCosts: {
      blood: 640,
    },
    recipeDescription: '2x Lv5 Altar',
    accentColor: '#f87171', // Blood Red
  },
  robo_chicken: {
    id: 'robo_chicken',
    name: 'Robo Chicken',
    group: 3,
    baseWobular: 3,
    runeCosts: {
      ice: 960,
      poison: 480,
    },
    recipeDescription: '2x Lv5 Foul Chicken',
    accentColor: '#fbbf24', // Amber / Gold
  },
  reaper: {
    id: 'reaper',
    name: 'Reaper',
    group: 2,
    baseWobular: 4,
    runeCosts: {
      ice: 1600,
      moon: 640,
    },
    recipeDescription: '2x Lv5 Lectern',
    accentColor: '#c084fc', // Moon Violet
  },
  cyclops: {
    id: 'cyclops',
    name: 'Cyclops',
    group: 2,
    baseWobular: 4,
    runeCosts: {
      poison: 1600,
      moon: 640,
    },
    recipeDescription: '2x Lv5 Fridge',
    accentColor: '#2dd4bf', // Teal
  },
  archdemon: {
    id: 'archdemon',
    name: 'Archdemon',
    group: 2,
    baseWobular: 4,
    runeCosts: {
      blood: 960,
      death: 960,
    },
    recipeDescription: '2x Lv5 Portal',
    accentColor: '#e11d48', // Crimson / Death
  },
  shield_bot: {
    id: 'shield_bot',
    name: 'Shield Bot',
    group: 3,
    baseWobular: 4,
    runeCosts: {
      cosmic: 640,
    },
    recipeDescription: '2x Lv5 Crashed Saucer',
    accentColor: '#60a5fa', // Blue
  },
  soul_stalker: {
    id: 'soul_stalker',
    name: 'Soul Stalker',
    group: 3,
    baseWobular: 6,
    runeCosts: {
      cosmic: 800,
      death: 800,
    },
    recipeDescription: '2x Lv2 Soul Grinder',
    accentColor: '#ec4899', // Cosmic Pink
  },
  the_cursed: {
    id: 'the_cursed',
    name: 'The Cursed',
    group: 4,
    baseWobular: 7,
    runeCosts: {
      ice: 2240,
      moon: 640,
    },
    recipeDescription: 'Lich + Reaper',
    accentColor: '#a78bfa', // Purple
  },
  the_colossus: {
    id: 'the_colossus',
    name: 'The Colossus',
    group: 4,
    baseWobular: 7,
    runeCosts: {
      poison: 2240,
      moon: 640,
    },
    recipeDescription: 'Gorgon + Cyclops',
    accentColor: '#f43f5e', // Rose
  },
  the_infernal: {
    id: 'the_infernal',
    name: 'The Infernal',
    group: 4,
    baseWobular: 7,
    runeCosts: {
      blood: 1600,
      death: 960,
    },
    recipeDescription: 'Harpy + Archdemon',
    accentColor: '#f97316', // Orange Flame
  },
  singularity: {
    id: 'singularity',
    name: 'Singularity',
    group: 5, // 5 = "Mother's"
    groupName: "Mother's",
    baseWobular: 9,
    runeCosts: {
      moon: 1600,
      cosmic: 1600,
    },
    recipeDescription: '2x Lv2 Meteorite',
    accentColor: '#38bdf8',
    accentColors: [...MOTHERS_ACCENT_COLORS],
  },
  binary: {
    id: 'binary',
    name: 'Binary',
    group: 5, // 5 = "Mother's"
    groupName: "Mother's",
    baseWobular: 9,
    runeCosts: {
      ice: 3600,
      poison: 3600,
    },
    recipeDescription: '2x Lv2 2D Printer',
    accentColor: '#38bdf8',
    accentColors: [...MOTHERS_ACCENT_COLORS],
  },
  tercet: {
    id: 'tercet',
    name: 'Tercet',
    group: 5, // 5 = "Mother's"
    groupName: "Mother's",
    baseWobular: 9,
    runeCosts: {
      cosmic: 800,
    },
    prismCost: 8,
    recipeDescription: '2x Lv2 Floating Prism',
    accentColor: '#38bdf8',
    accentColors: [...MOTHERS_ACCENT_COLORS],
  },
};

export const ALL_LEGENDARY_IDS: LegendaryMinionId[] = [
  'lich',
  'gorgon',
  'harpy',
  'robo_chicken',
  'reaper',
  'cyclops',
  'archdemon',
  'shield_bot',
  'soul_stalker',
  'the_cursed',
  'the_colossus',
  'the_infernal',
  'singularity',
  'binary',
  'tercet',
];

/**
 * 3-step continuous Lv1 Prism build-cost cycle (wiki "Prism" Rune Costs table):
 * 1st: 300 Moon + 600 Ice
 * 2nd: 250 Death + 500 Poison
 * 3rd: 200 Cosmic + 400 Blood
 */
export const PRISM_BUILD_COST_CYCLE: RuneCost[] = [
  { moon: 300, ice: 600 },
  { death: 250, poison: 500 },
  { cosmic: 200, blood: 400 },
];

/**
 * Deterministically estimates total runes required to build `prismCount` Lv1 Prisms
 * assuming the continuous 3-step cycle starting at index 0.
 */
export function calculateEstimatedPrismRunes(prismCount: number): Required<RuneCost> {
  const totals: Required<RuneCost> = {
    ice: 0,
    poison: 0,
    blood: 0,
    moon: 0,
    death: 0,
    cosmic: 0,
  };

  if (prismCount <= 0) return totals;

  const cycleLen = PRISM_BUILD_COST_CYCLE.length;
  const fullCycles = Math.floor(prismCount / cycleLen);
  const remainder = prismCount % cycleLen;

  const addStep = (step: RuneCost, multiplier: number) => {
    if (step.ice) totals.ice += step.ice * multiplier;
    if (step.poison) totals.poison += step.poison * multiplier;
    if (step.blood) totals.blood += step.blood * multiplier;
    if (step.moon) totals.moon += step.moon * multiplier;
    if (step.death) totals.death += step.death * multiplier;
    if (step.cosmic) totals.cosmic += step.cosmic * multiplier;
  };

  if (fullCycles > 0) {
    for (const step of PRISM_BUILD_COST_CYCLE) {
      addStep(step, fullCycles);
    }
  }

  for (let i = 0; i < remainder; i++) {
    addStep(PRISM_BUILD_COST_CYCLE[i], 1);
  }

  return totals;
}

/**
 * Convenient lookup map of rune costs extracted directly from LEGENDARIES
 */
export const LEGENDARY_RUNE_COSTS: Record<LegendaryMinionId, RuneCost> = Object.fromEntries(
  Object.entries(LEGENDARIES).map(([id, info]) => [id, info.runeCosts])
) as Record<LegendaryMinionId, RuneCost>;
