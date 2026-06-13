import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <AppShell title="Settings">
      <PageContainer
        title="Settings"
        description="Manage your profile, preferences and account. These controls are placeholders ready to connect to your account."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Profile */}
          <Card>
            <CardHeader
              title="Profile"
              subtitle="Used for numerology and natal chart accuracy"
            />
            <div className="flex flex-col gap-4">
              <Input name="fullName" label="Full name" placeholder="Ada Lovelace" />
              <Input
                name="birthDate"
                label="Birth date"
                type="date"
              />
              <Input
                name="birthTime"
                label="Birth time"
                type="time"
                hint="Improves natal chart precision."
              />
              <Input
                name="birthPlace"
                label="Birth place"
                placeholder="City, Country"
              />
              <div className="flex justify-end">
                <Button size="sm">Save profile</Button>
              </div>
            </div>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader
              title="Preferences"
              subtitle="Tune how Quercus feels and works"
            />
            <div className="divide-y divide-quercus-brown-light/20">
              <Toggle
                label="Dark theme"
                description="Quercus is designed for low-light reflection."
                defaultOn
              />
              <Toggle
                label="Daily guidance reminders"
                description="A gentle nudge each morning."
                defaultOn
              />
              <Toggle
                label="Show numerology on dashboard"
                description="Surface your core numbers at a glance."
              />
            </div>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader
              title="Notifications"
              subtitle="Choose what reaches you"
            />
            <div className="divide-y divide-quercus-brown-light/20">
              <Toggle label="Email — weekly summary" defaultOn />
              <Toggle label="Email — product updates" />
              <Toggle label="Push — journal reminders" />
            </div>
          </Card>

          {/* Account */}
          <Card>
            <CardHeader title="Account" subtitle="Manage access and security" />
            <div className="flex flex-col gap-4">
              <Input
                name="email"
                label="Email"
                type="email"
                placeholder="you@example.com"
              />
              <Input
                name="password"
                label="New password"
                type="password"
                placeholder="••••••••"
              />
              <div className="flex flex-wrap justify-between gap-3 pt-2">
                <Button variant="secondary" size="sm">
                  Update account
                </Button>
                <Button href="/login" variant="ghost" size="sm">
                  Sign out
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </PageContainer>
    </AppShell>
  );
}
