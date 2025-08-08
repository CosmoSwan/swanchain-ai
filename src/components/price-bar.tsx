import btc from "@/data/btc.usd.json";

function formatUsd(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export default function PriceBar({
  current,
  target = 8_000_000,
  label = "Current Bitcoin price",
}: {
  current?: number;
  target?: number;
  label?: string;
}) {
  const last = btc[btc.length - 1]?.btc_usd ?? 0;
  const currentUsd = current ?? last;
  const pct = Math.max(0, Math.min(1, currentUsd / target));

  return (
    <div className="border border-zinc-800 rounded-2xl p-4">
      <div className="flex items-end justify-between mb-2 text-xs text-zinc-400">
        <span>{label}</span>
        <span>Target</span>
      </div>
      <div className="h-3 rounded-full bg-zinc-900 overflow-hidden">
        <div
          className="h-full bg-orange-500"
          style={{ width: `${(pct * 100).toFixed(2)}%` }}
          aria-label={`${(pct * 100).toFixed(2)}% of target`}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <div className="font-mono">${formatUsd(currentUsd)}</div>
        <div className="font-mono text-zinc-300">${formatUsd(target)}</div>
      </div>
    </div>
  );
}


