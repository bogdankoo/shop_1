/**
 * Тексты для query `error` от Auth.js при редиректе на /login (см. pages.error в auth.ts).
 */
export function getAuthErrorMessage(error: string, code: string | null): string {
  const map: Record<string, string> = {
    Configuration:
      "Сбой конфигурации входа на сервере. Проверьте переменные AUTH_SECRET и AUTH_URL.",
    CredentialsSignin: "Неверный email или пароль.",
    AccessDenied: "Доступ запрещён.",
    SessionRequired: "Сначала войдите в аккаунт.",
    Verification:
      "Ссылка для входа устарела или недействительна. Запросите новую.",
    OAuthSignIn: "Не удалось начать вход через соцсеть.",
    OAuthCallback: "Не удалось завершить вход через соцсеть.",
    OAuthAccountNotLinked:
      "Аккаунт уже привязан к другому способу входа. Используйте изначальный.",
    MissingCSRF:
      "Сессия формы истекла. Обновите страницу и войдите снова.",
    BrokenAuthLink:
      "Ссылка на вход была устаревшей. Войдите снова с этой страницы.",
    UnknownAction:
      "Сбой провайдера входа на сервере. Проверьте AUTH_URL (точный URL продакшена, без слэша в конце), AUTH_SECRET и перезапуск после деплоя.",
    Default: "Не удалось войти. Попробуйте ещё раз.",
  };

  if (error === "Callback" && code) {
    return "Ошибка при входе (callback). Обновите страницу или попробуйте позже.";
  }

  return map[error] ?? map.Default;
}
