/**
 * NBA Analytics Dashboard — Data Layer
 * Design: "Fast Break" — Premium Sports Analytics
 * Data: 2024-25 NBA regular season. Box-score averages, TS% and monthly trends
 * come from ESPN; PER, win shares, BPM and +/- are hand-entered.
 */

export interface Player {
  id: number;
  espnId: string;
  name: string;
  team: string;
  teamAbbr: string;
  position: string;
  age: number;
  number: string;
  gp: number;
  mpg: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  topg: number;
  fgPct: number;
  fg3Pct: number;
  ftPct: number;
  plusMinus: number;
  per: number;
  ts: number;
  ws: number;
  bpm: number;
  imageUrl?: string;
}

export interface Team {
  id: number;
  name: string;
  abbr: string;
  city: string;
  conference: "East" | "West";
  division: string;
  wins: number;
  losses: number;
  pct: number;
  gb: number;
  homeRecord: string;
  awayRecord: string;
  lastTen: string;
  streak: string;
  ppg: number;
  oppPpg: number;
  color: string;
  secondaryColor: string;
}

export interface SeasonTrend {
  month: string;
  ppg: number;
  rpg: number;
  apg: number;
  fgPct: number;
}

export const TOP_PLAYERS: Player[] = [
  {
    id: 1, espnId: "4278073", name: "Shai Gilgeous-Alexander", team: "Oklahoma City Thunder", teamAbbr: "OKC",
    position: "PG", age: 26, number: "2", gp: 76, mpg: 34.2,
    ppg: 32.7, rpg: 5.0, apg: 6.4, spg: 1.7, bpg: 1.0, topg: 2.4,
    fgPct: 51.9, fg3Pct: 37.5, ftPct: 89.8, plusMinus: 9.8,
    per: 31.2, ts: 63.7, ws: 14.2, bpm: 9.4,
  },
  {
    id: 2, espnId: "3112335", name: "Nikola Jokic", team: "Denver Nuggets", teamAbbr: "DEN",
    position: "C", age: 30, number: "15", gp: 70, mpg: 36.7,
    ppg: 29.6, rpg: 12.7, apg: 10.2, spg: 1.8, bpg: 0.6, topg: 3.3,
    fgPct: 57.6, fg3Pct: 41.7, ftPct: 80.0, plusMinus: 11.2,
    per: 34.8, ts: 66.3, ws: 16.8, bpm: 12.1,
  },
  {
    id: 3, espnId: "3032977", name: "Giannis Antetokounmpo", team: "Milwaukee Bucks", teamAbbr: "MIL",
    position: "PF", age: 30, number: "34", gp: 67, mpg: 34.2,
    ppg: 30.4, rpg: 11.9, apg: 6.5, spg: 0.9, bpg: 1.2, topg: 3.1,
    fgPct: 60.1, fg3Pct: 22.2, ftPct: 61.7, plusMinus: 7.3,
    per: 32.1, ts: 62.5, ws: 13.4, bpm: 10.2,
  },
  {
    id: 4, espnId: "3945274", name: "Luka Doncic", team: "Los Angeles Lakers", teamAbbr: "LAL",
    position: "PG", age: 26, number: "77", gp: 50, mpg: 35.4,
    ppg: 28.2, rpg: 8.2, apg: 7.7, spg: 1.8, bpg: 0.4, topg: 3.6,
    fgPct: 45.0, fg3Pct: 36.8, ftPct: 78.2, plusMinus: 5.1,
    per: 28.9, ts: 58.7, ws: 9.8, bpm: 8.2,
  },
  {
    id: 5, espnId: "4065648", name: "Jayson Tatum", team: "Boston Celtics", teamAbbr: "BOS",
    position: "SF", age: 27, number: "0", gp: 72, mpg: 36.4,
    ppg: 26.8, rpg: 8.7, apg: 6.0, spg: 1.1, bpg: 0.5, topg: 2.9,
    fgPct: 45.2, fg3Pct: 34.3, ftPct: 81.4, plusMinus: 8.4,
    per: 24.7, ts: 58.2, ws: 11.2, bpm: 6.8,
  },
  {
    id: 6, espnId: "4594268", name: "Anthony Edwards", team: "Minnesota Timberwolves", teamAbbr: "MIN",
    position: "SG", age: 23, number: "5", gp: 79, mpg: 36.3,
    ppg: 27.6, rpg: 5.7, apg: 4.5, spg: 1.2, bpg: 0.6, topg: 3.2,
    fgPct: 44.7, fg3Pct: 39.5, ftPct: 83.7, plusMinus: 6.7,
    per: 23.4, ts: 59.5, ws: 10.1, bpm: 5.9,
  },
  {
    id: 7, espnId: "1966", name: "LeBron James", team: "Los Angeles Lakers", teamAbbr: "LAL",
    position: "SF", age: 40, number: "23", gp: 70, mpg: 34.9,
    ppg: 24.4, rpg: 7.8, apg: 8.2, spg: 1.0, bpg: 0.6, topg: 3.7,
    fgPct: 51.3, fg3Pct: 37.6, ftPct: 78.2, plusMinus: 4.2,
    per: 25.3, ts: 60.4, ws: 8.9, bpm: 5.4,
  },
  {
    id: 8, espnId: "3975", name: "Stephen Curry", team: "Golden State Warriors", teamAbbr: "GSW",
    position: "PG", age: 37, number: "30", gp: 70, mpg: 32.2,
    ppg: 24.5, rpg: 4.4, apg: 6.0, spg: 1.1, bpg: 0.4, topg: 2.9,
    fgPct: 44.8, fg3Pct: 39.7, ftPct: 93.3, plusMinus: 5.8,
    per: 23.8, ts: 61.8, ws: 9.7, bpm: 5.1,
  },
  {
    id: 9, espnId: "3202", name: "Kevin Durant", team: "Phoenix Suns", teamAbbr: "PHX",
    position: "SF", age: 36, number: "35", gp: 62, mpg: 36.5,
    ppg: 26.6, rpg: 6.0, apg: 4.2, spg: 0.8, bpg: 1.2, topg: 3.1,
    fgPct: 52.7, fg3Pct: 43.0, ftPct: 83.9, plusMinus: 3.9,
    per: 26.4, ts: 64.2, ws: 9.2, bpm: 6.1,
  },
  {
    id: 10, espnId: "3908809", name: "Donovan Mitchell", team: "Cleveland Cavaliers", teamAbbr: "CLE",
    position: "SG", age: 28, number: "45", gp: 71, mpg: 31.4,
    ppg: 24.0, rpg: 4.5, apg: 5.0, spg: 1.3, bpg: 0.2, topg: 2.1,
    fgPct: 44.3, fg3Pct: 36.8, ftPct: 82.3, plusMinus: 7.1,
    per: 24.1, ts: 57.5, ws: 10.4, bpm: 6.3,
  },
  {
    id: 11, espnId: "4396993", name: "Tyrese Haliburton", team: "Indiana Pacers", teamAbbr: "IND",
    position: "PG", age: 25, number: "0", gp: 73, mpg: 33.6,
    ppg: 18.6, rpg: 3.5, apg: 9.2, spg: 1.4, bpg: 0.7, topg: 1.6,
    fgPct: 47.3, fg3Pct: 38.8, ftPct: 85.1, plusMinus: 6.2,
    per: 22.7, ts: 61.6, ws: 8.6, bpm: 5.7,
  },
  {
    id: 12, espnId: "3136193", name: "Devin Booker", team: "Phoenix Suns", teamAbbr: "PHX",
    position: "SG", age: 28, number: "1", gp: 75, mpg: 37.3,
    ppg: 25.6, rpg: 4.1, apg: 7.1, spg: 0.9, bpg: 0.2, topg: 2.9,
    fgPct: 46.1, fg3Pct: 33.2, ftPct: 89.4, plusMinus: 2.1,
    per: 22.9, ts: 58.9, ws: 7.8, bpm: 4.3,
  },
  {
    id: 13, espnId: "4066261", name: "Bam Adebayo", team: "Miami Heat", teamAbbr: "MIA",
    position: "C", age: 27, number: "13", gp: 78, mpg: 34.3,
    ppg: 18.1, rpg: 9.6, apg: 4.3, spg: 1.3, bpg: 0.7, topg: 2.1,
    fgPct: 48.5, fg3Pct: 35.7, ftPct: 76.5, plusMinus: 4.8,
    per: 22.1, ts: 56.1, ws: 8.9, bpm: 3.8,
  },
  {
    id: 14, espnId: "4277905", name: "Trae Young", team: "Atlanta Hawks", teamAbbr: "ATL",
    position: "PG", age: 26, number: "11", gp: 76, mpg: 36.0,
    ppg: 24.2, rpg: 3.1, apg: 11.6, spg: 1.2, bpg: 0.2, topg: 4.7,
    fgPct: 41.1, fg3Pct: 34.0, ftPct: 87.5, plusMinus: -2.4,
    per: 21.8, ts: 56.7, ws: 5.4, bpm: 3.1,
  },
  {
    id: 15, espnId: "4279888", name: "Ja Morant", team: "Memphis Grizzlies", teamAbbr: "MEM",
    position: "PG", age: 25, number: "12", gp: 50, mpg: 30.4,
    ppg: 23.2, rpg: 4.1, apg: 7.3, spg: 1.2, bpg: 0.2, topg: 3.7,
    fgPct: 45.4, fg3Pct: 30.9, ftPct: 82.4, plusMinus: 1.8,
    per: 21.4, ts: 56.3, ws: 5.8, bpm: 3.6,
  },
];

