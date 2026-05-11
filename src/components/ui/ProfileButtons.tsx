"use client";

import AccountToolbar from "@/components/ui/AccountToolbar";
import HeaderSearchForm from "@/components/ui/HeaderSearchForm";

export default function ProfileButtons() {
  return (
    <div className="hidden md:flex items-center gap-4">
      <HeaderSearchForm
        className="hidden sm:block"
        inputClassName="w-48 pl-3 pr-14 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20 hover:w-64 transition-all duration-300"
      />

      <AccountToolbar />
    </div>
  );
}
