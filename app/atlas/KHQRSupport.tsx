"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { BiCheckCircle, BiLinkExternal, BiQr, BiX } from "react-icons/bi";

type Payment = {
  id: string | number;
  status: string;
  amount: number;
  qr_image?: string;
  checkout_url?: string;
};

function isFinal(status: string) {
  return ["Paid", "Expired", "Failed", "UnderPaid"].includes(status);
}

export default function KHQRSupport() {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("5");
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState("");
  const [checkingError, setCheckingError] = useState("");
  const [loading, setLoading] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const dialog = closeRef.current?.closest<HTMLElement>("[role=dialog]");
      if (!dialog) return;
      const items = dialog.querySelectorAll<HTMLElement>(
        "button:not([disabled]), input:not([disabled]), a[href]",
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [close, open]);

  useEffect(() => {
    if (!payment || isFinal(payment.status)) return;
    const timer = window.setInterval(() => {
      void fetch(`/api/khqrpay/status?id=${encodeURIComponent(payment.id)}`, {
        cache: "no-store",
      })
        .then(async (response) => {
          const result = (await response.json()) as {
            payment?: Payment;
            error_text?: string;
          };
          if (!response.ok) throw new Error(result.error_text || "Could not check the payment status.");
          if (result.payment) setPayment(result.payment);
          setCheckingError("");
        })
        .catch((pollError: unknown) => {
          setCheckingError(
            pollError instanceof Error
              ? pollError.message
              : "Could not check the payment status.",
          );
        });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [payment]);

  async function createPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setPayment(null);
    try {
      const response = await fetch("/api/khqrpay/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const result = (await response.json()) as Payment & {
        ok?: boolean;
        error_text?: string;
      };
      if (!response.ok || !result.ok) {
        throw new Error(result.error_text || "Could not create the payment.");
      }
      setPayment(result);
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Could not connect to KHQRPay.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="atlas-button atlas-button--citron"
        onClick={() => setOpen(true)}
      >
        <BiQr aria-hidden="true" />
        Support via KHQR
      </button>
      {open ? (
        <div
          className="atlas-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <section
            className="atlas-dialog-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="khqr-dialog-title"
          >
            <header className="flex items-start justify-between gap-5 border-b border-[var(--atlas-line)] pb-5">
              <div>
                <p className="atlas-kicker">Direct support / USD</p>
                <h2 id="khqr-dialog-title" className="atlas-display mt-2 text-4xl">
                  Back the next build.
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--atlas-line)] text-xl"
                aria-label="Close payment dialog"
              >
                <BiX />
              </button>
            </header>

            {!payment ? (
              <form onSubmit={createPayment} className="mt-6">
                <label htmlFor="support-amount" className="text-sm font-bold">
                  Choose an amount
                </label>
                <div className="mt-2 flex items-center rounded-xl border border-[var(--atlas-line)] bg-[var(--atlas-canvas)]">
                  <span className="border-r border-[var(--atlas-line)] px-4 py-3 font-bold">$</span>
                  <input
                    id="support-amount"
                    className="min-h-12 w-full bg-transparent px-4 text-lg outline-none"
                    type="number"
                    min="0.01"
                    max="10000"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                  />
                </div>
                {error ? <p className="mt-3 text-sm text-[var(--atlas-coral)]" role="alert">{error}</p> : null}
                <button
                  type="submit"
                  disabled={loading}
                  className="atlas-button atlas-button--citron mt-5 w-full disabled:cursor-wait disabled:opacity-60"
                >
                  {loading ? "Preparing QR…" : "Create payment QR"}
                </button>
              </form>
            ) : (
              <div className="mt-6">
                <div className="grid min-h-64 place-items-center bg-white p-3">
                  {payment.qr_image ? (
                    <img
                      src={payment.qr_image}
                      alt={`Payment QR for $${Number(payment.amount).toFixed(2)} USD`}
                      className="aspect-square w-full max-w-[320px] object-contain"
                    />
                  ) : (
                    <p className="p-8 text-center text-sm text-slate-600">The payment provider did not return a QR image.</p>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between border-y border-[var(--atlas-line)] py-3 text-sm">
                  <span className="text-[var(--atlas-muted)]">{payment.status}</span>
                  <strong>${Number(payment.amount).toFixed(2)} USD</strong>
                </div>
                {payment.status === "Paid" ? (
                  <p className="mt-4 flex items-center gap-2 text-sm text-[var(--atlas-river)]" role="status">
                    <BiCheckCircle /> Payment confirmed. Thank you.
                  </p>
                ) : null}
                {payment.status === "UnderPaid" ? (
                  <p className="mt-4 text-sm text-[var(--atlas-coral)]" role="status">
                    Payment received with a different amount. Please check it manually.
                  </p>
                ) : null}
                {!isFinal(payment.status) ? (
                  <p className="mt-4 atlas-mono text-[10px] text-[var(--atlas-muted)]" role="status">
                    Waiting for confirmation. This view checks automatically.
                  </p>
                ) : null}
                {checkingError ? <p className="mt-2 text-xs text-[var(--atlas-coral)]" role="status">{checkingError}</p> : null}
                {payment.checkout_url ? (
                  <a
                    href={payment.checkout_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="atlas-button mt-4 w-full"
                  >
                    Open hosted checkout <BiLinkExternal />
                  </a>
                ) : null}
                {["Expired", "Failed"].includes(payment.status) ? (
                  <button type="button" onClick={() => setPayment(null)} className="atlas-button atlas-button--citron mt-4 w-full">
                    Make a new QR
                  </button>
                ) : null}
              </div>
            )}
          </section>
        </div>
      ) : null}
    </>
  );
}
