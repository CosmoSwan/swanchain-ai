import btc from "@/data/btc.usd.json";

function formatUsd(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export default function PriceBar({
  current,
  target = 4_400_000,
  label = "Current Bitcoin price",
  milestone = 1_100_000,
}: {
  current?: number;
  target?: number;
  label?: string;
  milestone?: number;
}) {
  const last = btc[btc.length - 1]?.btc_usd ?? 0;
  const currentUsd = current ?? last;
  const pct = Math.max(0, Math.min(1, currentUsd / target));
  const milePct = Math.max(0, Math.min(1, milestone / target));

  return (
    <div className="border border-zinc-800 rounded-2xl p-4 pt-8">
      <div className="relative h-3 rounded-full bg-zinc-900">
        {/* Labels above: current, milestone, target */}
        <div className="absolute top-0 left-0 whitespace-nowrap text-sm text-zinc-200 pointer-events-none">current</div>
        <div
          className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-sm text-yellow-300 pointer-events-none"
          style={{ left: `${(milePct * 100).toFixed(2)}%` }}
        >
          BTC&gt;Gold
        </div>
        <div className="absolute top-0 right-0 whitespace-nowrap text-sm text-zinc-200 pointer-events-none">Bitcoin Standard ✅</div>
        <div
          className="h-full bg-orange-500 rounded-full"
          style={{ width: `${(pct * 100).toFixed(2)}%` }}
          aria-label={`${(pct * 100).toFixed(2)}% of target`}
        />
        {/* Milestone marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${(milePct * 100).toFixed(2)}%` }}
        >
          <div className="h-4 w-[2px] bg-yellow-400" />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <div className="font-mono">${formatUsd(currentUsd)}</div>
        <div className="font-mono text-zinc-300">${formatUsd(target)}</div>
      </div>
    </div>
  );
}


