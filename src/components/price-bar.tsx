import btc from "@/data/btc.usd.json";

function formatUsd(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export default function PriceBar({
  current,
  target = 8_000_000,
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
    <div className="border border-zinc-800 rounded-2xl p-4">
      <div className="relative h-3 rounded-full bg-zinc-900">
        {/* Labels above: current, milestone, target */}
        <div className="absolute -top-6 left-0 px-1 py-0.5 rounded bg-black/70 text-[10px] text-zinc-200">current</div>
        <div
          className="absolute -top-6 px-1 py-0.5 rounded bg-black/70 text-[10px] text-yellow-300"
          style={{ left: `calc(${(milePct * 100).toFixed(2)}% - 24px)` }}
        >
          BTC&gt;Gold
        </div>
        <div className="absolute -top-6 right-0 px-1 py-0.5 rounded bg-black/70 text-[10px] text-zinc-200">Bitcoin Standard ✅</div>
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


