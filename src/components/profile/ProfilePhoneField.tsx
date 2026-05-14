"use client";

import { updateProfilePhone } from "@/actions/profile";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePhoneField({
  initialPhone,
}: {
  initialPhone: string | null;
}) {
  const router = useRouter();
  const normalizedInitial = useMemo(
    () => initialPhone?.trim() ?? "",
    [initialPhone],
  );
  const [value, setValue] = useState(normalizedInitial);
  const [saving, setSaving] = useState(false);
  const [openPhoneModal, setOpenPhoneModal] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setValue(normalizedInitial);
    }, 0);
  }, [normalizedInitial]);

  async function handleSave() {
    const next = value.trim();
    if (next === normalizedInitial) {
      toast("Номер не изменился");
      return;
    }

    const ok = window.confirm(
      "Вы уверены, что хотите изменить номер телефона?",
    );
    if (!ok) return;

    setSaving(true);
    const result = await updateProfilePhone(next);
    setSaving(false);

    if (result.ok) {
      toast.success("Номер сохранён");
      router.refresh();
      return;
    }

    toast.error(result.error);
  }

  return (
    <>
      {openPhoneModal ? (
        <div className="rounded-xl border absolute border-gray-100 bg-gray-50/80 p-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <label
              htmlFor="profile-phone"
              className="block text-xs font-medium text-gray-600 mb-1.5"
            >
              Телефон
            </label>
            <input
              id="profile-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="+380 67 123 45 67"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-gray-900"
            />
          </div>
          <button
            type="button"
            className="text-xs text-gray-500 hover:text-gray-700 "
            onClick={() => setOpenPhoneModal(false)}
          >
            Отменить
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="mt-3 sm:mt-0 shrink-0 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition"
          >
            {saving ? "Сохранение…" : "Сохранить номер"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="text-xs text-gray-500 hover:text-gray-700"
          onClick={() => setOpenPhoneModal(true)}
        >
          Изменить
        </button>
      )}
    </>
  );
}
