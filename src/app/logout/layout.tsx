import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Выход",
};

export default function LogoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
