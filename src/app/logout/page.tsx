"use client";

import LogoutConfirmModal from "@/components/ui/LogoutConfirmModal";
import { useRouter } from "next/navigation";

/** Прямой заход на /logout: отмена — возврат на предыдущий экран, без редиректа на главную. */
export default function LogoutPage() {
  const router = useRouter();

  return <LogoutConfirmModal open onCloseAction={() => router.back()} />;
}
