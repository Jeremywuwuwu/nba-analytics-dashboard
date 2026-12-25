/** ScoringMix — share of a player's points from twos, threes and free throws (ESPN season totals) */
interface Props {
  scoring?: { two: number; three: number; ft: number };
  isLoading: boolean;
}

export default function ScoringMix({ scoring, isLoading }: Props) {
  if (!scoring) {
    return (
      <p className="text-white/40 text-sm py-8 text-center">
        {isLoading ? "Loading from ESPN…" : "ESPN data is unavailable right now."}
      </p>
    );
  }

  const total = scoring.two + scoring.three + scoring.ft;
  const parts = [
    { label: "2-Pointers", points: scoring.two, color: "#F59E0B" },
    { label: "3-Pointers", points: scoring.three, color: "#3B82F6" },
    { label: "Free Throws", points: scoring.ft, color: "#10B981" },
  ].map(p => ({ ...p, pct: total ? (100 * p.points) / total : 0 }));

  return (
    <div className="space-y-5">
      <div className="flex h-3 rounded-full overflow-hidden bg-white/[0.06]">
        {parts.map(p => (
          <div key={p.label} style={{ width: `${p.pct}%`, background: p.color }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        {parts.map(p => (
          <div key={p.label}>
            <div className="font-bold text-2xl" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: p.color }}>
              {p.pct.toFixed(0)}%
            </div>
            <div className="text-white/50">{p.label}</div>
            <div className="text-white/30 mt-0.5">{p.points.toLocaleString()} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
