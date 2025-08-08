import btc from "@/data/btc.usd.json";
import usd from "@/data/prices.usd.json";

// Keep numeric access by year for the USD dataset, but show a friendly label
const byYear = Object.fromEntries(btc.map((r) => [r.date.slice(0, 4), r.btc_usd]));
const years = Object.keys(byYear);
const labels = years.slice();
const BASELINE_YEAR = "2020";
const baselineYear = years.includes(BASELINE_YEAR) ? BASELINE_YEAR : years[0];
// Format the last entry with Month Year (stable, no timezone issues)
if (btc.length > 0) {
  const last = btc[btc.length - 1].date; // yyyy-mm-dd
  const [y, m] = last.split("-");
  const monthIdx = Math.max(1, Math.min(12, parseInt(m, 10)));
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const lastLabel = `${monthNames[monthIdx - 1]} ${y}`;
  labels[labels.length - 1] = lastLabel;
}

function toSats(dollars: number, year: string) {
  const btcUsd = byYear[year] ?? 0;
  if (!btcUsd) return 0;
  return (dollars / btcUsd) * 100_000_000; // sats
}

function formatSats(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export default function PricesTable() {
  return (
    <div className="overflow-x-auto border border-zinc-800 rounded-2xl">
      <table className="w-full text-sm">
        <thead className="bg-zinc-950 sticky top-0">
          <tr>
            <th className="text-left p-3">Asset</th>
            {years.map((year, idx) => (
              <th key={year} className="text-right p-3">
                {labels[idx]} (sats)
              </th>
            ))}
            <th className="text-right p-3">Change vs {baselineYear}</th>
          </tr>
        </thead>
        <tbody>
          {usd.map((row: any) => {
            const first = toSats(row[baselineYear], baselineYear);
            const last = toSats(row[years[years.length - 1]], years[years.length - 1]);
            const change = ((1 - last / first) * 100).toFixed(0);
            return (
              <tr key={row.name} className="border-t border-zinc-800">
                <td className="p-3">{row.name}</td>
                {years.map((year, idx) => (
                  <td key={labels[idx]} className="p-3 text-right font-mono">
                    {formatSats(toSats(row[year], year))}
                  </td>
                ))}
                <td className="p-3 text-right text-emerald-400">↓ {change}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


