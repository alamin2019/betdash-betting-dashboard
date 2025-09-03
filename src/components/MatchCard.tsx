'use client';

import { useState } from 'react';
import { Match } from '@/types';
import { useBetting } from '@/context/BettingContext';
import { Calendar, Trophy } from 'lucide-react';
import styles from './MatchCard.module.scss';

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const { addSelection, state } = useBetting();
  const [stake, setStake] = useState(10);
  const [selectedOutcome, setSelectedOutcome] = useState<'home' | 'draw' | 'away' | null>(null);

  const isSelected = state.bettingSlip.selections.some(
    (selection) => selection.matchId === match.id
  );

  const handleOutcomeSelect = (outcome: 'home' | 'draw' | 'away') => {
    setSelectedOutcome(outcome);
  };

  const handleAddToSlip = () => {
    if (selectedOutcome && stake > 0) {
      addSelection(match, selectedOutcome, stake);
      setSelectedOutcome(null);
      setStake(10);
    }
  };

  const formatDate = (dateString: string, timeString: string) => {
    const date = new Date(dateString);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${day}, ${monthDay} at ${timeString}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return styles.live;
      case 'finished':
        return styles.finished;
      default:
        return styles.upcoming;
    }
  };

  return (
    <div className={`${styles.matchCard} ${isSelected ? styles.selected : ''}`}>
      <div className={styles.header}>
        <div className={styles.league}>
          <Trophy size={16} />
          <span>{match.league}</span>
        </div>
        <div className={`${styles.status} ${getStatusColor(match.status)}`}>
          {match.status.toUpperCase()}
        </div>
      </div>

      <div className={styles.matchInfo}>
        <div className={styles.dateTime}>
          <Calendar size={14} />
          <span>{formatDate(match.date, match.time)}</span>
        </div>
        
        <div className={styles.teams}>
          <div className={styles.team}>
            <div className={styles.teamName}>{match.homeTeam}</div>
          </div>
          <div className={styles.vs}>VS</div>
          <div className={styles.team}>
            <div className={styles.teamName}>{match.awayTeam}</div>
          </div>
        </div>
      </div>

      <div className={styles.odds}>
        <div className={styles.oddsHeader}>
          <span>Select Outcome & Stake</span>
        </div>
        
        <div className={styles.outcomeButtons}>
          <button
            className={`${styles.outcomeButton} ${
              selectedOutcome === 'home' ? styles.selected : ''
            }`}
            onClick={() => handleOutcomeSelect('home')}
          >
            <div className={styles.outcomeLabel}>Home</div>
            <div className={styles.outcomeOdds}>{match.odds.home.toFixed(2)}</div>
          </button>
          
          <button
            className={`${styles.outcomeButton} ${
              selectedOutcome === 'draw' ? styles.selected : ''
            }`}
            onClick={() => handleOutcomeSelect('draw')}
          >
            <div className={styles.outcomeLabel}>Draw</div>
            <div className={styles.outcomeOdds}>{match.odds.draw.toFixed(2)}</div>
          </button>
          
          <button
            className={`${styles.outcomeButton} ${
              selectedOutcome === 'away' ? styles.selected : ''
            }`}
            onClick={() => handleOutcomeSelect('away')}
          >
            <div className={styles.outcomeLabel}>Away</div>
            <div className={styles.outcomeOdds}>{match.odds.away.toFixed(2)}</div>
          </button>
        </div>

        {selectedOutcome && (
          <div className={styles.stakeSection}>
            <div className={styles.stakeInput}>
              <label htmlFor={`stake-${match.id}`}>Stake (€)</label>
              <input
                id={`stake-${match.id}`}
                type="number"
                min="1"
                step="0.01"
                value={stake}
                onChange={(e) => setStake(parseFloat(e.target.value) || 0)}
                placeholder="Enter stake"
              />
            </div>
            
            <div className={styles.potentialWin}>
              <span>Potential Win: </span>
              <span className={styles.winAmount}>
                €{(stake * match.odds[selectedOutcome]).toFixed(2)}
              </span>
            </div>
            
            <button
              className={styles.addToSlipButton}
              onClick={handleAddToSlip}
              disabled={stake <= 0}
            >
              {isSelected ? 'Update Selection' : 'Add to Betting Slip'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
