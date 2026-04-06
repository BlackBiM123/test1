'use client';

import { memo } from 'react';
import type { DropItem } from '@/types/drop';
import styles from './DropCard.module.scss';

const STAGGER_DELAY = 0.1;
const SLOT_DURATION = 0.3;

interface DropCardProps {
  item: DropItem;
}

export const DropCard = memo(function DropCard({ item }: DropCardProps) {
  const dropDelay = item.isNew
    ? SLOT_DURATION + (item.staggerIndex ?? 0) * STAGGER_DELAY
    : undefined;

  return (
    <div
      className={`${styles.slot} ${styles[item.rarity]} ${item.isNew ? styles.slotNew : ''}`}
      style={dropDelay !== undefined ? { animationDelay: `0s, ${dropDelay}s` } : undefined}
    >
      <div
        className={`${styles.card} ${item.isNew ? styles.cardNew : ''}`}
        style={dropDelay !== undefined ? { animationDelay: `${dropDelay}s` } : undefined}
      >
        <div className={styles.imageWrap}>
          <img
            src={item.imageUrl}
            alt={item.itemName}
            className={styles.image}
          />
        </div>
        <div className={styles.info}>
          <span className={styles.name} title={item.itemName}>
            {item.itemName}
          </span>
          <span className={styles.price}>${item.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
});
