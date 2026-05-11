"use client";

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
    <ApolloProvider client={client}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: { fontSize: "14px", borderRadius: "10px" },
        }}
      />
    </ApolloProvider>
  );
}
