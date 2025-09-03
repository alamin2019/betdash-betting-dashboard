import { Metadata } from 'next';
import MatchesPage from '@/components/MatchesPage';

export const metadata: Metadata = {
  title: 'Football Matches - BetDash',
  description: 'View all upcoming football matches with live odds. Place your bets on Premier League, La Liga, Bundesliga, and more.',
  keywords: 'football matches, betting odds, Premier League, La Liga, Bundesliga, Serie A, Ligue 1',
  openGraph: {
    title: 'Football Matches - BetDash',
    description: 'View all upcoming football matches with live odds',
    type: 'website',
  },
};

export default function Matches() {
  return <MatchesPage />;
}
