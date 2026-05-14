"use client";

import CatalogListing from "@/components/catalog/CatalogListing";
import { Suspense } from "react";

function WomenFallback() {
  return <div className="p-8 text-center text-sm text-gray-500">Загрузка…</div>;
}

export default function WomenPage() {
  return (
    <Suspense fallback={<WomenFallback />}>
      <CatalogListing gender="FEMALE" />
    </Suspense>
  );
}
