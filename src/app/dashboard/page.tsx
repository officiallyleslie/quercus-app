import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";
import { DashboardCard } from "@/components/ui/DashboardCard";
import {
  BookIcon,
  HashIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
} from "@/components/icons";
import { formatLongDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const cards = [
  {
    title: "Daily Guidance",
    description: "Today's reflection, tailored to you.",
    href: "/daily-guidance",
    icon: SunIcon,
    highlight: "Ready",
  },
  {
    title: "Numerology",
    description: "Your core numbers and meaning.",
    href: "/numerology",
    icon: HashIcon,
    highlight: "Life Path 7",
  },
  {
    title: "Natal Chart",
    description: "Your celestial blueprint.",
    href: "/natal-chart",
    icon: StarIcon,
    highlight: "Sun in Taurus",
  },
  {
    title: "Journal",
    description: "Reflect and record your day.",
    href: "/journal",
    icon: BookIcon,
    highlight: "0 entries",
  },
  {
    title: "Personal Insights",
    description: "Patterns emerging over time.",
    href: "/dashboard",
    icon: SparklesIcon,
    highlight: "Coming soon",
  },
];

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" subtitle={formatLongDate()}>
      <PageContainer>
        <Card className="mb-8 animate-fade-in-up border-quercus-gold/20 bg-charcoal-radial">
          <p className="text-xs uppercase tracking-[0.2em] text-quercus-gold">
            {formatLongDate()}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-quercus-cream sm:text-4xl">
            Welcome back, <span className="text-gold-gradient">seeker</span>.
          </h2>
          <p className="mt-2 max-w-xl text-quercus-muted">
            Your guidance is rooted in you. Take a breath, then explore what
            today has to reveal.
          </p>
        </Card>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <DashboardCard key={card.title} {...card} />
          ))}

          <Card className="flex flex-col justify-center">
            <CardHeader
              title="A thought to carry"
              subtitle="Refreshed daily"
            />
            <p className="font-serif text-xl leading-relaxed text-quercus-sand">
              “The oak fought the wind and was broken, the willow bent when it
              must and survived.”
            </p>
          </Card>
        </div>
      </PageContainer>
    </AppShell>
  );
}
