import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ApolloClientProvider from "@/graphql/ApolloClientProvider";
import { getSiteUrl } from "@/lib/siteUrl";
import type { Metadata } from "next";
import "../styles/globals.css";

const siteUrl = getSiteUrl();
const title = {
  default: "Магазин спортивной обуви",
  template: "%s · Магазин спортивной обуви",
};
const description =
  "Интернет-магазин кроссовок и спортивной обуви: модели для женщин и мужчин, фильтры по категории и размеру EU.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ru_UA",
    siteName: title.default,
    title: title.default,
    description,
    url: siteUrl.href,
  },
  twitter: {
    card: "summary_large_image",
    title: title.default,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="min-h-screen">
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
