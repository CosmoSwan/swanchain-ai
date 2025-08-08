import Hero from "@/components/hero";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";
import PriceBar from "@/components/price-bar";
import PricesTable from "@/components/prices-table";

export default function Home() {
  return (
    <main id="top">
      {/* Price bar section on dark background with equal spacing above/below */}
      <section className="bg-black">
        <div className="max-w-4xl mx-auto px-6 pt-[50px] pb-[50px]">
          <PriceBar />
        </div>
      </section>

      <Hero />

      {/* Solution */}
      <Section id="solution" title="A quiet, practical solution" alt>
        <p className="mb-5">
          We help you adopt the Bitcoin Standard safely: plan, secure wallet setup,
          and funding into cold storage. End-to-end and in person, with total discretion.
        </p>
        <Button>
          <a href="#contact">Get started</a>
        </Button>
      </Section>

      {/* Prices */}
      <Section id="prices" title="Prices (Measured in sats)">
        <p>
          Inflation belongs to fiat. Measure in sats and watch real-world prices fall over time.
        </p>
        <div className="mt-6"><PricesTable /></div>
      </Section>

      {/* Problem */}
      <Section id="problem" title="The problem with fiat" alt>
        <ul className="list-disc pl-5 space-y-3">
          <li>Every new dollar makes every old dollar worth less.</li>
          <li>Inflation is not an accident — it’s policy.</li>
          <li>Your savings lose purchasing power every year you wait.</li>
        </ul>
      </Section>

      {/* Why Bitcoin */}
      <Section id="why" title="Why Bitcoin fixes this">
        <ul className="list-disc pl-5 space-y-3">
          <li>Hard cap of 21 million — fixed forever.</li>
          <li>Decentralized, borderless, and immune to political control.</li>
          <li>Self-custody removes all counterparty risk.</li>
        </ul>
      </Section>

      {/* Resources */}
      <Section id="resources" title="Resources" alt>
        <p className="mb-4">Timeless material. No hype. Start here and move at your pace.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><a href="https://www.amazon.com/dp/1119858355" target="_blank">The Bitcoin Standard – Saifedean Ammous</a></li>
          <li><a href="https://www.amazon.com/dp/1736110527" target="_blank">Layered Money – Nik Bhatia</a></li>
          <li><a href="https://21lessons.com" target="_blank">21 Lessons – Gigi</a></li>
        </ul>
      </Section>

      {/* Contact */}
      <Section id="contact" title="When you’re ready" alt>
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