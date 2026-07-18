import Link from "next/link";

export function Hero() {
  return (
    <section className="border-b border-[#d9e4df] bg-[#eef6f3]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight text-[#17201d] sm:text-5xl">
            Rent trusted baby gear for every family trip
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4f675f]">
            Book clean, travel-ready strollers, cribs, car seats, and carriers
            without hauling everything from home.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex rounded-md bg-[#d94f3d] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#b93f31]"
          >
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
