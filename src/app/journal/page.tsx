import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { MoodSelector } from "@/components/journal/MoodSelector";
import { formatLongDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <AppShell title="Journal" subtitle={formatLongDate()}>
      <PageContainer
        title="Journal"
        description="A quiet place to reflect. Your entries will be saved to your private journal once connected."
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-quercus-gold">
                  Today
                </p>
                <p className="mt-1 font-serif text-xl text-quercus-cream">
                  {formatLongDate()}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <Input
                name="title"
                label="Title"
                placeholder="Give this entry a name…"
              />

              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-quercus-muted">
                  How are you feeling?
                </span>
                <MoodSelector />
              </div>

              <Textarea
                name="entry"
                label="Entry"
                placeholder="Let your thoughts take root here…"
                className="min-h-[240px]"
              />

              <div className="flex justify-end gap-3">
                <Button variant="secondary" size="sm">
                  Save draft
                </Button>
                <Button size="sm">Save entry</Button>
              </div>
            </div>
          </Card>

          <Card className="h-fit">
            <CardHeader title="Recent entries" subtitle="Your latest reflections" />
            <div className="rounded-xl border border-dashed border-quercus-brown-light/40 px-4 py-10 text-center">
              <p className="text-sm text-quercus-muted">
                No entries yet. Your reflections will appear here once you start
                writing.
              </p>
            </div>
          </Card>
        </div>
      </PageContainer>
    </AppShell>
  );
}
