import { connection } from "next/server";
import { FeaturedProducts } from "./_components/FeaturedProducts";
import { Hero } from "./_components/Hero";
import { Navbar } from "./_components/Navbar";

export default async function Home() {
  await connection();

  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#17201d]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
      </main>
    </div>
  );
}
