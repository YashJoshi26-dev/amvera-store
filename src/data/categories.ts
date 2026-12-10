
import {
  BadgePercent,
  Coffee,
  Wheat,
  Droplet,
  Nut,
  Utensils,
  CookingPot,
  Salad,
  Flame,
  type LucideIcon,
} from "lucide-react";

// ==========================================
// NAVIGATION CATEGORIES
// ==========================================

export type NavCategory = {
  slug: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_CATEGORIES: NavCategory[] = [
  { slug: "super-deals", label: "Super Deals", icon: BadgePercent },
  { slug: "dry-fruits-seeds", label: "Dry Fruits & Seeds", icon: Nut },
  { slug: "masala-spices", label: "Masala & Spices", icon: Flame },
  { slug: "premium-dairy", label: "Premium Dairy", icon: Droplet },
  { slug: "tea-coffee", label: "Tea, Coffee & Beverages", icon: Coffee },
  { slug: "Ghee", label: "Ghee", icon: Droplet },
  { slug: "breakfast", label: "Breakfast Essentials", icon: Utensils },
  { slug: "instant-foods", label: "Instant Foods", icon: CookingPot },
];

// ==========================================
// SIDEBAR CATEGORIES WITH IMAGES
// ==========================================

export type SidebarItem = {
  slug: string;
  label: string;
  image: string;
};

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    slug: "all",
    label: "All Products",
    image: "/images/categories/amvera-all-products.webp",
  },
  {
    slug: "dry-fruits-nuts",
    label: "Dry Fruits & Nuts",
    image: "/images/categories/amvera-dry-fruits.webp",
  },
  {
    slug: "premium-dairy",
    label: "Premium Dairy",
    image: "/images/categories/amvera-premium-desi-cow-ghee.webp",
  },
  {
    slug: "figs-dates",
    label: "Figs & Dates",
    image: "/images/categories/amvera-figs-dates.webp",
  },
  {
    slug: "healthy-snacks",
    label: "Healthy Snacks",
    image: "/images/categories/healthy-snacks.webp",
  },
  {
    slug: "seeds",
    label: "Seeds",
    image: "/images/categories/seeds.webp",
  },
  {
    slug: "spices",
    label: "Spices",
    image: "/images/categories/amvera-spice.webp",
  },
];

// ==========================================
// CATEGORY FILTER METADATA
// ==========================================

export type CategoryMeta = {
  title: string;
  match: string[] | "all";
};

const CATEGORY_META: Record<string, CategoryMeta> = {
  all: {
    title: "All Products",
    match: "all",
  },

  "super-deals": {
    title: "Super Deals",
    match: "all",
  },

  "dry-fruits-seeds": {
    title: "Dry Fruits & Seeds",
    match: ["dry-fruits-nuts", "figs-dates", "seeds"],
  },

  "masala-spices": {
    title: "Masala & Spices",
    match: ["spices"],
  },

  "premium-dairy": {
    title: "Premium Dairy",
    match: ["a2-desi-cow-ghee", "desi-buffalo-ghee"],
  },

  "a2-desi-cow-ghee": {
    title: "A2 Desi Cow Ghee",
    match: ["a2-desi-cow-ghee"],
  },

  "desi-buffalo-ghee": {
    title: "Desi Buffalo Ghee",
    match: ["desi-buffalo-ghee"],
  },

  "tea-coffee": {
    title: "Tea, Coffee & Beverages",
    match: ["tea-coffee"],
  },

  "atta-rice-dal": {
    title: "Atta, Rice & Dal",
    match: ["atta-rice-dal"],
  },

  "oils-ghee": {
    title: "Oils & Ghee",
    match: ["oils-ghee"],
  },

  breakfast: {
    title: "Breakfast Essentials",
    match: ["breakfast"],
  },

  "instant-foods": {
    title: "Instant Foods",
    match: ["instant-foods"],
  },

  "sauces-spreads": {
    title: "Sauces & Spreads",
    match: ["sauces-spreads"],
  },

  "dry-fruits-nuts": {
    title: "Dry Fruits & Nuts",
    match: ["dry-fruits-nuts"],
  },

  "figs-dates": {
    title: "Figs & Dates",
    match: ["figs-dates"],
  },

  "healthy-snacks": {
    title: "Healthy Snacks",
    match: ["healthy-snacks"],
  },

  seeds: {
    title: "Seeds",
    match: ["seeds"],
  },

  spices: {
    title: "Spices",
    match: ["spices"],
  },
};

// ==========================================
// GET CATEGORY META
// ==========================================

export function getCategoryMeta(
  slug: string
): CategoryMeta | undefined {
  return Object.hasOwn(CATEGORY_META, slug)
    ? CATEGORY_META[slug]
    : undefined;
}
