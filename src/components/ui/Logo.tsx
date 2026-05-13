"use client";

import Link from "next/link";

export default function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      className="flex h-(--hdr-btn-h) max-h-(--hdr-btn-h) min-h-(--hdr-btn-h) shrink-0 touch-manipulation items-center gap-[calc(0.28rem+0.22rem*var(--hdr-compact-t))] rounded-full border border-gray-900/14 bg-white/90 px-[calc(0.38rem+0.47rem*var(--hdr-compact-t))] py-0 shadow-sm transition box-border hover:border-gray-900/22 hover:bg-white sm:rounded-2xl"
      onClick={() => onNavigate?.()}
    >
      <div className="size-[calc(0.62*var(--hdr-btn-h))] shrink-0 rounded-lg bg-black" />
      <span className="text-[calc(0.875rem+0.375rem*var(--hdr-compact-t))] font-bold leading-none text-gray-900">
        Shoply
      </span>
    </Link>
  );
}
