import { getAuthErrorMessage } from "@/lib/authErrorMessages";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const error = searchParams.get("error");
    if (!error) return;

    const code = searchParams.get("code");
    const msg = getAuthErrorMessage(error, code);
    toast.error(msg, { id: `login-query-error:${error}:${code ?? ""}` });

    const params = new URLSearchParams(searchParams.toString());
    params.delete("error");
    params.delete("code");
    params.delete("error_description");
    const qs = params.toString();
    router.replace(qs ? `/login?${qs}` : "/login", { scroll: false });
  }, [router, searchParams]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      toast.error("Введите email и пароль");
      return;
    }

    setPending(true);

    const result = await signIn("credentials", {
      email: normalizedEmail,
      password,
      redirect: false,
    });
    setPending(false);

    if (result?.error) {
      toast.error("Неверный email или пароль");
      return;
    }

    toast.success("Вы успешно вошли в аккаунт");
    router.push(callbackUrl);
    router.refresh();
  }
  return (
    <form
      className="space-y-5"
      onSubmit={handleSubmit}
      method="post"
      autoComplete="on"
    >
      {/* Email — autoComplete username: стандарт для идентификатора при входе (в т.ч. email) */}
      <div>
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          placeholder="you@example.com"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-gray-700"
          >
            Пароль
          </label>
          <button
            type="button"
            className="text-xs text-gray-500 hover:text-black transition"
          >
            Забыли пароль?
          </button>
        </div>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-11 text-sm focus:outline-none focus:border-gray-500 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
          >
            {showPassword ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {pending && (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
        </div>
      )}

      {/* Remember me */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          className="w-4 h-4 rounded border-gray-300 accent-black"
        />
        <span className="text-sm text-gray-600">Запомнить меня</span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={pending}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
          handleSubmit(e as unknown as FormEvent<HTMLFormElement>)
        }
        className="w-full bg-black text-white py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition mt-2"
      >
        {pending ? "Вход..." : "Войти"}
      </button>
    </form>
  );
}
