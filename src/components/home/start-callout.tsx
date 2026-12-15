import Link from "next/link";
import { Reveal } from "@/components/home/previews";

const SPINES = ["h-[72%] w-9 bg-void", "h-[90%] w-14 bg-lilac", "h-[64%] w-7 bg-mist", "h-[82%] w-11 bg-indigo"];

export function StartCallout() {
  return (
    <section aria-labelledby="start-title" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="grid overflow-hidden rounded-[28px] bg-cobalt lg:grid-cols-[1.35fr_1fr]">
            <div className="p-7 md:p-14 lg:py-20">
              <h2
                id="start-title"
                className="wordmark max-w-[15ch] text-balance text-[clamp(1.85rem,4.2vw,3.5rem)] uppercase leading-[0.95] tracking-[-0.035em]"
              >
                What was the last game you finished?
              </h2>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-mist/90">
                Log it while you still remember how it felt. Start using PlayLog today, and your rating, your hours, and
                your own words will still be there years from now.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="rounded-full border-2 border-transparent bg-mist px-7 py-3 text-[15px] font-semibold text-void transition-colors hover:bg-void hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  Start using PlayLog
                </Link>
                <Link
                  href="/library"
                  className="rounded-full border-2 border-mist/80 px-7 py-3 text-[15px] font-semibold transition-colors hover:bg-mist/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                >
                  Browse games first
                </Link>
              </div>
              <p className="mt-6 text-[15px] text-mist/90">Free to use, and only you can see your shelf.</p>
            </div>

            <div aria-hidden="true" className="flex flex-col justify-end px-7 md:px-14 lg:pl-0">
              <div className="flex h-56 items-end gap-1.5 md:h-72">
                {SPINES.map((spine) => (
                  <span key={spine} className={`shrink-0 rounded-t-[4px] ${spine}`} />
                ))}
                <span className="ml-2 grid h-[78%] min-w-0 max-w-40 flex-1 place-items-center rounded-t-[6px] border-2 border-b-0 border-dashed border-mist/70 px-2 text-center text-[15px] font-semibold leading-[1.3]">
                  Your first game
                </span>
              </div>
              <div className="-mx-7 h-4 bg-lilac md:-mx-14 lg:ml-0" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
