import Hero from "@/components/hero";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <Hero />

      <Section title="The problem with fiat" alt>
        <ul className="list-disc pl-5 space-y-3">
          <li>Every new dollar makes every old dollar worth less.</li>
          <li>Inflation is not an accident — it’s policy.</li>
          <li>Your savings lose purchasing power every year you wait.</li>
        </ul>
      </Section>

      <Section title="Why Bitcoin fixes this">
        <ul className="list-disc pl-5 space-y-3">
          <li>Hard cap of 21 million — fixed forever.</li>
          <li>Decentralized, borderless, and immune to political control.</li>
          <li>Self-custody removes all counterparty risk.</li>
        </ul>
      </Section>

      <Section title="When you’re ready" alt>
        <p className="mb-5">
          We discreetly guide individuals and small businesses onto the Bitcoin
          Standard — education, secure wallet setup, and funding cold storage in
          person. Quiet. Private. White glove.
        </p>
        <Button>
          <a href="mailto:hello@swanchain.ai">Discreet inquiry</a>
        </Button>
      </Section>
    </main>
  );
}