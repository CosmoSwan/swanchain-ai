import Image from "next/image";

export function ResourceCard({ title, by, url, img }: { title: string; by: string; url: string; img?: string }) {
  return (
    <a href={url} target="_blank" className="block border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-600 transition">
      {img && (
        <div className="relative w-full aspect-[3/4] bg-zinc-950">
          <Image src={img} alt={title} fill className="object-cover" />
        </div>
      )}
      <div className="p-4">
        <div className="text-lg">{title}</div>
        <div className="text-sm text-zinc-400">by {by}</div>
      </div>
    </a>
  );
}


