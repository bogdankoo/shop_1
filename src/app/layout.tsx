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
    <html lang="en" className="min-h-screen">
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-gray-50 text-gray-900 antialiased">
        <ApolloClientProvider>
          <Header />
          <main className="min-h-0 w-full flex-1" data-app-main>
            {children}
          </main>
          <Footer />
        </ApolloClientProvider>
      </body>
    </html>
  );
}
