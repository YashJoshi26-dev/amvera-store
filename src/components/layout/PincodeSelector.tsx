"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";

const STORAGE_KEY = "amvera_pincode";
const PINCODE_REGEX = /^[1-9][0-9]{5}$/;

export default function PincodeSelector() {
  const [pincode, setPincode] = useState<string>("");
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setPincode(saved);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const apply = () => {
    if (!PINCODE_REGEX.test(draft)) {
      setError("Enter a valid 6-digit pincode");
      return;
    }
    localStorage.setItem(STORAGE_KEY, draft);
    setPincode(draft);
    setError("");
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative hidden md:block">
      <button
        onClick={() => setOpen((o) => !o)}
        className="text-left leading-tight"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="block font-display text-sm font-semibold text-black-300">
          Deliver to
        </span>
        <span className="flex items-center gap-1 text-sm text-black-100">
          <MapPin size={14} className="text-gold-500" />
          {pincode || "Select pincode"}
          <ChevronDown size={14} />
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-3 w-64 rounded-xl border border-gold-500/40 bg-forest-900 p-4 shadow-xl">
          <label htmlFor="pincode" className="mb-2 block text-xs text-cream-100">
            Check delivery availability
          </label>
          <div className="flex gap-2">
            <input
              id="pincode"
              inputMode="numeric"
              maxLength={6}
              value={draft}
              onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && apply()}
              placeholder="e.g. 452001"
              className="w-full rounded-md border border-gold-500/50 bg-forest-950 px-3 py-2 text-sm text-cream-50 outline-none focus:border-gold-300"
            />
            <button
              onClick={apply}
              className="rounded-md bg-gold-gradient px-3 text-sm font-semibold text-forest-950"
            >
              Apply
            </button>
          </div>
          {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
        </div>
      )}
    </div>
  );
}