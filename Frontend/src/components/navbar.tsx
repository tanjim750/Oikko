import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="প্রধান নেভিগেশন">
        <BrandLogo />
        <div className="flex items-center gap-5 text-sm text-zinc-700">
          <Link href="/events">ইভেন্ট</Link>
          <Link href="/login">লগইন</Link>
        </div>
      </nav>
    </header>
  );
}
