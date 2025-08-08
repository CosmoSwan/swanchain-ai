import Section from "@/components/section";
import PricesTable from "@/components/prices-table";
import PriceBar from "@/components/price-bar";

export default function Page() {
  return (
    <main className="pb-20">
      <Section title="Prices (Measured in sats)">
        <p>
          Inflation belongs to fiat. Measure in sats and watch real-world prices fall over time. Update once a year — the direction stays the same.
        </p>
        <div className="mt-6">
          <PriceBar label="Bitcoin $116,000 vs $8,000,000 target" />
        </div>
        <div className="mt-6"><PricesTable /></div>
      </Section>
    </main>
  );
}


