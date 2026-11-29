"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HiOutlineExternalLink, HiOutlineX } from "react-icons/hi";

type Payment = {
  id: number;
  status: string;
  amount: number;
  qr_image?: string;
  checkout_url?: string;
};

export function KHQRModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [amount, setAmount] = useState("5");
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!payment?.id || ["Paid", "Expired", "Failed", "UnderPaid"].includes(payment.status)) return;
    const timer = window.setInterval(async () => {
      try {
        const response = await fetch(`/api/khqrpay/status?id=${payment.id}`, { cache: "no-store" });
        const data = await response.json();
        if (data.payment) setPayment(data.payment);
      } catch {
        // Keep the existing payment visible; the next poll can recover.
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [payment]);

  const createPayment = async () => {
    setLoading(true);
    setError("");
    setPayment(null);
    try {
      const response = await fetch("/api/khqrpay/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error_text || "Could not create the payment.");
        return;
      }
      setPayment(data);
    } catch {
      setError("Could not connect to KHQRPay.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    isOpen ? (
      <div className="fixed inset-0 z-[100] grid place-items-end bg-black/70 p-0 backdrop-blur-sm md:place-items-center md:p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="khqr-title" className="max-h-[92dvh] w-full overflow-y-auto bg-[#111214] p-5 text-[#f1eee6] shadow-2xl md:max-w-md md:p-7">
          <header className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="text-xs font-bold text-[#ff5538]">KHQRPay · USD</p>
              <h2 id="khqr-title" className="mt-2 text-3xl font-bold tracking-[-0.05em]">Support my work</h2>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close payment" className="tap-target grid place-items-center border border-white/15 text-lg"><HiOutlineX /></button>
          </header>

          {!payment ? (
            <div className="mt-6">
              <label className="block text-sm font-bold" htmlFor="khqr-amount">Amount</label>
              <div className="mt-2 flex border border-white/20">
                <span className="grid min-h-12 place-items-center border-r border-white/20 px-4 font-bold">$</span>
                <input id="khqr-amount" type="number" min="0.01" max="10000" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} className="min-h-12 w-full bg-transparent px-4 text-lg outline-none" />
              </div>
              {error ? <p role="alert" className="mt-4 border-l-2 border-[#ff5538] pl-3 text-sm text-red-300">{error}</p> : null}
              <button type="button" onClick={createPayment} disabled={loading} className="mt-5 min-h-12 w-full bg-[#ff5538] text-sm font-bold text-white disabled:opacity-60">
                {loading ? "Creating KHQR…" : "Create payment"}
              </button>
            </div>
          ) : (
            <div className="mt-6">
              <div className="grid place-items-center border border-white/15 bg-white p-3">
                {payment.qr_image ? <img src={payment.qr_image} alt={`KHQR payment for ${payment.amount} USD`} className="aspect-square w-full max-w-[300px]" /> : null}
              </div>
              <div className="mt-4 flex items-center justify-between border-y border-white/15 py-3 text-sm">
                <span className="text-zinc-400">{payment.status}</span>
                <strong>${Number(payment.amount).toFixed(2)} USD</strong>
              </div>
              {payment.status === "Paid" ? <p className="mt-4 text-emerald-300">Payment confirmed. Thank you.</p> : null}
              {payment.status === "UnderPaid" ? <p className="mt-4 text-amber-300">Payment arrived, but the amount was different. Check it manually.</p> : null}
              {payment.checkout_url ? <a href={payment.checkout_url} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 items-center justify-center gap-2 border border-white/20 text-sm font-bold">Open hosted checkout <HiOutlineExternalLink /></a> : null}
              {["Expired", "Failed"].includes(payment.status) ? <button type="button" onClick={() => setPayment(null)} className="mt-4 min-h-12 w-full bg-[#ff5538] text-sm font-bold">Create a new QR</button> : null}
            </div>
          )}
        </section>
      </div>
    ) : null,
    document.body,
  );
}
