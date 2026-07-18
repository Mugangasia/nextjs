import { ProductCard } from "./ProductCard";

const featuredProducts = [
  {
    name: "Compact Travel Stroller",
    category: "Strollers",
    description: "Lightweight fold, smooth ride, and easy storage for city days.",
    price: "$18",
    rentalPeriod: "per day",
    imageLabel: "Compact travel stroller rental",
    visualTone: "linear-gradient(135deg, #d8f3dc 0%, #b7e4c7 100%)",
    accentTone: "#0f766e",
  },
  {
    name: "Infant Car Seat",
    category: "Car seats",
    description: "Rear-facing infant seat cleaned and checked before every rental.",
    price: "$14",
    rentalPeriod: "per day",
    imageLabel: "Infant car seat rental",
    visualTone: "linear-gradient(135deg, #ffe8d6 0%, #ffd7ba 100%)",
    accentTone: "#d94f3d",
  },
  {
    name: "Portable Travel Crib",
    category: "Sleep gear",
    description: "Packable crib with a firm mattress for familiar naps anywhere.",
    price: "$12",
    rentalPeriod: "per day",
    imageLabel: "Portable travel crib rental",
    visualTone: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
    accentTone: "#2563eb",
  },
  {
    name: "All-Position Baby Carrier",
    category: "Carriers",
    description: "Soft structured support for airport lines, walks, and outings.",
    price: "$9",
    rentalPeriod: "per day",
    imageLabel: "All-position baby carrier rental",
    visualTone: "linear-gradient(135deg, #fde2e4 0%, #fad2e1 100%)",
    accentTone: "#be185d",
  },
];

export function FeaturedProducts() {
  return (
    <section className="bg-[#f7faf8] px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#0f766e]">
              Featured rentals
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#17201d]">
              Popular baby gear
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#5f756f]">
            A starter set of essentials families ask for most often.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
