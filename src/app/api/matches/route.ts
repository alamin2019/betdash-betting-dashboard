import { NextResponse } from 'next/server';
import { Match } from '@/types';

// Mock football matches data
const mockMatches: Match[] = [
  {
    id: '1',
    homeTeam: 'Manchester United',
    awayTeam: 'Liverpool',
    league: 'Premier League',
    date: '2024-01-15',
    time: '15:30',
    status: 'upcoming',
    odds: {
      home: 2.1,
      draw: 3.2,
      away: 3.5,
    },
  },
  {
    id: '2',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    league: 'Premier League',
    date: '2024-01-15',
    time: '18:00',
    status: 'upcoming',
    odds: {
      home: 2.8,
      draw: 3.0,
      away: 2.6,
    },
  },
  {
    id: '3',
    homeTeam: 'Barcelona',
    awayTeam: 'Real Madrid',
    league: 'La Liga',
    date: '2024-01-16',
    time: '20:00',
    status: 'upcoming',
    odds: {
      home: 2.3,
      draw: 3.4,
      away: 3.1,
    },
  },
  {
    id: '4',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Borussia Dortmund',
    league: 'Bundesliga',
    date: '2024-01-16',
    time: '17:30',
    status: 'upcoming',
    odds: {
      home: 1.9,
      draw: 3.6,
      away: 4.2,
    },
  },
  {
    id: '5',
    homeTeam: 'PSG',
    awayTeam: 'Marseille',
    league: 'Ligue 1',
    date: '2024-01-17',
    time: '21:00',
    status: 'upcoming',
    odds: {
      home: 1.7,
      draw: 3.8,
      away: 5.0,
    },
  },
  {
    id: '6',
    homeTeam: 'AC Milan',
    awayTeam: 'Inter Milan',
    league: 'Serie A',
    date: '2024-01-17',
    time: '20:45',
    status: 'upcoming',
    odds: {
      home: 2.5,
      draw: 3.1,
      away: 2.9,
    },
  },
  {
    id: '7',
    homeTeam: 'Tottenham',
    awayTeam: 'Manchester City',
    league: 'Premier League',
    date: '2024-01-18',
    time: '16:30',
    status: 'upcoming',
    odds: {
      home: 4.5,
      draw: 3.7,
      away: 1.8,
    },
  },
  {
    id: '8',
    homeTeam: 'Atletico Madrid',
    awayTeam: 'Sevilla',
    league: 'La Liga',
    date: '2024-01-18',
    time: '19:30',
    status: 'upcoming',
    odds: {
      home: 2.2,
      draw: 3.3,
      away: 3.4,
    },
  },
];

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real application, you would fetch from an external API like:
    // const response = await fetch('https://api.football-data.org/v4/matches', {
    //   headers: {
    //     'X-Auth-Token': process.env.FOOTBALL_API_KEY,
    //   },
    // });
    // const data = await response.json();

    return NextResponse.json({
      success: true,
      data: mockMatches,
      count: mockMatches.length,
    });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch matches',
      },
      { status: 500 }
    );
  }
}
