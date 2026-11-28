import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";

const ToastContext = createContext({
  success: () => {},
  error: () => {},
  info: () => {},
});

export const useToast = () => useContext(ToastContext);

const STYLES = {
  success: {
    icon: CheckCircle2,
    box: "border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900",
    iconColor: "text-emerald-500",
  },
  error: {
    icon: XCircle,
    box: "border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-900",
    iconColor: "text-rose-500",
  },
  info: {
    icon: Info,
    box: "border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900",
    iconColor: "text-sky-500",
  },
};

// Pop-up messages ("Login successful", "Logged out successfully", ...).
// Use anywhere:  const toast = useToast();  toast.success("Saved");
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((items) => items.filter((item) => item.id !== id));
  }, []);

  const show = useCallback(
    (type, message, duration = 3500) => {
      const id = nextId.current++;

      setToasts((items) => [...items.slice(-3), { id, type, message }]);
      setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  const value = useMemo(
    () => ({
      success: (message, duration) => show("success", message, duration),
      error: (message, duration) => show("error", message, duration),
      info: (message, duration) => show("info", message, duration),
    }),
    [show]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        className="fixed z-[100] top-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 flex flex-col gap-3 pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const style = STYLES[toast.type] || STYLES.info;
          const Icon = style.icon;

          return (
            <div
              key={toast.id}
              role="status"
              className={`toast-in pointer-events-auto flex items-start gap-3 rounded-xl border shadow-lg px-4 py-3 ${style.box}`}
            >
              <Icon size={22} className={`shrink-0 mt-0.5 ${style.iconColor}`} />

              <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100 break-words">
                {toast.message}
              </p>

              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => dismiss(toast.id)}
                className="shrink-0 text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
