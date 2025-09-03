'use client';

import { useState, useEffect } from 'react';
import { Match } from '@/types';
import MatchCard from './MatchCard';
import styles from './MatchesPage.module.scss';

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live'>('all');

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/matches');
      const result = await response.json();
      
      if (result.success) {
        setMatches(result.data);
      } else {
        setError('Failed to fetch matches');
      }
    } catch (err) {
      console.error('Error fetching matches:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true;
    return match.status === filter;
  });

  const getFilterCount = (status: 'all' | 'upcoming' | 'live') => {
    if (status === 'all') return matches.length;
    return matches.filter(match => match.status === status).length;
  };

  if (loading) {
    return (
      <div className={styles.matchesPage}>
        <div className="container">
          <div className={styles.loadingState}>
            <div className="spinner"></div>
            <p>Loading matches...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.matchesPage}>
        <div className="container">
          <div className={styles.errorState}>
            <h2>Error Loading Matches</h2>
            <p>{error}</p>
            <button className="btn btn--primary" onClick={fetchMatches}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.matchesPage}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Football Matches</h1>
          <p className={styles.subtitle}>
            Select matches and place your bets with competitive odds
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <button
            className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            All Matches ({getFilterCount('all')})
          </button>
          <button
            className={`${styles.filterButton} ${filter === 'upcoming' ? styles.active : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming ({getFilterCount('upcoming')})
          </button>
          <button
            className={`${styles.filterButton} ${filter === 'live' ? styles.active : ''}`}
            onClick={() => setFilter('live')}
          >
            Live ({getFilterCount('live')})
          </button>
        </div>

        {/* Matches Grid */}
        {filteredMatches.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No matches found</h3>
            <p>Try adjusting your filters or check back later for new matches.</p>
          </div>
        ) : (
          <div className={styles.matchesGrid}>
            {filteredMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}

        {/* Refresh Button */}
        <div className={styles.refreshSection}>
          <button
            className="btn btn--secondary"
            onClick={fetchMatches}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Refreshing...
              </>
            ) : (
              'Refresh Matches'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
