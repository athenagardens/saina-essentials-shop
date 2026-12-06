"use client";

import Link from "next/link";
import { useCart } from "../components/CartContext";

function TinyLogoMark({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
        maxWidth: `${size}px`,
        maxHeight: `${size}px`,
        flexShrink: 0,
        display: "inline-block",
      }}
      aria-hidden="true"
    >
      <path d="M12 3L19 12L12 21L5 12L12 3Z" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems } =
    useCart();

  const subtotal = items.reduce(
    (sum: number, item: any) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const getImageUrl = (filename?: string) =>
    filename
      ? `https://raw.githubusercontent.com/athenagardens/Saina-Naturals/main/assets/${filename}`
      : "";

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2A2A2A]">
      <header className="bg-[#F3EEE6] border-b border-[#EDE6DC] sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TinyLogoMark size={14} />
            <div className="flex flex-col leading-tight">
              <span className="font-serif text-base font-medium text-[#2F3E2F]">
                Saina Essentials
              </span>
              <span className="text-[11px] text-[#5C6B4E]">
                Athena Gardens, Notwane
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="text-sm text-[#2F3E2F] hover:underline font-medium"
          >
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-serif text-[#2F3E2F]">
            Your Cart ({totalItems})
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-red-700 hover:underline cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EDE6DC] p-10 text-center">
            <p className="font-serif text-xl text-[#2F3E2F] mb-2">
              Your cart is currently empty.
            </p>
            <p className="text-sm text-gray-600 mb-6">
              Explore our teas, seed granolas, sugar-free cookies, infused
              honeys, and oils.
            </p>
            <Link
              href="/"
              className="inline-block bg-[#2F3E2F] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item: any) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-white rounded-2xl border border-[#EDE6DC] p-4 flex items-center gap-4 overflow-hidden"
                >
                  {item.image && (
                    <div className="w-20 h-20 rounded-xl bg-[#F3EEE6] overflow-hidden shrink-0">
                      <img
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <h2 className="font-serif text-lg text-[#2F3E2F] truncate">
                      {item.name}
                    </h2>
                    <p className="text-xs text-gray-500 mb-1">{item.size}</p>
                    <p className="text-sm font-medium text-[#A65D3F]">
                      P {item.price} each
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.size, item.quantity - 1)
                      }
                      className="w-8 h-8 rounded-lg border border-[#EDE6DC] bg-[#FAF8F5] text-[#2F3E2F] font-medium cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.size, item.quantity + 1)
                      }
                      className="w-8 h-8 rounded-lg border border-[#EDE6DC] bg-[#FAF8F5] text-[#2F3E2F] font-medium cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right shrink-0 w-20">
                    <p className="font-medium text-sm text-[#2F3E2F]">
                      P {item.price * item.quantity}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-xs text-red-600 hover:underline mt-1 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-[#EDE6DC] p-6 h-fit">
              <h2 className="font-serif text-xl text-[#2F3E2F] mb-4">
                Order Summary
              </h2>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Items ({totalItems})</span>
                <span>P {subtotal}</span>
              </div>
              <div className="border-t border-[#EDE6DC] pt-3 mt-3 flex justify-between font-medium text-base text-[#2F3E2F]">
                <span>Subtotal</span>
                <span>P {subtotal}</span>
              </div>

              <Link
                href="/checkout"
                className="mt-5 block w-full text-center bg-[#2F3E2F] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
              >
                Proceed to Checkout
              </Link>

              <p className="text-xs text-[#5C6B4E] mt-4 leading-relaxed">
                Collection at Athena Gardens, Notwane · Orange Money / MyZaka ·
                Absa Bank Transfer
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}