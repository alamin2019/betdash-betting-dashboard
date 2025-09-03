'use client';

import Link from 'next/link';
import { useBetting } from '@/context/BettingContext';
import { Target, Home, Calendar } from 'lucide-react';
import styles from './Header.module.scss';

export default function Header() {
  const { state, toggleSlip } = useBetting();
  const selectionCount = state.bettingSlip.selections.length;

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            <h1>BetDash</h1>
          </Link>
          
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link href="/matches" className={styles.navLink}>
              <Calendar size={18} />
              <span>Matches</span>
            </Link>
          </nav>

          <button
            className={`${styles.bettingSlipButton} ${selectionCount > 0 ? styles.hasSelections : ''}`}
            onClick={toggleSlip}
          >
            <Target size={20} className={styles.bettingSlipIcon} />
            <span className={styles.bettingSlipText}>
              Betting Slip
              {selectionCount > 0 && (
                <span className={styles.selectionCount}>({selectionCount})</span>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
