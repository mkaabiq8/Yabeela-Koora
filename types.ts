
export enum SkillLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Pro = 'Pro',
  Any = 'Any'
}

export enum Position {
  Goalkeeper = 'Goalkeeper',
  Defender = 'Defender',
  Midfielder = 'Midfielder',
  Forward = 'Forward'
}

export enum MatchType {
  FiveASide = '5v5',
  SevenASide = '7v7',
  ElevenASide = '11v11'
}

export enum MatchStatus {
  Upcoming = 'Upcoming',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface Player {
  id: string;
  name: string;
  avatarUrl: string;
  skillLevel: SkillLevel;
  preferredPosition: Position;
  matchesPlayed: number;
  wins: number;
  goals: number;
  ratings: { raterId: string; rating: number }[];
}

export interface Match {
  id: string;
  title: string;
  location: string;
  dateTime: Date;
  playersNeeded: number;
  matchType: MatchType;
  entryFee: number;
  skillLevel: SkillLevel;
  organizer: Player;
  players: Player[];
  status: MatchStatus;
  ratings: Record<string, Record<string, number>>; // { [raterId]: { [ratedId]: rating } }
}