export const TEAM_STANDINGS: Team[] = [
  // Eastern Conference
  {
    id: 1, name: "Cleveland Cavaliers", abbr: "CLE", city: "Cleveland",
    conference: "East", division: "Central",
    wins: 62, losses: 20, pct: 0.756, gb: 0,
    homeRecord: "33-8", awayRecord: "29-12", lastTen: "8-2", streak: "W3",
    ppg: 115.2, oppPpg: 107.4, color: "#6F263D", secondaryColor: "#FFB81C",
  },
  {
    id: 2, name: "Boston Celtics", abbr: "BOS", city: "Boston",
    conference: "East", division: "Atlantic",
    wins: 58, losses: 24, pct: 0.707, gb: 4,
    homeRecord: "31-10", awayRecord: "27-14", lastTen: "7-3", streak: "W1",
    ppg: 118.6, oppPpg: 110.2, color: "#007A33", secondaryColor: "#BA9653",
  },
  {
    id: 3, name: "New York Knicks", abbr: "NYK", city: "New York",
    conference: "East", division: "Atlantic",
    wins: 52, losses: 30, pct: 0.634, gb: 10,
    homeRecord: "29-12", awayRecord: "23-18", lastTen: "6-4", streak: "L1",
    ppg: 113.4, oppPpg: 109.8, color: "#006BB6", secondaryColor: "#F58426",
  },
  {
    id: 4, name: "Milwaukee Bucks", abbr: "MIL", city: "Milwaukee",
    conference: "East", division: "Central",
    wins: 49, losses: 33, pct: 0.598, gb: 13,
    homeRecord: "27-14", awayRecord: "22-19", lastTen: "5-5", streak: "W2",
    ppg: 116.8, oppPpg: 113.2, color: "#00471B", secondaryColor: "#EEE1C6",
  },
  {
    id: 5, name: "Indiana Pacers", abbr: "IND", city: "Indianapolis",
    conference: "East", division: "Central",
    wins: 47, losses: 35, pct: 0.573, gb: 15,
    homeRecord: "26-15", awayRecord: "21-20", lastTen: "6-4", streak: "W1",
    ppg: 122.1, oppPpg: 118.7, color: "#002D62", secondaryColor: "#FDBB30",
  },
  {
    id: 6, name: "Miami Heat", abbr: "MIA", city: "Miami",
    conference: "East", division: "Southeast",
    wins: 44, losses: 38, pct: 0.537, gb: 18,
    homeRecord: "24-17", awayRecord: "20-21", lastTen: "5-5", streak: "L2",
    ppg: 111.3, oppPpg: 110.1, color: "#98002E", secondaryColor: "#F9A01B",
  },
  {
    id: 7, name: "Philadelphia 76ers", abbr: "PHI", city: "Philadelphia",
    conference: "East", division: "Atlantic",
    wins: 42, losses: 40, pct: 0.512, gb: 20,
    homeRecord: "23-18", awayRecord: "19-22", lastTen: "4-6", streak: "L3",
    ppg: 112.7, oppPpg: 113.4, color: "#006BB6", secondaryColor: "#ED174C",
  },
  {
    id: 8, name: "Orlando Magic", abbr: "ORL", city: "Orlando",
    conference: "East", division: "Southeast",
    wins: 41, losses: 41, pct: 0.500, gb: 21,
    homeRecord: "22-19", awayRecord: "19-22", lastTen: "5-5", streak: "W1",
    ppg: 108.9, oppPpg: 108.2, color: "#0077C0", secondaryColor: "#C4CED4",
  },
  // Western Conference
  {
    id: 9, name: "Oklahoma City Thunder", abbr: "OKC", city: "Oklahoma City",
    conference: "West", division: "Northwest",
    wins: 64, losses: 18, pct: 0.780, gb: 0,
    homeRecord: "34-7", awayRecord: "30-11", lastTen: "9-1", streak: "W5",
    ppg: 119.3, oppPpg: 108.6, color: "#007AC1", secondaryColor: "#EF3B24",
  },
  {
    id: 10, name: "Houston Rockets", abbr: "HOU", city: "Houston",
    conference: "West", division: "Southwest",
    wins: 52, losses: 30, pct: 0.634, gb: 12,
    homeRecord: "28-13", awayRecord: "24-17", lastTen: "7-3", streak: "W2",
    ppg: 114.8, oppPpg: 110.3, color: "#CE1141", secondaryColor: "#C4CED4",
  },
  {
    id: 11, name: "Denver Nuggets", abbr: "DEN", city: "Denver",
    conference: "West", division: "Northwest",
    wins: 50, losses: 32, pct: 0.610, gb: 14,
    homeRecord: "28-13", awayRecord: "22-19", lastTen: "6-4", streak: "W1",
    ppg: 117.4, oppPpg: 113.1, color: "#0E2240", secondaryColor: "#FEC524",
  },
  {
    id: 12, name: "Los Angeles Lakers", abbr: "LAL", city: "Los Angeles",
    conference: "West", division: "Pacific",
    wins: 47, losses: 35, pct: 0.573, gb: 17,
    homeRecord: "26-15", awayRecord: "21-20", lastTen: "5-5", streak: "L1",
    ppg: 115.9, oppPpg: 113.7, color: "#552583", secondaryColor: "#FDB927",
  },
  {
    id: 13, name: "Minnesota Timberwolves", abbr: "MIN", city: "Minneapolis",
    conference: "West", division: "Northwest",
    wins: 46, losses: 36, pct: 0.561, gb: 18,
    homeRecord: "25-16", awayRecord: "21-20", lastTen: "5-5", streak: "W2",
    ppg: 113.2, oppPpg: 111.4, color: "#0C2340", secondaryColor: "#236192",
  },
  {
    id: 14, name: "Golden State Warriors", abbr: "GSW", city: "San Francisco",
    conference: "West", division: "Pacific",
    wins: 44, losses: 38, pct: 0.537, gb: 20,
    homeRecord: "24-17", awayRecord: "20-21", lastTen: "5-5", streak: "W1",
    ppg: 116.2, oppPpg: 114.8, color: "#1D428A", secondaryColor: "#FFC72C",
  },
  {
    id: 15, name: "Phoenix Suns", abbr: "PHX", city: "Phoenix",
    conference: "West", division: "Pacific",
    wins: 40, losses: 42, pct: 0.488, gb: 24,
    homeRecord: "22-19", awayRecord: "18-23", lastTen: "4-6", streak: "L2",
    ppg: 114.1, oppPpg: 115.6, color: "#1D1160", secondaryColor: "#E56020",
  },
  {
    id: 16, name: "Dallas Mavericks", abbr: "DAL", city: "Dallas",
    conference: "West", division: "Southwest",
    wins: 38, losses: 44, pct: 0.463, gb: 26,
    homeRecord: "21-20", awayRecord: "17-24", lastTen: "4-6", streak: "L1",
    ppg: 112.8, oppPpg: 115.2, color: "#00538C", secondaryColor: "#002B5E",
  },
];

