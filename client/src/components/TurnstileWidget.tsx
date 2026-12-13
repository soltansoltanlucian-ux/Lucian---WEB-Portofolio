import { useEffect, useRef, useState } from "react";

interface TurnstileOptions {
  sitekey: string;
  action: string;
  theme: "dark";
  size: "flexible";
  appearance: "interaction-only";
  callback: (token: string) => void;
  "error-callback": (errorCode: string | number) => void;
  "expired-callback": () => void;
}

interface TurnstileApi {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileScriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (turnstileScriptPromise) return turnstileScriptPromise;
  if (window.turnstile) return Promise.resolve(window.turnstile);

  turnstileScriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>("script[data-turnstile-api]");
    const script = existingScript ?? document.createElement("script");

    const onLoad = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("Turnstile API did not initialize"));
    };
    const onError = () => {
      script.remove();
      reject(new Error("Turnstile API failed to load"));
    };

    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });

    if (!existingScript) {
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstileApi = "true";
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    turnstileScriptPromise = null;
    throw error;
  });

  return turnstileScriptPromise;
}

interface TurnstileWidgetProps {
  onTokenChange: (token: string) => void;
  resetKey: number;
}

export default function TurnstileWidget({ onTokenChange, resetKey }: TurnstileWidgetProps) {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
  const containerRef = useRef<HTMLDivElement>(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const [status, setStatus] = useState<"loading" | "verified" | "error" | "unconfigured">("loading");

  onTokenChangeRef.current = onTokenChange;

  useEffect(() => {
    onTokenChangeRef.current("");

    if (!siteKey) {
      setStatus("unconfigured");
      return;
    }

    let cancelled = false;
    let api: TurnstileApi | undefined;
    let widgetId: string | undefined;
    setStatus("loading");

    loadTurnstile()
      .then((turnstile) => {
        api = turnstile;
        turnstile.ready(() => {
          if (cancelled || !containerRef.current) return;

          widgetId = turnstile.render(containerRef.current, {
            sitekey: siteKey,
            action: "contact_form",
            theme: "dark",
            size: "flexible",
            appearance: "interaction-only",
            callback: (token) => {
              onTokenChangeRef.current(token);
              setStatus("verified");
            },
            "error-callback": (errorCode) => {
              console.warn("[Turnstile] Widget error code:", errorCode);
              onTokenChangeRef.current("");
              setStatus("error");
            },
            "expired-callback": () => {
              onTokenChangeRef.current("");
              setStatus("loading");
              if (widgetId) turnstile.reset(widgetId);
            },
          });
        });
      })
      .catch(() => {
        if (!cancelled) {
          onTokenChangeRef.current("");
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
      if (api && widgetId) api.remove(widgetId);
    };
  }, [resetKey, siteKey]);

  return (
    <div className="space-y-1" aria-live="polite">
      <div ref={containerRef} aria-label="Automated spam protection check" />
      {status === "verified" && (
        <p className="text-xs text-[#9B9994]">Spam protection check complete.</p>
      )}
      {status === "loading" && siteKey && (
        <p className="text-xs text-[#9B9994]">Preparing spam protection…</p>
      )}
      {status === "error" && (
        <p role="alert" className="text-xs text-amber-300">
          Spam protection could not load. Please refresh the page and try again.
        </p>
      )}
      {status === "unconfigured" && (
        <p role="alert" className="text-xs text-amber-300">
          Email verification is not configured yet.
        </p>
      )}
    </div>
  );
}
