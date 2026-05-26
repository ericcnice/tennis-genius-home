export type SlamType = 'wimbledon' | 'roland_garros' | 'us_open' | 'australian_open';

export interface GrandSlam {
  id: SlamType;
  name: string;
  location: string;
  surface: string;
  primaryColor: string; // Theme color (matches user palette)
  accentColor: string; // Secondary highlight from palette
  lineColor: string; // Line drawing color
  courtColor: string; // CSS color of the inner court area
  outerColor: string; // CSS color of the outer court area
  textColor: string;
  iconBg: string;
}

export interface TennisPlayer {
  id: string;
  name: string;
  ranking: number;
  country: string;
  flag: string;
  avatar: string;
}

export interface TennisMatch {
  id: string;
  slamId: SlamType;
  player1: TennisPlayer;
  player2: TennisPlayer;
  round: string;
  status: 'live' | 'upcoming' | 'completed';
  score1: number[];
  score2: number[];
  currentPoints1?: string;
  currentPoints2?: string;
  server?: 1 | 2;
  prediction?: 'player1' | 'player2';
  realWinner?: 'player1' | 'player2';
  time?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  points: number;
  accuracy: number;
  flag: string;
  isUser?: boolean;
  streak: number;
}
