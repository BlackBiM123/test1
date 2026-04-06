'use client';

import { useLiveDrops } from '@/hooks/useLiveDrops';
import { DropCard } from '@/components/DropCard/DropCard';
import styles from './LiveDropStrip.module.scss';

export function LiveDropStrip() {
  const { items, dispatch } = useLiveDrops();

  return (
    <section
      className={styles.strip}
      onMouseEnter={() => dispatch({ type: 'SET_PAUSED', payload: true })}
      onMouseLeave={() => dispatch({ type: 'SET_PAUSED', payload: false })}
    >
      <div className={styles.track}>
        {items.map((item) => (
          <DropCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
