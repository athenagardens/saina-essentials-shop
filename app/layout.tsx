"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../components/CartContext";

const DEFAULT_PRODUCTS = [
  // TEAS – P80 for 25 sachets only
  { id: "tea_ginger", name: "Ginger Tea", category: "Teas", desc: "Warming digestive tea. Supports digestion and circulation.", image: "ginger.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "tea_peppermint", name: "Peppermint Tea", category: "Teas", desc: "Cooling and clarifying. Soothes the stomach.", image: "peppermint.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "tea_moringa", name: "Moringa Tea", category: "Teas", desc: "Nutrient-dense superfood leaves.", image: "moringa.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "tea_hibiscus", name: "Hibiscus Tea", category: "Teas", desc: "Tart floral tea for metabolic balance.", image: "hibiscus.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "tea_avocado", name: "Avocado Leaf Tea", category: "Teas", desc: "Gentle, earthy and nourishing.", image: "avocado.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "tea_lemongrass", name: "Lemongrass Tea", category: "Teas", desc: "Uplifting citrus notes.", image: "lemongrass.png", sizes: [{ label: "Box of 25 sachets", price: 80 }] },
  { id: "hibiscus_loose", name: "Infused Hibiscus Flowers", category: "Teas", desc: "Best-seller. Infused with cloves & cinnamon.", image: "hibiscus_loose.png", sizes: [{ label: "250g", price: 120 }] },

  // COFFEE – P140 for 250g only
  { id: "coffee_kilimanjaro", name: "Kilimanjaro Arabica", category: "Coffee", desc: "Pure Arabica beans. Clean energy.", image: "coffee.png", sizes: [{ label: "250g whole beans", price: 140 }] },

  // SNACKS
  { id: "cookies_almond", name: "Almond Seed Cookies", category: "Snacks", desc: "No sugar. No flour. Keto friendly.", image: "cookies.png", sizes: [{ label: "Pack of 8", price: 80 }, { label: "Pack of 16", price: 150 }] },
  { id: "cookies_coconut", name: "Coconut Cookies", category: "Snacks", desc: "Sugar-free & gluten-free.", image: "coconut_cookies.png", sizes: [{ label: "Pack of 8", price: 80 }, { label: "Pack of 16", price: 160 }] },
  { id: "granola_menopause", name: "Menopause Seed Granola", category: "Snacks", desc: "Hormone-supportive seed blend.", image: "menopause_granola.png", sizes: [{ label: "300g", price: 150 }, { label: "600g", price: 250 }] },
  { id: "seed_crackers", name: "Seed Crackers", category: "Snacks", desc: "Crispy flax, pumpkin & sesame.", image: "seed_crackers.png", sizes: [{ label: "Pack of 12", price: 80 }, { label: "Pack of 24", price: 160 }] },
  { id: "coconut_clusters", name: "Coconut Seed Clusters", category: "Snacks", desc: "Crunchy coconut and seed clusters.", image: "coconut_clusters.png", sizes: [{ label: "200g", price: 60 }, { label: "400g", price: 100 }] },
  { id: "butter_almond", name: "Almond Butter", category: "Snacks", desc: "100% pure almonds.", image: "almond_butter.png", sizes: [{ label: "250g", price: 60 }, { label: "350g", price: 100 }] },
  { id: "butter_cashew", name: "Cashew Butter", category: "Snacks", desc: "Smooth pure cashew butter.", image: "cashew_butter.png", sizes: [{ label: "250g", price: 100 }, { label: "350g", price: 150 }] },
  { id: "butter_mixed", name: "Mixed Nut Butter", category: "Snacks", desc: "Almonds, cashews, walnuts & seeds.", image: "mixed_butter.png", sizes: [{ label: "250g", price: 100 }, { label: "350g", price: 150 }] },

  // POWDERS
  { id: "flour_almond", name: "Almond Flour", category: "Powders", desc: "Finely milled. Perfect for keto baking.", image: "almond_flour.png", sizes: [{ label: "250g", price: 80 }] },
  { id: "flour_coconut", name: "Coconut Flour", category: "Powders", desc: "High-fibre, low-carb.", image: "coconut_flour.png", sizes: [{ label: "250g", price: 80 }] },
  { id: "powder_baobab", name: "Baobab Powder", category: "Powders", desc: "Vitamin C rich African superfruit.", image: "baobab.png", sizes: [{ label: "100g", price: 80 }, { label: "250g", price: 150 }] },

  // HONEYS – 250g at P50
  { id: "honey_ginger", name: "Ginger Infused Honey", category: "Honeys", desc: "Raw honey infused with ginger.", image: "honey_ginger.png", sizes: [{ label: "250g", price: 50 }] },
  { id: "honey_turmeric", name: "Turmeric Infused Honey", category: "Honeys", desc: "Raw honey infused with turmeric.", image: "honey_turmeric.png", sizes: [{ label: "250g", price: 50 }] },
  { id: "honey_lemon_cinnamon", name: "Lemon & Cinnamon Infused Honey", category: "Honeys", desc: "Supports immunity.", image: "honey_lemon_cinnamon.png", sizes: [{ label: "250g", price: 50 }] },

  // OILS
  { id: "oil_coconut", name: "Virgin Coconut Oil", category: "Oils", desc: "Cold-pressed virgin coconut oil.", image: "coconut_oil.png", sizes: [{ label: "250ml", price: 150 }] },
  { id: "oil_olive", name: "Extra Virgin Olive Oil", category: "Oils", desc: "Premium cold-pressed olive oil.", image: "olive_oil.png", sizes: [{ label: "250ml", price: 200 }] },
  { id: "oil_avocado", name: "Avocado Oil", category: "Oils", desc: "Pure cold-pressed avocado oil.", image: "avocado_oil.png", sizes: [{ label: "250ml", price: 200 }] },

  // ESSENTIAL OILS – 10ml only at P120
  { id: "eo_headache", name: "Headache Relief Blend", category: "Essential Oils", desc: "Eases tension and headaches.", image: "eo_headache.png", sizes: [{ label: "10ml", price: 120 }] },
  { id: "eo_joint", name: "Joint Pain Relief Blend", category: "Essential Oils", desc: "Supports joint comfort.", image: "eo_joint.png", sizes: [{ label: "10ml", price: 120 }] },
  { id: "eo_stress", name: "Stress & Insomnia Blend", category: "Essential Oils", desc: "Calming for stress and sleep.", image: "eo_stress.png", sizes: [{ label: "10ml", price: 120 }] },
  { id: "eo_menopause", name: "Menopause Support Blend", category: "Essential Oils", desc: "Balancing for menopause.", image: "eo_menopause.png", sizes: [{ label: "10ml", price: 120 }] },
  { id: "eo_prostate", name: "Prostate Health Blend", category: "Essential Oils", desc: "Supportive for prostate wellness.", image: "eo_prostate.png", sizes: [{ label: "10ml", price: 120 }] },
  { id: "eo_flu", name: "Flu Relief Blend", category: "Essential Oils", desc: "Immune support for cold and flu.", image: "eo_flu.png", sizes: [{ label: "10ml", price: 120 }] },

  // BATHING
  { id: "bath_lavender", name: "Lavender Bathing Tea", category: "Bathing", desc: "Calming floral soak.", image: "lavender.png", sizes: [{ label: "80g", price: 85 }] },
  { id: "bath_chamomile", name: "Chamomile Bathing Tea", category: "Bathing", desc: "Soft soothing flowers.", image: "chamomile.png", sizes: [{ label: "80g", price: 80 }] },
];

const FEATURED_IDS = [
  "hibiscus_loose",
  "granola_menopause",
  "cookies_coconut",
  "honey_ginger",
];

const CATEGORIES = ["All", "Teas & Coffee", "Snacks & Honeys", "Powders", "Oils", "Essential Oils", "Bathing"];

// Compact logo emblem locked to strict pixel sizes
function SmallLogoEmblem() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2F3E2F"
      strokeWidth="2"
      style={{ width: "20px", height: "20px", minWidth: "20px", minHeight: "20px" }}
      aria-hidden="true"
    >
      <path d="M12 2L19 12L12 22L5 12L12 2Z" />
      <path d="M12 6L16 12L12 18L8 12L12 6Z" />
    </svg>
  );
}

