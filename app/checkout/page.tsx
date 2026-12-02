"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartContext";

interface CheckoutLineItem {
  id: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
}

export default function CheckoutPage() {
  const { items, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [deliveryOption, setDeliveryOption] = useState(
    "Collection at Athena Gardens, Notwane"
  );
  const [paymentOption, setPaymentOption] = useState("Orange Money / MyZaka");
  const [orderNotes, setOrderNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const lineItems = Array.isArray(items)
    ? (items as CheckoutLineItem[])
    : [];

  const itemCount = lineItems.reduce(
    (acc, entry) => acc + (Number(entry.quantity) || 1),
    0
  );

  const orderTotal = lineItems.reduce(
    (acc, entry) =>
      acc + (Number(entry.price) || 0) * (Number(entry.quantity) || 1),
    0
  );

  const handleCheckoutSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (lineItems.length === 0) return;

    const summaryLines = lineItems.map(
      (entry) =>
        `- ${entry.name} (${entry.size}) x${entry.quantity} = P ${
          (Number(entry.price) || 0) * (Number(entry.quantity) || 1)
        }`
    );

    const textBody = [
      "Saina Essentials Order",
      "",
      ...summaryLines,
      "",
      `Items: ${itemCount}`,
      `Total: P ${orderTotal}`,
      `Customer: ${customerName || "-"}`,
      `Contact: ${phoneNumber || "-"}`,
      `Fulfillment: ${deliveryOption}`,
      `Payment: ${paymentOption}`,
      orderNotes ? `Notes: ${orderNotes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappHref = `https://wa.me/26774501880?text=${encodeURIComponent(
      textBody
    )}`;

    setSubmitted(true);
    clearCart();

    if (typeof window !== "undefined") {
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2A2A2A]">
      <header className="bg-[#F3EEE6] border-b border-[#EDE6DC] sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                width: "14px",
                height: "14px",
                minWidth: "14px",
                minHeight: "14px",
                maxWidth: "14px",
                maxHeight: "14px",
                flexShrink: 0,
                display: "inline-block",
              }}
              aria-hidden="true"
            >
              <path d="M12 3L19 12L12 21L5 12L12 3Z" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
            <span className="font-serif text-base font-medium text-[#2F3E2F]">
              Saina Essentials
            </span>
          </Link>

          <div className="flex items-center gap-4 text-sm font-medium text-[#2F3E2F]">
            <Link href="/cart" className="hover:underline">
              Cart
            </Link>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-serif text-[#2F3E2F] mb-6">Checkout</h1>

        {submitted ? (
          <div className="bg-white rounded-2xl border border-[#EDE6DC] p-8 text-center max-w-lg mx-auto">
            <h2 className="font-serif text-2xl text-[#2F3E2F] mb-2">
              Order Prepared
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Your order message has been prepared for WhatsApp (+267 7450 1880).
            </p>
            <Link
              href="/"
              className="inline-block bg-[#2F3E2F] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition"
            >
              Back to Shop
            </Link>
          </div>
        ) : lineItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EDE6DC] p-10 text-center">
            <p className="font-serif text-xl text-[#2F3E2F] mb-4">
              Your cart is empty.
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
            <form
              onSubmit={handleCheckoutSubmit}
              className="lg:col-span-2 bg-white rounded-2xl border border-[#EDE6DC] p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#2F3E2F] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-lg border border-[#DCD3C6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2A2A2A] focus:outline-none focus:border-[#2F3E2F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2F3E2F] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+267 7X XXX XXX"
                    className="w-full rounded-lg border border-[#DCD3C6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2A2A2A] focus:outline-none focus:border-[#2F3E2F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2F3E2F] mb-1">
                  Fulfillment
                </label>
                <select
                  value={deliveryOption}
                  onChange={(e) => setDeliveryOption(e.target.value)}
                  className="w-full rounded-lg border border-[#DCD3C6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2A2A2A] focus:outline-none focus:border-[#2F3E2F]"
                >
                  <option value="Collection at Athena Gardens, Notwane">
                    Collection at Athena Gardens, Notwane
                  </option>
                  <option value="Gaborone / Notwane Arrangement">
                    Gaborone / Notwane Arrangement
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2F3E2F] mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentOption}
                  onChange={(e) => setPaymentOption(e.target.value)}
                  className="w-full rounded-lg border border-[#DCD3C6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2A2A2A] focus:outline-none focus:border-[#2F3E2F]"
                >
                  <option value="Orange Money / MyZaka">
                    Orange Money / MyZaka
                  </option>
                  <option value="Absa Bank Transfer">Absa Bank Transfer</option>
                  <option value="Cash on Collection">Cash on Collection</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#2F3E2F] mb-1">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#DCD3C6] bg-[#FAF8F5] px-3 py-2 text-sm text-[#2A2A2A] focus:outline-none focus:border-[#2F3E2F]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2F3E2F] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#5C6B4E] transition cursor-pointer"
              >
                Send Order on WhatsApp (+267 7450 1880)
              </button>
            </form>

            <aside className="bg-white rounded-2xl border border-[#EDE6DC] p-6 h-fit">
              <h2 className="font-serif text-xl text-[#2F3E2F] mb-4">
                Summary
              </h2>

              <div className="space-y-3 border-b border-[#EDE6DC] pb-4 mb-4">
                {lineItems.map((entry) => (
                  <div
                    key={`${entry.id}-${entry.size}`}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#2F3E2F] truncate">
                        {entry.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.size} x {entry.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-[#2F3E2F] shrink-0">
                      P {(Number(entry.price) || 0) * (Number(entry.quantity) || 1)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>

              <div className="flex justify-between text-base font-medium text-[#2F3E2F] pt-2 border-t border-[#EDE6DC]">
                <span>Total</span>
                <span>P {orderTotal}</span>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}