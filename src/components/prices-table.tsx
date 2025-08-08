import btc from "@/data/btc.usd.json";
import usd from "@/data/prices.usd.json";

const byYear = Object.fromEntries(btc.map(r => [r.date.slice(0,4), r.btc_usd]));
const years = Object.keys(byYear);

function toBTC(dollars: number, year: string) {
  return dollars / (byYear[year] ?? dollars);
}

export default function PricesTable() {
  return (
    <div className="overflow-x-auto border border-zinc-800 rounded-2xl">
      <table className="w-full text-sm">
        <thead className="bg-zinc-950 sticky top-0">
          <tr>
            <th className="text-left p-3">Asset</th>
            {years.map(y => <th key={y} className="text-right p-3">{y} (BTC)</th>)}
            <th className="text-right p-3">Change vs {years[0]}</th>
          </tr>
        </thead>
        <tbody>
          {usd.map(row => {
            const first = toBTC(row[years[0] as "2015"], years[0]);
            const last = toBTC(row[years[years.length-1] as "2025"], years[years.length-1]);
            const change = ((1 - last / first) * 100).toFixed(0);
            return (
              <tr key={row.name} className="border-t border-zinc-800">
                <td className="p-3">{row.name}</td>
                {years.map(y => (
                  <td key={y} className="p-3 text-right font-mono">
                    {toBTC(row[y as keyof typeof row] as number, y).toFixed(6)}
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


