"use client";

import AuthProvider from "@/components/auth/AuthProvider";
import TanStackQueryProvider from "@/providers/QueryClientProvider";
import { ApolloProvider } from "@apollo/client/react";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { client } from "./client";

export default function ApolloClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider>
      <ApolloProvider client={client}>
        <TanStackQueryProvider>
          {children}
        </TanStackQueryProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: { fontSize: "14px", borderRadius: "10px" },
          }}
        />
      </ApolloProvider>
    </AuthProvider>
  );
}
