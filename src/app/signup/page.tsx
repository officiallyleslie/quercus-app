import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LockIcon, UserIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Sign up" };

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Plant the seed of your personalized guidance."
    >
      {/* Auth wiring will connect to Supabase; inputs are functional placeholders. */}
      <form className="flex flex-col gap-5">
        <Input
          label="Full name"
          name="fullName"
          type="text"
          placeholder="Ada Lovelace"
          autoComplete="name"
          icon={<UserIcon className="h-4 w-4" />}
        />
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
          placeholder="Create a password"
          autoComplete="new-password"
          hint="At least 8 characters."
          icon={<LockIcon className="h-4 w-4" />}
        />

        <label className="flex items-start gap-2 text-sm text-quercus-muted">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-quercus-brown-light/40 bg-quercus-charcoal accent-quercus-gold"
          />
          <span>
            I agree to the{" "}
            <Link href="/signup" className="text-quercus-gold hover:text-quercus-gold-light">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/signup" className="text-quercus-gold hover:text-quercus-gold-light">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <Button href="/dashboard" fullWidth size="lg">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-quercus-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-quercus-gold hover:text-quercus-gold-light">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
