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
  const [deliveryOption, setDeliveryOption] = useState("Collection at Athena Gardens, Notwane");
  const [paymentOption, setPaymentOption] = useState("Orange Money / MyZaka");
  const [orderNotes, setOrderNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const lineItems = (items as CheckoutLineItem[]) || [];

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
              className="inline-block bg-[#2F3E2F] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#5C6B4E]