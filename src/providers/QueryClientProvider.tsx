"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useState } from "react";

/** Списки товаров считаются свежими; после этого — фоновый refetch при фокусе/монтировании. */
export const PRODUCTS_LIST_STALE_MS = 5 * 60 * 1000;

export default function TanStackQueryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: PRODUCTS_LIST_STALE_MS,
            gcTime: 30 * 60 * 1000,
            retry: 1,
            /**
             * Повторный запрос только если данные устарели (после `staleTime`);
             * это не добавляет постоянную нагрузку при простом роутинге внутри 5 мин.
             */
            refetchOnWindowFocus: true,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
