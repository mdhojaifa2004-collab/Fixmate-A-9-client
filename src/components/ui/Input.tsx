"use client";

import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, error, type = "text", className = "", ...props },
  ref
) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[#F8FAFC]">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`h-11 w-full rounded-[10px] border bg-[#090F1D] px-3.5 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-[#6366F1] ${
            error ? "border-[#EF4444]" : "border-[#293449]"
          } ${isPassword ? "pr-11" : ""} ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#94A3B8] transition hover:text-[#F8FAFC]"
          >
            {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-[#EF4444]">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;