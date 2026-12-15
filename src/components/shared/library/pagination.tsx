const CELL = "h-11 min-w-11 rounded-full px-3 text-[15px] font-semibold transition-colors";

function pageItems(page: number, total: number) {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, null, total];
  if (page >= total - 3) return [1, null, total - 4, total - 3, total - 2, total - 1, total];
  return [1, null, page - 1, page, page + 1, null, total];
}

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const step = (label: string, target: number) => (
    <button
      type="button"
      disabled={target < 1 || target > totalPages}
      onClick={() => onChange(target)}
      className={`${CELL} w-28 bg-mist/[0.07] hover:bg-mist/15 disabled:pointer-events-none disabled:opacity-35`}
    >
      {label}
    </button>
  );

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-between gap-3 sm:justify-center">
      {step("Previous", page - 1)}
      <span className="text-[15px] text-mist/75 sm:hidden">
        {page} of {totalPages}
      </span>
      <ol className="hidden items-center gap-1.5 sm:flex">
        {pageItems(page, totalPages).map((item, index) => (
          <li key={index} className="grid h-11 min-w-11 place-items-center">
            {item === null ? (
              <span aria-hidden="true" className="text-mist/50">
                …
              </span>
            ) : (
              <button
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onChange(item)}
                className={`${CELL} ${item === page ? "bg-cobalt text-white" : "text-mist/80 hover:bg-mist/15"}`}
              >
                {item}
              </button>
            )}
          </li>
        ))}
      </ol>
      {step("Next", page + 1)}
    </nav>
  );
}
