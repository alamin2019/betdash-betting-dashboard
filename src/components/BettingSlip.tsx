'use client';

import { useState } from 'react';
import { useBetting } from '@/context/BettingContext';
import { SubmitBetRequest } from '@/types';
import { X, Trash2, CreditCard } from 'lucide-react';
import styles from './BettingSlip.module.scss';

export default function BettingSlip() {
  const { state, removeSelection, updateStake, clearSlip, closeSlip } = useBetting();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleStakeChange = (matchId: string, stake: string) => {
    const numericStake = parseFloat(stake) || 0;
    updateStake(matchId, numericStake);
  };

  const handleSubmitBet = async () => {
    if (state.bettingSlip.selections.length === 0) {
      setSubmitMessage({ type: 'error', text: 'Please add at least one selection to your betting slip.' });
      return;
    }

    if (state.bettingSlip.totalStake <= 0) {
      setSubmitMessage({ type: 'error', text: 'Please enter a valid stake amount.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const betData: SubmitBetRequest = {
        selections: state.bettingSlip.selections,
        totalStake: state.bettingSlip.totalStake,
        totalPotentialWin: state.bettingSlip.totalPotentialWin,
      };

      const response = await fetch('/api/submit-bet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(betData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage({ 
          type: 'success', 
          text: `Bet submitted successfully! Bet ID: ${result.betId}` 
        });
        clearSlip();
        // Close slip after 3 seconds
        setTimeout(() => {
          closeSlip();
          setSubmitMessage(null);
        }, 3000);
      } else {
        setSubmitMessage({ 
          type: 'error', 
          text: result.message || 'Failed to submit bet. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Error submitting bet:', error);
      setSubmitMessage({ 
        type: 'error', 
        text: 'Network error. Please check your connection and try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!state.isOpen) {
    return null;
  }

  return (
    <div className={styles.overlay} onClick={closeSlip}>
      <div className={styles.bettingSlip} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Betting Slip</h2>
          <button className={styles.closeButton} onClick={closeSlip}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.content}>
          {state.bettingSlip.selections.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Your betting slip is empty</p>
              <p>Add selections from the matches page to get started</p>
            </div>
          ) : (
            <>
              <div className={styles.selections}>
                {state.bettingSlip.selections.map((selection) => (
                  <div key={selection.matchId} className={styles.selection}>
                    <div className={styles.matchInfo}>
                      <div className={styles.teams}>
                        {selection.match.homeTeam} vs {selection.match.awayTeam}
                      </div>
                      <div className={styles.selectionType}>
                        {selection.selection === 'home' && 'Home Win'}
                        {selection.selection === 'draw' && 'Draw'}
                        {selection.selection === 'away' && 'Away Win'}
                      </div>
                      <div className={styles.odds}>
                        @ {selection.odds.toFixed(2)}
                      </div>
                    </div>
                    
                    <div className={styles.stakeInput}>
                      <label>Stake (€)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={selection.stake}
                        onChange={(e) => handleStakeChange(selection.matchId, e.target.value)}
                        placeholder="0.00"
                      />
                    </div>
                    
                    <div className={styles.potentialWin}>
                      <div className={styles.label}>Potential Win</div>
                      <div className={styles.amount}>€{selection.potentialWin.toFixed(2)}</div>
                    </div>
                    
                    <button
                      className={styles.removeButton}
                      onClick={() => removeSelection(selection.matchId)}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className={styles.summary}>
                <div className={styles.summaryRow}>
                  <span>Total Stake:</span>
                  <span>€{state.bettingSlip.totalStake.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Total Potential Win:</span>
                  <span>€{state.bettingSlip.totalPotentialWin.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Profit:</span>
                  <span>€{(state.bettingSlip.totalPotentialWin - state.bettingSlip.totalStake).toFixed(2)}</span>
                </div>
              </div>

              {submitMessage && (
                <div className={`${styles.message} ${styles[submitMessage.type]}`}>
                  {submitMessage.text}
                </div>
              )}

              <div className={styles.actions}>
                <button
                  className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
                  onClick={handleSubmitBet}
                  disabled={isSubmitting || state.bettingSlip.totalStake <= 0}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CreditCard size={20} />
                      Place Bet
                    </>
                  )}
                </button>
                
                <button
                  className={styles.clearButton}
                  onClick={clearSlip}
                  disabled={isSubmitting}
                >
                  <Trash2 size={16} />
                  Clear All
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
