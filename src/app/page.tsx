import Hero from "@/components/hero";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Problem with fiat */}
      <Section title="The problem with fiat">
        <ul className="list-disc pl-5 space-y-2">
          <li>Every new dollar makes every old dollar worth less.</li>
          <li>Inflation is not an accident — it’s policy.</li>
          <li>Your savings lose purchasing power every year you wait.</li>
        </ul>
      </Section>

      {/* Why Bitcoin fixes this */}
      <Section title="Why Bitcoin fixes this">
        <ul className="list-disc pl-5 space-y-2">
          <li>Hard cap of 21 million — fixed forever.</li>
          <li>Decentralized, borderless, and immune to political control.</li>
          <li>Self-custody removes all counterparty risk.</li>
        </ul>
      </Section>

      {/* When you're ready */}
      <Section title="When you’re ready">
        <p className="mb-4">
          We discreetly guide individuals and small businesses onto the Bitcoin Standard —
          education, secure wallet setup, and funding cold storage in person. Quiet.
          Private. White glove.
        </p>
        <Button>
          <a href="mailto:hello@swanchain.ai">Discreet inquiry</a>
        </Button>
      </Section>
    </main>
  );
}