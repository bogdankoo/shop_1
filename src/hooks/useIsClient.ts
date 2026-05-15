import { useSyncExternalStore } from "react";

/**
 * true только в браузере после гидрации; на сервере и при первом SSR-снимке — false.
 * Предпочтительнее паттерна useEffect(() => setMounted(true)).
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
