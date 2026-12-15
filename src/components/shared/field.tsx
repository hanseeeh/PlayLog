import type { ComponentProps } from "react";

export function Field({ label, hint, ...props }: ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="text-[15px] font-semibold">{label}</span>
      <input
        {...props}
        className="mt-2 h-13 w-full rounded-[14px] bg-void/60 px-4 text-[16px] text-mist ring-1 ring-mist/25 transition-shadow placeholder:text-mist/50 autofill:shadow-[inset_0_0_0_60px_var(--color-void)] autofill:[-webkit-text-fill-color:var(--color-mist)] focus:outline-2 focus:outline-lilac"
      />
      {hint && <span className="mt-1.5 block text-[14px] text-mist/65">{hint}</span>}
    </label>
  );
}
