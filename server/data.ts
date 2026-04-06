import crypto from 'crypto';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'covert';

export interface DropItem {
  id: string;
  itemName: string;
  price: number;
  rarity: Rarity;
  imageUrl: string;
  timestamp: number;
}

const WEAPON_SKINS = [
  'AK-47 | Redline',
  'AK-47 | Neon Rider',
  'AK-47 | Vulcan',
  'AK-47 | Asiimov',
  'AK-47 | Ice Coaled',
  'AWP | Dragon Lore',
  'AWP | Asiimov',
  'AWP | Hyper Beast',
  'AWP | Fade',
  'AWP | Lightning Strike',
  'M4A4 | Howl',
  'M4A4 | Neo-Noir',
  'M4A4 | Desolate Space',
  'M4A4 | The Emperor',
  'M4A1-S | Hyper Beast',
  'M4A1-S | Golden Coil',
  'M4A1-S | Printstream',
  'USP-S | Kill Confirmed',
  'USP-S | Neo-Noir',
  'USP-S | Cortex',
  'Desert Eagle | Blaze',
  'Desert Eagle | Kumicho Dragon',
  'Desert Eagle | Mecha Industries',
  'Glock-18 | Fade',
  'Glock-18 | Gamma Doppler',
  'Karambit | Doppler',
  'Karambit | Fade',
  'Butterfly Knife | Marble Fade',
  'Bayonet | Tiger Tooth',
  'Talon Knife | Crimson Web',
];

interface RarityConfig {
  rarity: Rarity;
  weight: number;
  minPrice: number;
  maxPrice: number;
}

const RARITY_CONFIG: RarityConfig[] = [
  { rarity: 'common', weight: 40, minPrice: 0.5, maxPrice: 5 },
  { rarity: 'rare', weight: 30, minPrice: 5, maxPrice: 25 },
  { rarity: 'epic', weight: 15, minPrice: 25, maxPrice: 100 },
  { rarity: 'legendary', weight: 10, minPrice: 100, maxPrice: 500 },
  { rarity: 'covert', weight: 5, minPrice: 500, maxPrice: 2500 },
];

function pickWeightedRarity(): RarityConfig {
  const totalWeight = RARITY_CONFIG.reduce((sum, r) => sum + r.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const config of RARITY_CONFIG) {
    roll -= config.weight;
    if (roll <= 0) return config;
  }

  return RARITY_CONFIG[0];
}

function randomInRange(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

const RARITY_COLORS: Record<Rarity, string> = {
  common: 'b0b0b0',
  rare: '4b7bec',
  epic: 'a55eea',
  legendary: 'f7b731',
  covert: 'eb3b5a',
};

export function generateRandomDrop(): DropItem {
  const skin = WEAPON_SKINS[Math.floor(Math.random() * WEAPON_SKINS.length)];
  const { rarity, minPrice, maxPrice } = pickWeightedRarity();
  const color = RARITY_COLORS[rarity];
  const encodedName = encodeURIComponent(skin.split(' | ')[0]);

  return {
    id: crypto.randomUUID(),
    itemName: skin,
    price: randomInRange(minPrice, maxPrice),
    rarity,
    imageUrl: `https://placehold.co/120x90/${color}/ffffff?text=${encodedName}&font=roboto`,
    timestamp: Date.now(),
  };
}
