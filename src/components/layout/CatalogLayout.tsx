import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

export default function CatalogLayout({
  activeSlug,
  children,
}: {
  activeSlug?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-[1600px]">
      <Sidebar activeSlug={activeSlug} />
      <div className="min-w-0 flex-1 px-4 py-6 lg:px-8">{children}</div>
    </div>
  );
}