import Image from "next/image";
import Link from "next/link";

const FEATURED_ITEMS = [
  {
    name: "Infused Hibiscus",
    subtitle: "Best Seller",
    price: "from P 120",
    image: "hibiscus_loose.png",
  },
  {
    name: "Menopause Granola",
    subtitle: "Hormone supportive",
    price: "from P 125",
    image: "menopause_granola.png",
  },
  {
    name: "Coconut Cookies",
    subtitle: "Sugar & Gluten free",
    price: "from P 95",
    image: "coconut_cookies.png",
  },
  {
    name: "Lemon Cinnamon Honey",
    subtitle: "Immunity & warmth",
    price: "from P 115",
    image: "honey_lemon_cinnamon.png",
  },
];

export default function Home() {
  const getAssetUrl = (file: string) =>
    `https://raw.githubusercontent.com/athenagardens/Saina-Naturals/main/assets/${file}`;

  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#2A2A2A]">
      {/* Header */}
      <header className="bg-[#F3EEE6] border-b border-[#EDE6DC] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-white border border-[#EDE6DC] shrink-0 flex items-center justify-center">
              <Image
                src={getAssetUrl("saina_logo.png")}
                alt="Saina Naturals"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-serif font-semibold text-[#2F3E2F] leading-tight">
                Saina Naturals
              </h1>
              <p className="text-[11px] text-[#5C6B4E] leading-tight">
                Athena Gardens, Notwane
              </p>
            </div>
          </Link>

          <Link
            href="/cart"
            className="bg-[#2F3E2F] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
          >
            View Cart
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-14 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full overflow-hidden bg-white border border-[#EDE6DC] flex items-center justify-center shadow-xs">
            <Image
              src={getAssetUrl("saina_logo.png")}
              alt="Saina Naturals"
              width={56}
              height={56}
              className="w-14 h-14 object-contain p-1"
            />
          </div>
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif text-[#2F3E2F] mb-3">
          Saina Naturals
        </h2>
        <p className="text-lg sm:text-xl text-[#5C6B4E] font-serif mb-5">
          Clean. Healing. Naturally Nourishing.
        </p>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#2A2A2A] leading-relaxed mb-7">
          Keto-friendly &bull; Diabetic-conscious &bull; Hormone supportive &bull; Sugar-free &amp; Gluten-free options.
          From our best-selling infused hibiscus and menopause seed granola to pure teas, flours, natural oils and essential oil blends.
        </p>

        <Link
          href="/shop"
          className="inline-block bg-[#2F3E2F] text-white px-7 py-3 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
        >
          Browse Products
        </Link>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h3 className="text-2xl font-serif text-[#2F3E2F] mb-8 text-center">
          Featured Products
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_ITEMS.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-4 border border-[#EDE6DC] shadow-sm overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-44 bg-[#EDE6DC] rounded-xl mb-4 overflow-hidden">
                <Image
                  src={getAssetUrl(item.image)}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <h4 className="font-serif text-lg text-[#2F3E2F]">{item.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{item.subtitle}</p>
              <p className="text-[#A65D3F] font-serif text-xl mt-auto">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F3EEE6] border-t border-[#EDE6DC] py-8 text-center text-sm text-[#5C6B4E]">
        <p>Saina Naturals &middot; Athena Gardens, Notwane, Gaborone</p>
        <p className="mt-1">Orange Money / MyZaka &middot; Absa Bank Transfer</p>
      </footer>
    </main>
  );
}