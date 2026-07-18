type ProductCardProps = {
  name: string;
  category: string;
  description: string;
  price: string;
  rentalPeriod: string;
  imageLabel: string;
  visualTone: string;
  accentTone: string;
};

export function ProductCard({
  name,
  category,
  description,
  price,
  rentalPeriod,
  imageLabel,
  visualTone,
  accentTone,
}: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-[#d9e4df] bg-white shadow-sm">
      <div
        className="flex h-44 items-end p-4"
        style={{ background: visualTone }}
        role="img"
        aria-label={imageLabel}
      >
        <div className="w-full rounded-lg border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
          <div
            className="h-2 w-16 rounded-sm"
            style={{ backgroundColor: accentTone }}
          />
          <p className="mt-5 text-sm font-semibold text-[#17201d]">
            {category}
          </p>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold leading-6 text-[#17201d]">
            {name}
          </h3>
          <div className="text-right">
            <p className="text-base font-bold text-[#0f766e]">{price}</p>
            <p className="text-xs text-[#5f756f]">{rentalPeriod}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#5f756f]">{description}</p>
      </div>
    </article>
  );
}
