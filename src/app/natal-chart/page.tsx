import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Natal Chart Profile" };

const bigThree = [
  { body: "Sun", sign: "Taurus", note: "Your essence — steady, grounded, enduring." },
  { body: "Moon", sign: "Pisces", note: "Your inner world — tender and deeply intuitive." },
  { body: "Rising", sign: "Libra", note: "How you meet the world — graceful and balanced." },
];

const placements = [
  { body: "Mercury", sign: "Gemini", house: 9 },
  { body: "Venus", sign: "Aries", house: 7 },
  { body: "Mars", sign: "Capricorn", house: 4 },
  { body: "Jupiter", sign: "Leo", house: 11 },
  { body: "Saturn", sign: "Aquarius", house: 5 },
];

export default function NatalChartPage() {
  return (
    <AppShell title="Natal Chart Profile">
      <PageContainer
        title="Natal Chart Profile"
        description="Your celestial blueprint at the moment you arrived. Precise placements will be generated from your birth details once connected."
      >
        <div className="mb-6 grid gap-5 sm:grid-cols-3">
          {bigThree.map((p) => (
            <Card key={p.body} interactive className="text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-quercus-gold">
                {p.body}
              </p>
              <p className="mt-3 font-serif text-3xl font-semibold text-quercus-cream">
                {p.sign}
              </p>
              <p className="mt-2 text-sm text-quercus-muted">{p.note}</p>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader
            title="Planetary Placements"
            subtitle="A sample of your chart's positions"
          />
          <ul className="divide-y divide-quercus-brown-light/20">
            {placements.map((p) => (
              <li
                key={p.body}
                className="flex items-center justify-between py-3 text-sm"
              >
                <span className="font-medium text-quercus-cream">{p.body}</span>
                <span className="text-quercus-sand">{p.sign}</span>
                <span className="text-quercus-muted">House {p.house}</span>
              </li>
            ))}
          </ul>
        </Card>
      </PageContainer>
    </AppShell>
  );
}
