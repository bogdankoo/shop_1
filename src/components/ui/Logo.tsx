"use client";

import Link from "next/link";

export default function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 shrink-0 touch-manipulation"
      onClick={() => onNavigate?.()}
    >
      <div className="w-8 h-8 bg-black rounded-lg" />
      <span className="text-xl font-bold text-gray-900">Shoply</span>
    </Link>
  );
}
