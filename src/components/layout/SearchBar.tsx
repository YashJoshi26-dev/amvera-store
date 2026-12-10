"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form onSubmit={onSubmit} role="search" className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-500"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for Almonds, Cashews, Saffron..."
        aria-label="Search products"
        className="w-full rounded-xl border-2 border-gold-500 bg-cream-50 py-2.5 pl-11 pr-4 text-sm text-forest-950 outline-none placeholder:text-forest-700/60 focus:border-gold-300"
      />
    </form>
  );
}