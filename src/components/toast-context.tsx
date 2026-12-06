"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Toast = {
  id: number;
  message: string;
  href?: string;
  hrefLabel?: string;
};

type ToastContextValue = {
  showToast: (input: {
    message: string;
    href?: string;
    hrefLabel?: string;
  }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (input: { message: string; href?: string; hrefLabel?: string }) => {
      const id = Date.now();
      setToasts((current) => [
        ...current.slice(-2),
        {
          id,
          message: input.message,
          href: input.href,
          hrefLabel: input.hrefLabel,
        },
      ]);
    },
    [],
  );

  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(1));
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 sm:bottom-6">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-[0_18px_40px_-20px_rgba(70,20,20,0.55)]"
            role="status"
          >
            <CheckCircle2 className="size-5 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">{toast.message}</p>
              {toast.href ? (
                <Link
                  href={toast.href}
                  className="text-sm font-semibold text-primary underline-offset-2 hover:underline"
                >
                  {toast.hrefLabel ?? "Open"}
                </Link>
              ) : null}
            </div>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="shrink-0"
              onClick={() =>
                setToasts((current) => current.filter((item) => item.id !== toast.id))
              }
              aria-label="Dismiss"
            >
              <X className="size-4" />
            </Button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
