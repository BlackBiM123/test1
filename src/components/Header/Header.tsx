'use client';

import { useLiveDrops } from '@/hooks/useLiveDrops';
import styles from './Header.module.scss';

export function Header() {
  const { isConnected, isPaused } = useLiveDrops();

  return (
    <header className={styles.header}>
      <span className={`${styles.liveIndicator} ${isConnected ? styles.connected : ''}`} />
      <h1 className={styles.title}>LIVE DROPS</h1>
      {isPaused && (
        <span className={styles.pauseIndicator}>PAUSED</span>
      )}
    </header>
  );
}
