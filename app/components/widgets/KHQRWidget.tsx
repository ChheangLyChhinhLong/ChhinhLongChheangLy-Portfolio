"use client";

import { useCallback, useState } from "react";
import { HiOutlineQrcode } from "react-icons/hi";
import { KHQRModal } from "@/app/components/shared/KHQRModal";

export default function KHQRWidget({ compact = false }: { compact?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`inline-flex items-center gap-2 border border-[#171717] font-bold transition hover:-translate-y-1 hover:bg-[#dbe7ff] dark:border-[#f1eee6] dark:hover:text-[#171717] ${compact ? "min-h-12 px-4 text-sm" : "min-h-14 px-5"}`}
      >
        <HiOutlineQrcode aria-hidden="true" />
        Support via KHQR
      </button>
      <KHQRModal isOpen={isOpen} onClose={closeModal} />
    </>
  );
}
