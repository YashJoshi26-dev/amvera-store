
import Image from "next/image";
import Link from "next/link";
import PincodeSelector from "./PincodeSelector";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import ProfileMenu from "./ProfileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D8C9A8] bg-[#F7F2E8] shadow-sm">
      <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3 lg:gap-7 lg:px-8 lg:py-4">
        <Link href="/" aria-label="Amvera home" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Amvera Premium Dry Fruits and Spices"
            width={180}
            height={68}
            priority
            className="h-10 w-auto object-contain sm:h-14 lg:h-[62px]"
          />
        </Link>

        <div className="hidden sm:block">
          <PincodeSelector />
        </div>

        <div className="hidden min-w-0 flex-1 sm:block">
          <SearchBar />
        </div>

        <nav className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          <ProfileMenu />

          <Link
            href="/track-order"
            className="hidden rounded-lg border border-[#C9A227] bg-[#0A1F16] px-4 py-2.5 font-display text-xs font-semibold tracking-wide text-[#F7F2E8] transition hover:bg-[#1F4A35] md:block"
          >
            TRACK MY ORDER
          </Link>

          <CartButton />
        </nav>
      </div>

      <div className="flex items-center justify-between border-t border-[#E5D8BC] px-3 py-2 sm:hidden">
        <PincodeSelector />
      </div>

      <div className="px-3 pb-3 sm:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
