"use client";

import { SessionProvider } from "next-auth/react";
import ShopSessionSync from "./ShopSessionSync";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <ShopSessionSync />
      {children}
    </SessionProvider>
  );
}
