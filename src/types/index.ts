export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  league: string;
  date: string;
  time: string;
  status: 'upcoming' | 'live' | 'finished';
  odds: {
    home: number;
    draw: number;
    away: number;
  };
}

export interface BetSelection {
  matchId: string;
  match: Match;
  selection: 'home' | 'draw' | 'away';
  odds: number;
  stake: number;
  potentialWin: number;
}

export interface BettingSlip {
  selections: BetSelection[];
  totalStake: number;
  totalPotentialWin: number;
}

export interface SubmitBetRequest {
  selections: BetSelection[];
  totalStake: number;
  totalPotentialWin: number;
  customerInfo?: {
    name?: string;
    email?: string;
  };
}

export interface SubmitBetResponse {
  success: boolean;
  betId?: string;
  message: string;
  data?: SubmitBetRequest;
}
