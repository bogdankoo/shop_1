"use client";

import LogoutConfirmModal from "@/components/ui/LogoutConfirmModal";
import { useRouter } from "next/navigation";

/** Прямой заход на /logout: отмена — возврат на предыдущий экран, без редиректа на главную. */
export default function LogoutPage() {
  const router = useRouter();

  return (
    <>
      {/* фон под прозрачный хедер; модалка рендерится порталом в body */}
      <div className="min-h-screen w-full bg-gray-50" aria-hidden />
      <LogoutConfirmModal open onCloseAction={() => router.back()} />
    </>
  );
}
