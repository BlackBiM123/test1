export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'covert';

export interface DropItem {
  id: string;
  itemName: string;
  price: number;
  rarity: Rarity;
  imageUrl: string;
  timestamp: number;
  isNew?: boolean;
  staggerIndex?: number;
}
