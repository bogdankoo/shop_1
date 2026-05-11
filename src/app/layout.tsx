import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ApolloClientProvider from "@/graphql/ApolloClientProvider";
import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "My Shop",
  description: "My Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="flex flex-col h-full">
        <ApolloClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ApolloClientProvider>
      </body>
    </html>
  );
}
