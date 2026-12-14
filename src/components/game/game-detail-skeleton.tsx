export function GameDetailSkeleton() {
  return (
    <main
      aria-busy="true"
      className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-[minmax(0,1fr)] bg-card lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_9.5rem]"
    >
      <section className="flex flex-col items-center justify-center gap-8 px-8 py-14 lg:h-[calc(100vh-3.5rem)]">
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute aspect-square w-[118%] rounded-full bg-paper" />
          <div className="relative aspect-[2/3] w-[230px] animate-pulse rounded-[2px] bg-line md:w-[270px]" />
        </div>
      </section>
      <div className="space-y-4 px-6 pb-20 pt-4 md:px-12 lg:py-20 lg:pl-4 lg:pr-16">
        <div className="h-3 w-24 animate-pulse rounded bg-line" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-line" />
        <div className="h-3 w-32 animate-pulse rounded bg-line" />
        <div className="h-24 w-full max-w-xl animate-pulse rounded bg-line/70" />
      </div>
      <div className="border-t border-line lg:border-l lg:border-t-0" />
    </main>
  );
}
