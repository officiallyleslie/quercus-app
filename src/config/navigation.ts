import type { ComponentType, SVGProps } from "react";
import {
  HomeIcon,
  SunIcon,
  HashIcon,
  StarIcon,
  BookIcon,
  SparklesIcon,
  SettingsIcon,
} from "@/components/icons";

export interface NavItem {
  label: string;
  href: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

/**
 * Primary application navigation used by the Sidebar and mobile menu.
 * Kept in one place so new feature pages can be registered in a single edit.
 */
export const primaryNav: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    description: "Your guidance at a glance",
    icon: HomeIcon,
  },
  {
    label: "Daily Guidance",
    href: "/daily-guidance",
    description: "Today's reflection & insights",
    icon: SunIcon,
  },
  {
    label: "Numerology",
    href: "/numerology",
    description: "Your core numbers",
    icon: HashIcon,
  },
  {
    label: "Natal Chart",
    href: "/natal-chart",
    description: "Your celestial blueprint",
    icon: StarIcon,
  },
  {
    label: "Journal",
    href: "/journal",
    description: "Reflect and record",
    icon: BookIcon,
  },
  {
    label: "Insights",
    href: "/dashboard",
    description: "Patterns over time",
    icon: SparklesIcon,
  },
];

export const secondaryNav: NavItem[] = [
  {
    label: "Settings",
    href: "/settings",
    description: "Manage your account",
    icon: SettingsIcon,
  },
];
