import PackagesGrid from "@/components/packages/PackagesGrid";

export default function PackagesPage() {
  return (
    <main className="bg-gradient-to-b from-white to-slate-50">

      <div className="container mx-auto px-6 py-24">

        {/* PAGE HEADER */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Travel{" "}
            <span className="text-yellow-500">
              Packages
            </span>
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Hand-crafted corporate & luxury travel experiences
            designed for comfort, efficiency and prestige.
          </p>
        </div>

        {/* PACKAGES GRID */}
        <PackagesGrid />
      </div>

    </main>
  );
}
