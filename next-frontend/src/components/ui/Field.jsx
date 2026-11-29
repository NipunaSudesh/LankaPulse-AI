
import React from "react";

export default function Input({ label, children, right, htmlFor }) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          {label}
        </label>

        {right}
      </div>

      {children}
    </div>
  );
}
