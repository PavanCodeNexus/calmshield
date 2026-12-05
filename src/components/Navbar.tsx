"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, ShieldCheck } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  const navLink = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
          active
            ? "bg-[#3A463E] text-[#F1EEE3]"
            : "text-[#F1EEE3]/80 hover:bg-[#3A463E]/70 hover:text-[#F1EEE3]"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-30 border-b border-[#3A463E] bg-[#4B5A50]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1EEE3] text-[#4B5A50]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#F1EEE3]">
            CalmShield
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 sm:flex">
            {navLink("/", "Dashboard")}
            {navLink("/analyze", "Analyzer")}
            {navLink("/check", "Reality Check")}
          </div>
          <Link
            href="/panic"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F20B0B] px-3.5 py-2 text-sm font-bold text-white transition hover:bg-[#d10909]"
          >
            <PhoneCall className="h-4 w-4" />
            Panic Mode
          </Link>
        </div>
      </div>
    </nav>
  );
}
