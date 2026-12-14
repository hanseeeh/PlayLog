export function RatingStars({ value }: { value: number }) {
  return (
    <span className="relative inline-block text-[15px] leading-none tracking-[2px]" role="img" aria-label={`${value} out of 5`}>
      <span className="text-line">★★★★★</span>
      <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-signal" style={{ width: `${(value / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}
