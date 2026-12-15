'use client';

import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/home"))}
      className="-ml-4 flex h-11 items-center gap-2.5 rounded-full px-4 text-[16px] font-semibold text-mist/80 transition-colors hover:bg-mist/10 hover:text-mist focus-visible:outline-2 focus-visible:outline-lilac"
    >
      <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3.5 w-3.5 text-lilac">
        <path d="M7.5 2l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      Back
    </button>
  );
}
