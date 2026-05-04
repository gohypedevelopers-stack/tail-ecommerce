import CategorySection from "./CategorySection.jsx";
import Hero from "./Hero.jsx";
import Navbar from "./Navbar.jsx";
import PeanutLandingSection from "./PeanutLandingSection.jsx";
import ProductSection from "./ProductSection.jsx";

export default function BoutiqueGroceryPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff7f8] text-[#221717]">
      <Navbar />
      <Hero />
      <CategorySection />
      <PeanutLandingSection />
      <ProductSection />

      <section
        id="contact"
        className="relative px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-white/70 bg-white/55 p-8 shadow-[0_30px_90px_rgba(151,71,97,0.14)] backdrop-blur-2xl md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-rose-500">
              Fresh drops every Friday
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#241717] sm:text-4xl">
              Build a softer, cleaner pantry with daily-crafted nutrition.
            </h2>
          </div>
          <a
            href="mailto:hello@purelyco.com"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#241717] px-7 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(36,23,23,0.22)] transition hover:-translate-y-0.5 hover:bg-rose-500 hover:shadow-[0_20px_48px_rgba(244,63,94,0.28)]"
          >
            Contact us
          </a>
        </div>
      </section>
    </main>
  );
}
