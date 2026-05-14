"use client";

import CatalogListing from "@/components/catalog/CatalogListing";
import { Suspense } from "react";

export default function MenPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CatalogListing gender="MALE" />
    </Suspense>
  );
}
