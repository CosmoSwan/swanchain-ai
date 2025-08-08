import Hero from "@/components/hero";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <Hero />

      <Section title="The problem with fiat">
        <ul className="list-disc pl-5 space-y-2">
          <li>Every new dollar weakens every old dollar.</li>
          <li>Policy chooses inflation over discipline.</li>
          <li>Your savings buy less each year.</li>
        </ul>
      </Section>

      <Section title="Why Bitcoin fixes this">
        <ul className="list-disc pl-5 space-y-2">
          <li>21 million cap — forever.</li>
          <li>Decentralized, borderless, permissionless.</li>
          <li>Self-custody removes counterparty risk.</li>
        </ul>
      </Section>

      <Section title="When you’re ready">
        <p className="mb-4">
          We quietly help individuals and small businesses move to secure cold storage — education, setup, funding. In-person, white glove.
        </p>
        <Button asChild variant="outline">
          <a href="mailto:hello@swanchain.ai">Discreet inquiry</a>
        </Button>
      </Section>
    </main>
  );
}
