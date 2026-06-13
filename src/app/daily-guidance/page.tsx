import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { HashIcon, StarIcon, SunIcon } from "@/components/icons";
import { formatLongDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Daily Guidance" };

export default function DailyGuidancePage() {
  return (
    <AppShell title="Daily Guidance" subtitle={formatLongDate()}>
      <PageContainer
        title="Daily Guidance"
        description="A grounded reading of your day, drawn from reflection, your numbers and your chart."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <Card interactive>
            <CardHeader
              title="Daily Reflection"
              subtitle="A prompt to center your day"
              action={
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-quercus-gold/20 bg-quercus-charcoal-light text-quercus-gold">
                  <SunIcon className="h-5 w-5" />
                </span>
              }
            />
            <p className="font-serif text-lg leading-relaxed text-quercus-sand">
              Growth rarely announces itself. Notice one small thing today that
              took root quietly — and let it remind you that you are becoming.
            </p>
          </Card>

          <Card interactive>
            <CardHeader
              title="Numerology Insight"
              subtitle="Based on your Life Path"
              action={
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-quercus-gold/20 bg-quercus-charcoal-light text-quercus-gold">
                  <HashIcon className="h-5 w-5" />
                </span>
              }
            />
            <p className="leading-relaxed text-quercus-sand">
              Your day carries the energy of the number{" "}
              <span className="font-semibold text-quercus-gold">3</span> —
              expression and connection. Speak your truth gently; the right ears
              are listening.
            </p>
          </Card>

          <Card interactive>
            <CardHeader
              title="Natal Chart Insight"
              subtitle="Transits touching your chart"
              action={
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-quercus-gold/20 bg-quercus-charcoal-light text-quercus-gold">
                  <StarIcon className="h-5 w-5" />
                </span>
              }
            />
            <p className="leading-relaxed text-quercus-sand">
              The Moon moves through your house of home and roots. Tend to your
              foundations today — rest, ritual, and the people who feel like
              shelter.
            </p>
          </Card>

          <Card>
            <CardHeader title="Notes" subtitle="Capture how today's guidance lands" />
            <Textarea
              name="dailyNotes"
              placeholder="What resonated? What will you carry forward?"
            />
            <div className="mt-4 flex justify-end">
              <Button size="sm">Save note</Button>
            </div>
          </Card>
        </div>
      </PageContainer>
    </AppShell>
  );
}
