export function ResourceCard({ title, by, url }: { title: string; by: string; url: string }) {
  return (
    <a href={url} target="_blank" className="block border border-zinc-800 rounded-2xl p-4 hover:border-zinc-600 transition">
      <div className="text-lg">{title}</div>
      <div className="text-sm text-zinc-400">by {by}</div>
    </a>
  );
}


