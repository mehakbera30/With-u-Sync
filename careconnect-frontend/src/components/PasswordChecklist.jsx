import React from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { PASSWORD_RULES } from "../utils/password";

// Live checklist + strength bar shown under a "new password" field
const PasswordChecklist = ({ password = "" }) => {
  const results = PASSWORD_RULES.map((rule) => ({
    ...rule,
    ok: rule.test(password),
  }));

  const passed = results.filter((rule) => rule.ok).length;
  const percent = password ? Math.round((passed / results.length) * 100) : 0;

  const label =
    passed === results.length ? "Strong" : passed >= 4 ? "Almost there" : password ? "Weak" : "";

  const barColor =
    passed === results.length
      ? "bg-emerald-500"
      : passed >= 4
      ? "bg-amber-500"
      : "bg-rose-500";

  return (
    <div className="mt-2" aria-live="polite">
      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {label && (
        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          Password strength: {label}
        </p>
      )}

      <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
        {results.map((rule) => (
          <li
            key={rule.id}
            className={`flex items-center gap-1.5 text-xs ${
              rule.ok
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {rule.ok ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordChecklist;
