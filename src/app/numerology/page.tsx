import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Numerology Profile" };

const coreNumbers = [
  {
    label: "Life Path",
    value: "7",
    meaning: "The Seeker — introspection, wisdom and a search for truth.",
  },
  {
    label: "Expression",
    value: "3",
    meaning: "Creativity and communication; your gifts want to be shared.",
  },
  {
    label: "Soul Urge",
    value: "9",
    meaning: "A heart oriented toward compassion and the greater good.",
  },
  {
    label: "Personality",
    value: "5",
    meaning: "Adaptable and curious; others sense your appetite for life.",
  },
  {
    label: "Birthday",
    value: "2",
    meaning: "Sensitivity and partnership; you read the room with ease.",
  },
];

export default function NumerologyPage() {
  return (
    <AppShell title="Numerology Profile">
      <PageContainer
        title="Numerology Profile"
        description="Your core numbers, derived from your name and birth date. Calculations will be powered by your profile once connected."
      >
        <Card className="mb-6 border-quercus-gold/20 bg-charcoal-radial">
          <p className="text-xs uppercase tracking-[0.2em] text-quercus-gold">
            Your Life Path
          </p>
          <div className="mt-3 flex items-end gap-4">
            <span className="font-serif text-7xl font-semibold text-gold-gradient">
              7
            </span>
            <p className="mb-2 max-w-md text-quercus-sand">
              The Seeker walks inward to understand the world. Trust your
              intuition — it has carried you further than logic alone.
            </p>
          </div>
        </Card>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreNumbers.map((n) => (
            <Card key={n.label} interactive>
              <CardHeader title={n.label} />
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-quercus-gold/30 bg-quercus-charcoal-light font-serif text-3xl font-semibold text-quercus-gold">
                  {n.value}
                </span>
                <p className="text-sm leading-relaxed text-quercus-muted">
                  {n.meaning}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </PageContainer>
    </AppShell>
  );
}
