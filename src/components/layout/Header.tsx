
import Image from "next/image";
import Link from "next/link";
import PincodeSelector from "./PincodeSelector";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import ProfileMenu from "./ProfileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D8C9A8] bg-[#F7F2E8] shadow-sm">
      <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 lg:gap-7 lg:px-8 lg:py-4">

        {/* Brand Logo */}
        <Link
          href="/"
          aria-label="Amvera home"
          className="shrink-0"
        >
          <Image
            src="/logo.png"
            alt="Amvera Premium Dry Fruits and Spices"
            width={180}
            height={68}
            priority
            className="h-14 w-auto object-contain lg:h-[62px]"
          />
        </Link>

        {/* Delivery Location */}
        <div className="hidden sm:block">
          <PincodeSelector />
        </div>

        {/* Search */}
        <div className="hidden flex-1 sm:block">
          <SearchBar />
        </div>

        {/* Account & Cart */}
        <nav className="ml-auto flex shrink-0 items-center gap-2 lg:gap-4">
          <ProfileMenu />

          <Link
            href="/track-order"
            className="hidden rounded-lg border border-[#C9A227] bg-[#0A1F16] px-4 py-2.5 font-display text-xs font-semibold tracking-wide text-[#F7F2E8] transition duration-200 hover:bg-[#1F4A35] md:block"
          >
            TRACK MY ORDER
          </Link>

          <CartButton />
        </nav>
      </div>

      {/* Mobile Delivery Location */}
      <div className="flex items-center justify-between border-t border-[#E5D8BC] px-4 py-2 sm:hidden">
        <PincodeSelector />
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 sm:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