export const SCORING_LEADERS = TOP_PLAYERS.slice().sort((a, b) => b.ppg - a.ppg).slice(0, 10);
export const ASSIST_LEADERS = TOP_PLAYERS.slice().sort((a, b) => b.apg - a.apg).slice(0, 10);
export const REBOUND_LEADERS = TOP_PLAYERS.slice().sort((a, b) => b.rpg - a.rpg).slice(0, 10);

export const EAST_STANDINGS = TEAM_STANDINGS.filter(t => t.conference === "East").sort((a, b) => b.wins - a.wins);
export const WEST_STANDINGS = TEAM_STANDINGS.filter(t => t.conference === "West").sort((a, b) => b.wins - a.wins);

export const TEAM_STATS_COMPARISON = [
  { category: "PPG", OKC: 119.3, BOS: 118.6, CLE: 115.2, DEN: 117.4, LAL: 115.9 },
  { category: "OPP PPG", OKC: 108.6, BOS: 110.2, CLE: 107.4, DEN: 113.1, LAL: 113.7 },
  { category: "3P%", OKC: 38.4, BOS: 39.1, CLE: 37.8, DEN: 36.2, LAL: 37.1 },
  { category: "FG%", OKC: 49.2, BOS: 48.7, CLE: 48.1, DEN: 50.3, LAL: 48.9 },
  { category: "AST", OKC: 27.4, BOS: 26.8, CLE: 25.1, DEN: 29.2, LAL: 26.3 },
  { category: "REB", OKC: 43.8, BOS: 44.2, CLE: 42.7, DEN: 46.1, LAL: 43.4 },
];

