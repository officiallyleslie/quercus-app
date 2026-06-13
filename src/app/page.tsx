import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  BookIcon,
  HashIcon,
  StarIcon,
  SunIcon,
} from "@/components/icons";
import { APP_TAGLINE } from "@/lib/constants";

const features = [
  {
    icon: SunIcon,
    title: "Daily Guidance",
    body: "A grounding reflection each morning, shaped by your numbers and chart.",
  },
  {
    icon: HashIcon,
    title: "Numerology",
    body: "Discover your life path and core numbers, and what they reveal.",
  },
  {
    icon: StarIcon,
    title: "Natal Chart",
    body: "Your celestial blueprint — sun, moon, rising and every placement.",
  },
  {
    icon: BookIcon,
    title: "Journaling",
    body: "Capture moods and moments, and watch patterns take root over time.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Logo />
        <nav className="flex items-center gap-2 sm:gap-3">
          <Button href="/login" variant="ghost" size="sm">
            Log in
          </Button>
          <Button href="/signup" size="sm">
            Get started
          </Button>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-quercus-gold/30 bg-quercus-charcoal-light/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-quercus-gold">
                Personalized Guidance
              </span>
              <h1 className="mt-6 font-serif text-5xl font-semibold leading-tight text-quercus-cream sm:text-6xl lg:text-7xl">
                Wisdom, <span className="text-gold-gradient">rooted</span> in you.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-quercus-sand">
                Quercus weaves journaling, numerology, natal chart insights and
                daily reflection into a single, calming space for growth.{" "}
                <span className="text-quercus-muted">{APP_TAGLINE}.</span>
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/signup" size="lg">
                  Begin your journey
                  <ArrowRightIcon className="h-5 w-5" />
                </Button>
                <Button href="/dashboard" variant="secondary" size="lg">
                  Explore the dashboard
                </Button>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-quercus-gold/10 blur-[120px]" />
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="surface surface-hover p-6 shadow-elevated"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-quercus-gold/20 bg-quercus-charcoal-light text-quercus-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-quercus-cream">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-quercus-muted">{feature.body}</p>
                </div>
              );
            })}
          </div>

          <div className="surface mt-10 flex flex-col items-center gap-6 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-quercus-cream">
                Ready to put down roots?
              </h2>
              <p className="mt-2 text-quercus-muted">
                Create your free account and meet your first daily guidance.
              </p>
            </div>
            <Button href="/signup" size="lg">
              Create account
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-quercus-brown-light/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-quercus-muted sm:flex-row sm:px-6 lg:px-8">
          <Logo />
          <p>© {new Date().getFullYear()} Quercus. {APP_TAGLINE}.</p>
          <div className="flex gap-4">
            <Link href="/login" className="hover:text-quercus-cream">
              Log in
            </Link>
            <Link href="/signup" className="hover:text-quercus-cream">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