export default function ShopPage() {
  const { addToCart, totalItems } = useCart();
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({});
  const [stock, setStock] = useState<{ [key: string]: number }>({});
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const catalogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const savedProducts = localStorage.getItem("saina-products");
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {}
    }

    const savedStock = localStorage.getItem("saina-stock");
    if (savedStock) {
      try {
        const parsed = JSON.parse(savedStock);
        const map: { [key: string]: number } = {};
        parsed.forEach((item: any) => {
          map[item.id] = item.stock;
        });
        setStock(map);
      } catch (e) {}
    }
  }, []);

  const getImageUrl = (filename: string) =>
    `https://raw.githubusercontent.com/athenagardens/Saina-Naturals/main/assets/${filename}`;

  const featuredProducts = FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  const filtered =
    activeCategory === "All"
      ? products
      : activeCategory === "Teas & Coffee"
      ? products.filter((p) => p.category === "Teas" || p.category === "Coffee")
      : activeCategory === "Snacks & Honeys"
      ? products.filter((p) => p.category === "Snacks" || p.category === "Honeys")
      : products.filter((p) => p.category === activeCategory);

  const handleBrowseProducts = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAdd = (product: any) => {
    const currentStock = stock[product.id];
    if (currentStock !== undefined && currentStock <= 0) {
      alert("This product is currently out of stock");
      return;
    }

    const sizeLabel = selectedSizes[product.id] || product.sizes[0].label;
    const size = product.sizes.find((s: any) => s.label === sizeLabel) || product.sizes[0];

    addToCart({
      id: product.id,
      name: product.name,
      size: size.label,
      price: size.price,
      quantity: 1,
      image: product.image,
    });
    alert(`${product.name} added to cart`);
  };

  return (
    <main className="min-h-screen bg-[#F8F5F0]">
      {/* TOP HEADER */}
      <header className="bg-[#F3EEE6] border-b border-[#EDE6DC] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <SmallLogoEmblem />
            <div className="flex flex-col">
              <span className="font-serif text-base font-medium text-[#2F3E2F] leading-tight">
                Saina Essentials
              </span>
              <span className="text-[10px] text-gray-500">Athena Gardens, Notwane</span>
            </div>
          </Link>

          <div className="flex gap-4 items-center">
            <Link href="/admin" className="text-xs text-[#5C6B4E] hover:underline">
              Admin
            </Link>
            <Link
              href="/cart"
              className="bg-[#2F3E2F] text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-[#5C6B4E] transition"
            >
              View Cart {totalItems > 0 ? `(${totalItems})` : ""}
            </Link>
          </div>
        </div>
      </header>

      {/* COVER / HERO SECTION */}
      <section className="max-w-4xl mx-auto px-4 pt-8 pb-10 text-center">
        <div className="flex justify-center mb-2">
          <SmallLogoEmblem />
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif text-[#2F3E2F] mb-2">
          Saina Essentials
        </h1>

        <p className="text-base sm:text-lg text-gray-600 font-serif mb-4">
          Clean. Healing. Naturally Nourishing.
        </p>

        <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
          Keto-friendly &bull; Diabetic-conscious &bull; Hormone supportive &bull; Sugar-free &amp; Gluten-free options.
          From our best-selling infused hibiscus and menopause seed granola to pure teas, flours, natural oils and essential oil blends.
        </p>

        <button
          onClick={handleBrowseProducts}
          className="bg-[#2F3E2F] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
        >
          Browse Products
        </button>
      </section>

      {/* COVER FEATURED PRODUCTS */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <h2 className="text-xl font-serif text-[#2F3E2F] text-center mb-6">
          Featured Products
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product: any) => {
            const imageUrl = getImageUrl(product.image);
            return (
              <div
                key={`featured-${product.id}`}
                onClick={() => {
                  setActiveCategory("All");
                  handleBrowseProducts();
                }}
                className="bg-[#F3EEE6] border border-[#EDE6DC] rounded-xl p-3 cursor-pointer hover:shadow-md transition overflow-hidden"
              >
                {/* FIXED ASPECT CONTAINER PREVENTS OVERLAP */}
                <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-white">
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SHOP CATALOG */}
      <div ref={catalogRef} className="max-w-6xl mx-auto px-4 py-10 border-t border-[#EDE6DC]">
        <h2 className="text-2xl font-serif text-[#2F3E2F] mb-6">Shop All Products</h2>

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-[#2F3E2F] text-white"
                  : "bg-white border border-[#EDE6DC] text-[#2F3E2F] hover:bg-[#F3EEE6]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const currentStock = stock[product.id];
            const isOutOfStock = currentStock !== undefined && currentStock <= 0;
            const imageUrl = getImageUrl(product.image);

            return (
              <div key={product.id} className="bg-white rounded-2xl border border-[#EDE6DC] overflow-hidden flex flex-col">
                <div
                  className="relative w-full bg-[#F3EEE6] cursor-zoom-in"
                  style={{ aspectRatio: "1 / 1" }}
                  onClick={() => setZoomImage(imageUrl)}
                >
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-serif text-lg text-[#2F3E2F]">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 flex-1">{product.desc}</p>

                  {currentStock !== undefined && currentStock > 0 && currentStock < 10 && (
                    <p className="text-xs text-orange-600 mb-2">Only {currentStock} left</p>
                  )}

                  <select
                    className="w-full border rounded-lg px-3 py-2 text-sm mb-3"
                    value={selectedSizes[product.id] || product.sizes[0].label}
                    onChange={(e) => setSelectedSizes({ ...selectedSizes, [product.id]: e.target.value })}
                    disabled={isOutOfStock}
                  >
                    {product.sizes.map((s: any) => (
                      <option key={s.label} value={s.label}>
                        {s.label} — P {s.price}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => handleAdd(product)}
                    disabled={isOutOfStock}
                    className={`w-full py-2.5 rounded-lg text-sm font-medium ${
                      isOutOfStock
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-[#2F3E2F] text-white hover:bg-[#5C6B4E]"
                    }`}
                  >
                    {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ZOOM MODAL */}
      {zoomImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <div className="relative max-w-3xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setZoomImage(null)}
              className="absolute -top-10 right-0 text-white text-sm bg-black/50 px-3 py-1 rounded"
            >
              Close ✕
            </button>
            <img
              src={zoomImage}
              alt="Zoomed product"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </main>
  );
}