// Real monthly regular-season averages from ESPN game logs (2024-25).
// Months a player missed entirely are left out.
export const PLAYER_SEASON_TRENDS: Record<number, SeasonTrend[]> = {
  // Shai Gilgeous-Alexander
  1: [
    { month: "Oct", ppg: 26.0, rpg: 7.5, apg: 6.0, fgPct: 42.7 },
    { month: "Nov", ppg: 30.9, rpg: 4.7, apg: 6.7, fgPct: 52.5 },
    { month: "Dec", ppg: 33.3, rpg: 5.8, apg: 5.2, fgPct: 56.3 },
    { month: "Jan", ppg: 35.6, rpg: 4.5, apg: 5.8, fgPct: 53.0 },
    { month: "Feb", ppg: 31.7, rpg: 4.9, apg: 6.8, fgPct: 50.6 },
    { month: "Mar", ppg: 34.7, rpg: 4.3, apg: 7.4, fgPct: 51.7 },
    { month: "Apr", ppg: 30.8, rpg: 4.8, apg: 6.5, fgPct: 47.4 },
  ],
  // Nikola Jokic
  2: [
    { month: "Oct", ppg: 31.5, rpg: 12.3, apg: 9.3, fgPct: 57.3 },
    { month: "Nov", ppg: 29.0, rpg: 13.5, apg: 11.2, fgPct: 56.5 },
    { month: "Dec", ppg: 32.2, rpg: 12.6, apg: 8.4, fgPct: 55.9 },
    { month: "Jan", ppg: 27.0, rpg: 12.8, apg: 11.4, fgPct: 58.5 },
    { month: "Feb", ppg: 27.3, rpg: 12.3, apg: 11.6, fgPct: 61.0 },
    { month: "Mar", ppg: 30.0, rpg: 13.3, apg: 8.8, fgPct: 55.7 },
    { month: "Apr", ppg: 33.2, rpg: 12.0, apg: 10.5, fgPct: 60.0 },
  ],
  // Giannis Antetokounmpo
  3: [
    { month: "Oct", ppg: 30.4, rpg: 11.6, apg: 5.8, fgPct: 65.6 },
    { month: "Nov", ppg: 34.0, rpg: 12.1, apg: 7.0, fgPct: 59.3 },
    { month: "Dec", ppg: 31.9, rpg: 10.9, apg: 4.5, fgPct: 61.4 },
    { month: "Jan", ppg: 30.5, rpg: 13.2, apg: 5.7, fgPct: 60.0 },
    { month: "Feb", ppg: 24.8, rpg: 11.7, apg: 5.7, fgPct: 59.8 },
    { month: "Mar", ppg: 28.3, rpg: 11.2, apg: 6.3, fgPct: 58.4 },
    { month: "Apr", ppg: 31.8, rpg: 12.0, apg: 11.8, fgPct: 60.7 },
  ],
  // Luka Doncic
  4: [
    { month: "Oct", ppg: 27.2, rpg: 8.4, apg: 6.0, fgPct: 38.7 },
    { month: "Nov", ppg: 28.6, rpg: 7.2, apg: 8.6, fgPct: 46.6 },
    { month: "Dec", ppg: 28.3, rpg: 9.5, apg: 8.1, fgPct: 52.3 },
    { month: "Feb", ppg: 21.0, rpg: 8.6, apg: 6.4, fgPct: 37.3 },
    { month: "Mar", ppg: 30.1, rpg: 8.4, apg: 8.6, fgPct: 43.1 },
    { month: "Apr", ppg: 31.8, rpg: 6.7, apg: 6.2, fgPct: 52.5 },
  ],
  // Jayson Tatum
  5: [
    { month: "Oct", ppg: 30.2, rpg: 7.0, apg: 5.2, fgPct: 48.6 },
    { month: "Nov", ppg: 28.2, rpg: 9.1, apg: 6.0, fgPct: 45.2 },
    { month: "Dec", ppg: 27.5, rpg: 11.3, apg: 5.0, fgPct: 47.3 },
    { month: "Jan", ppg: 23.6, rpg: 7.7, apg: 5.6, fgPct: 42.3 },
    { month: "Feb", ppg: 28.3, rpg: 8.4, apg: 7.0, fgPct: 46.9 },
    { month: "Mar", ppg: 27.9, rpg: 8.7, apg: 6.5, fgPct: 45.2 },
    { month: "Apr", ppg: 21.8, rpg: 6.5, apg: 7.0, fgPct: 40.5 },
  ],
  // Anthony Edwards
  6: [
    { month: "Oct", ppg: 30.0, rpg: 6.3, apg: 3.5, fgPct: 45.6 },
    { month: "Nov", ppg: 27.1, rpg: 5.1, apg: 3.8, fgPct: 45.2 },
    { month: "Dec", ppg: 20.5, rpg: 6.1, apg: 4.2, fgPct: 42.7 },
    { month: "Jan", ppg: 30.3, rpg: 5.8, apg: 5.8, fgPct: 45.7 },
    { month: "Feb", ppg: 30.7, rpg: 7.5, apg: 4.8, fgPct: 39.1 },
    { month: "Mar", ppg: 26.6, rpg: 4.5, apg: 4.5, fgPct: 45.9 },
    { month: "Apr", ppg: 31.4, rpg: 5.6, apg: 4.3, fgPct: 51.0 },
  ],
  // LeBron James
  7: [
    { month: "Oct", ppg: 21.2, rpg: 6.8, apg: 6.6, fgPct: 48.7 },
    { month: "Nov", ppg: 22.7, rpg: 8.7, apg: 10.0, fgPct: 50.2 },
    { month: "Dec", ppg: 25.6, rpg: 6.8, apg: 8.6, fgPct: 49.5 },
    { month: "Jan", ppg: 24.6, rpg: 7.0, apg: 9.1, fgPct: 54.2 },
    { month: "Feb", ppg: 29.3, rpg: 10.5, apg: 6.9, fgPct: 55.5 },
    { month: "Mar", ppg: 21.6, rpg: 8.3, apg: 7.4, fgPct: 45.0 },
    { month: "Apr", ppg: 24.7, rpg: 4.3, apg: 6.3, fgPct: 54.1 },
  ],
  // Stephen Curry
  8: [
    { month: "Oct", ppg: 18.3, rpg: 5.3, apg: 6.7, fgPct: 41.5 },
    { month: "Nov", ppg: 23.5, rpg: 5.5, apg: 6.3, fgPct: 47.7 },
    { month: "Dec", ppg: 21.5, rpg: 3.7, apg: 6.5, fgPct: 40.0 },
    { month: "Jan", ppg: 22.2, rpg: 4.4, apg: 5.8, fgPct: 44.6 },
    { month: "Feb", ppg: 30.7, rpg: 3.8, apg: 5.4, fgPct: 45.9 },
    { month: "Mar", ppg: 23.8, rpg: 3.8, apg: 6.1, fgPct: 43.9 },
    { month: "Apr", ppg: 29.1, rpg: 5.3, apg: 5.9, fgPct: 47.8 },
  ],
  // Kevin Durant
  9: [
    { month: "Oct", ppg: 26.8, rpg: 6.6, apg: 3.2, fgPct: 53.4 },
    { month: "Nov", ppg: 26.9, rpg: 7.1, apg: 3.1, fgPct: 53.1 },
    { month: "Dec", ppg: 28.8, rpg: 6.1, apg: 4.6, fgPct: 49.0 },
    { month: "Jan", ppg: 26.1, rpg: 5.8, apg: 4.7, fgPct: 54.9 },
    { month: "Feb", ppg: 25.5, rpg: 4.8, apg: 4.6, fgPct: 55.2 },
    { month: "Mar", ppg: 26.1, rpg: 6.3, apg: 4.2, fgPct: 51.1 },
  ],
  // Donovan Mitchell
  10: [
    { month: "Oct", ppg: 23.8, rpg: 2.6, apg: 5.0, fgPct: 50.0 },
    { month: "Nov", ppg: 24.1, rpg: 5.5, apg: 3.6, fgPct: 43.4 },
    { month: "Dec", ppg: 23.1, rpg: 4.3, apg: 5.5, fgPct: 46.4 },
    { month: "Jan", ppg: 24.6, rpg: 3.6, apg: 4.8, fgPct: 43.8 },
    { month: "Feb", ppg: 25.8, rpg: 4.2, apg: 5.3, fgPct: 48.7 },
    { month: "Mar", ppg: 22.5, rpg: 5.8, apg: 5.7, fgPct: 37.2 },
    { month: "Apr", ppg: 24.0, rpg: 5.0, apg: 6.0, fgPct: 48.1 },
  ],
  // Tyrese Haliburton
  11: [
    { month: "Oct", ppg: 14.6, rpg: 5.0, apg: 6.6, fgPct: 34.6 },
    { month: "Nov", ppg: 18.5, rpg: 2.9, apg: 9.3, fgPct: 43.2 },
    { month: "Dec", ppg: 17.8, rpg: 4.0, apg: 8.6, fgPct: 46.7 },
    { month: "Jan", ppg: 20.3, rpg: 3.5, apg: 8.6, fgPct: 52.3 },
    { month: "Feb", ppg: 18.8, rpg: 2.8, apg: 9.2, fgPct: 50.3 },
    { month: "Mar", ppg: 19.8, rpg: 3.8, apg: 11.2, fgPct: 50.6 },
    { month: "Apr", ppg: 18.6, rpg: 3.8, apg: 10.2, fgPct: 50.8 },
  ],
  // Devin Booker
  12: [
    { month: "Oct", ppg: 26.4, rpg: 3.2, apg: 5.0, fgPct: 48.2 },
    { month: "Nov", ppg: 24.1, rpg: 3.6, apg: 7.2, fgPct: 43.1 },
    { month: "Dec", ppg: 24.8, rpg: 4.0, apg: 6.1, fgPct: 39.6 },
    { month: "Jan", ppg: 27.3, rpg: 4.7, apg: 7.3, fgPct: 47.5 },
    { month: "Feb", ppg: 28.0, rpg: 3.7, apg: 7.3, fgPct: 48.5 },
    { month: "Mar", ppg: 22.3, rpg: 4.5, apg: 7.6, fgPct: 46.2 },
    { month: "Apr", ppg: 29.2, rpg: 4.0, apg: 7.2, fgPct: 49.6 },
  ],
  // Bam Adebayo
  13: [
    { month: "Oct", ppg: 11.0, rpg: 7.3, apg: 3.0, fgPct: 39.5 },
    { month: "Nov", ppg: 17.3, rpg: 10.0, apg: 5.3, fgPct: 43.4 },
    { month: "Dec", ppg: 16.6, rpg: 10.7, apg: 4.5, fgPct: 48.0 },
    { month: "Jan", ppg: 15.4, rpg: 9.9, apg: 4.2, fgPct: 48.6 },
    { month: "Feb", ppg: 21.2, rpg: 9.8, apg: 3.5, fgPct: 55.2 },
    { month: "Mar", ppg: 20.1, rpg: 8.9, apg: 4.2, fgPct: 49.6 },
    { month: "Apr", ppg: 23.8, rpg: 8.4, apg: 4.6, fgPct: 48.4 },
  ],
  // Trae Young
  14: [
    { month: "Oct", ppg: 28.2, rpg: 5.2, apg: 11.6, fgPct: 40.2 },
    { month: "Nov", ppg: 19.1, rpg: 3.1, apg: 12.2, fgPct: 38.7 },
    { month: "Dec", ppg: 23.3, rpg: 3.5, apg: 12.2, fgPct: 40.5 },
    { month: "Jan", ppg: 23.8, rpg: 2.5, apg: 9.7, fgPct: 40.8 },
    { month: "Feb", ppg: 28.3, rpg: 2.4, apg: 11.6, fgPct: 42.2 },
    { month: "Mar", ppg: 25.3, rpg: 3.3, apg: 12.0, fgPct: 42.7 },
    { month: "Apr", ppg: 25.9, rpg: 2.7, apg: 12.0, fgPct: 43.0 },
  ],
  // Ja Morant
  15: [
    { month: "Oct", ppg: 20.4, rpg: 5.0, apg: 9.4, fgPct: 45.2 },
    { month: "Nov", ppg: 22.4, rpg: 4.0, apg: 8.8, fgPct: 47.6 },
    { month: "Dec", ppg: 21.0, rpg: 4.3, apg: 6.7, fgPct: 44.3 },
    { month: "Jan", ppg: 18.1, rpg: 3.6, apg: 6.5, fgPct: 42.4 },
    { month: "Feb", ppg: 22.6, rpg: 3.8, apg: 7.1, fgPct: 40.2 },
    { month: "Mar", ppg: 29.5, rpg: 4.8, apg: 7.6, fgPct: 50.3 },
    { month: "Apr", ppg: 30.2, rpg: 3.2, apg: 5.8, fgPct: 49.6 },
  ],
};

export const COMPARISON_COLORS = ["#3B82F6", "#F59E0B", "#10B981", "#EF4444"];

export const POSITION_COLORS: Record<string, string> = {
  PG: "#3B82F6",
  SG: "#8B5CF6",
  SF: "#10B981",
  PF: "#F59E0B",
  C: "#EF4444",
};
