import { describe, expect, it } from "vitest";
import { parsePlayerSeason } from "./espnApi";

const names = [
  "minutes", "fieldGoalsMade-fieldGoalsAttempted", "fieldGoalPct",
  "threePointFieldGoalsMade-threePointFieldGoalsAttempted", "threePointPct",
  "freeThrowsMade-freeThrowsAttempted", "freeThrowPct",
  "totalRebounds", "assists", "blocks", "steals", "fouls", "turnovers", "points",
];
const game = (id: string, gameDate: string, extra = {}) => ({
  id, gameDate, atVs: "@", gameResult: "W", score: "110-100",
  opponent: { abbreviation: "IND" }, team: { isAllStar: false }, ...extra,
});

const payload = {
  names,
  events: {
    a: game("a", "2025-03-30T00:30:00.000+00:00"),
    b: game("b", "2025-02-02T01:00:00.000+00:00", { atVs: "vs" }),
    star: game("star", "2025-02-17T01:20:00.000+00:00", { team: { isAllStar: true } }),
    cup: game("cup", "2024-12-18T01:30:00.000+00:00", { eventNote: "NBA Cup Championship" }),
    post: game("post", "2025-06-01T00:00:00.000+00:00"),
  },
  seasonTypes: [
    { displayName: "2024-25 Postseason", categories: [{ type: "event", displayName: "NBA Finals", events: [{ eventId: "post", stats: [] }] }] },
    { displayName: "2024-25 Play In Regular Season", categories: [] },
    {
      displayName: "2024-25 Regular Season",
      summary: { stats: [
        { type: "avg", stats: ["35.0", "10.0-20.0", "50.0", "2.0-5.0", "40.0", "8.0-10.0", "80.0", "5.0", "6.0", "1.0", "2.0", "2.0", "3.0", "30.0"] },
        { type: "total", stats: ["70", "20-40", "50.0", "4-10", "40.0", "16-20", "80.0", "10", "12", "2", "4", "4", "6", "60"] },
      ] },
      categories: [
        { type: "event", displayName: "march", events: [{ eventId: "a", stats: ["36", "12-20", "60.0", "2-5", "40.0", "7-8", "87.5", "4", "5", "1", "2", "2", "3", "33"] }] },
        { type: "event", displayName: "february", events: [
          { eventId: "star", stats: ["10", "6-6", "100", "0-0", "0", "0-0", "0", "1", "1", "0", "0", "0", "0", "12"] },
          { eventId: "b", stats: ["34", "8-20", "40.0", "2-5", "40.0", "9-12", "75.0", "6", "7", "1", "2", "2", "3", "27"] },
        ] },
        { type: "event", displayName: "december", events: [{ eventId: "cup", stats: ["36", "8-24", "33.3", "2-9", "22.2", "3-3", "100", "5", "2", "0", "2", "1", "3", "21"] }] },
      ],
    },
  ],
};

describe("parsePlayerSeason", () => {
  const season = parsePlayerSeason(payload)!;

  it("leaves out playoff, All-Star and NBA Cup final games", () => {
    expect(season.averages.gp).toBe(2);
    expect(season.recentGames.map(g => g.id)).toEqual(["a", "b"]);
  });

  it("builds monthly averages in season order and skips missed months", () => {
    expect(season.monthly).toEqual([
      { month: "Feb", ppg: 27, rpg: 6, apg: 7, fgPct: 40 },
      { month: "Mar", ppg: 33, rpg: 4, apg: 5, fgPct: 60 },
    ]);
  });

  it("shows US dates and keeps blocks and steals apart", () => {
    expect(season.recentGames[0]).toMatchObject({ date: "Mar 29", homeAway: "away", blk: 1, stl: 2, pts: 33 });
  });

  it("splits points by shot type so the parts add up to the total", () => {
    expect(season.scoring).toEqual({ two: 32, three: 12, ft: 16 });
    expect(season.averages.ts).toBe(61.5);
  });

  it("returns null when there is no usable season", () => {
    expect(parsePlayerSeason({})).toBeNull();
  });
});
