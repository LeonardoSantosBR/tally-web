const LOGIN_PATH = "/";

let redirectPromise: Promise<void> | undefined;

export async function redirectToLogin() {
  if (typeof window === "undefined" || window.location.pathname === LOGIN_PATH) return;
  
  if (!redirectPromise) {
    redirectPromise = fetch("/api/auth/session", { method: "DELETE" })
      .catch(() => undefined)
      .then(() => {
        window.location.replace(LOGIN_PATH);
      });
  }

  await redirectPromise;
}

function getTokenExpiration(accessToken: string) {
  try {
    const [, encodedPayload] = accessToken.split(".");
    if (!encodedPayload) return undefined;

    const normalizedPayload = encodedPayload
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const padding = "=".repeat((4 - (normalizedPayload.length % 4)) % 4);
    const payload = JSON.parse(atob(normalizedPayload + padding)) as {
      exp?: unknown;
    };

    return typeof payload.exp === "number" ? payload.exp : undefined;
  } catch {
    return undefined;
  }
}

export function watchTokenExpiration(accessToken: string) {
  if (typeof window === "undefined") return () => undefined;

  const expiration = getTokenExpiration(accessToken);
  if (!expiration) return () => undefined;

  const delay = expiration * 1000 - Date.now();
  if (delay <= 0) {
    void redirectToLogin();
    return () => undefined;
  }

  const timer = window.setTimeout(() => {
    void redirectToLogin();
  }, delay);

  return () => window.clearTimeout(timer);
}
