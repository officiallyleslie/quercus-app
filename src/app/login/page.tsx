import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LockIcon, UserIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Continue your journey of guidance.">
      {/* Auth wiring will connect to Supabase; inputs are functional placeholders. */}
      <form className="flex flex-col gap-5">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          icon={<UserIcon className="h-4 w-4" />}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          icon={<LockIcon className="h-4 w-4" />}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-quercus-muted">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-quercus-brown-light/40 bg-quercus-charcoal accent-quercus-gold"
            />
            Remember me
          </label>
          <Link href="/login" className="text-quercus-gold hover:text-quercus-gold-light">
            Forgot password?
          </Link>
        </div>

        <Button href="/dashboard" fullWidth size="lg">
          Log in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-quercus-muted">
        New to Quercus?{" "}
        <Link href="/signup" className="text-quercus-gold hover:text-quercus-gold-light">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
