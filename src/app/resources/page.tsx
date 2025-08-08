import Section from "@/components/section";
import { books, videos, notes } from "@/data/resources";
import { ResourceCard } from "@/components/resource-card";
import YouTubeEmbed from "@/components/youtube-embed";

export default function Page() {
  return (
    <main className="pb-20">
      <Section title="Resource Center">
        <p>Timeless material. No hype. Start here and move at your pace.</p>
      </Section>

      <Section title="Books">
        <div className="grid md:grid-cols-2 gap-4">
          {books.map((b) => <ResourceCard key={b.title} {...b} />)}
        </div>
      </Section>

      <Section title="Videos">
        <div className="grid md:grid-cols-2 gap-4">
          {videos.map((v) => (
            <YouTubeEmbed key={v.title} url={v.url} title={v.title} />
          ))}
        </div>
      </Section>

      <Section title="Our Notes & Short Videos">
        <div className="grid md:grid-cols-2 gap-4">
          {notes.map((n) => <ResourceCard key={n.title} {...n} />)}
        </div>
      </Section>
    </main>
  );
}


