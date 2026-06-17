import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cohort } from "@/lib/data";
import { Clock } from "./Clock";

const nav = [
  { label: "overview", href: "#overview" },
  { label: "activity", href: "#activity" },
  { label: "shipped", href: "#shipped" },
  { label: "feed", href: "#feed" },
  { label: "builders", href: "#builders" },
];

export function DashHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[#ffebd2]/92 backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6"
        aria-label="primary"
      >
        <Link href="#overview" className="flex items-center gap-3 text-red-500">
          <Image src="/brand/logo.png" width={28} height={28} alt="" priority />
          <span className="font-pixel text-2xl leading-none">
            in-hq
            <span className="text-[var(--color-muted-3)]"> // dashboard</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 text-sm text-[var(--color-muted-2)] lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-[#1f1f1f]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 text-xs text-[var(--color-muted-2)] sm:flex">
            <span className="pulse-dot" />
            <span className="hidden md:inline">live ·&nbsp;</span>
            <Clock />
          </span>
          <a
            href={cohort.xUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-red-500 bg-red-500 px-3 py-2 text-sm text-[#ffebd2] hover:bg-[#ffebd2] hover:text-red-500"
          >
            cohort on x
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
