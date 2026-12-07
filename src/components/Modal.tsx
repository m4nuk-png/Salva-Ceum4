"use client";
import { X } from "lucide-react";

export default function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-jet/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-pop relative w-full max-w-md overflow-hidden rounded-[26px] border border-white/12 bg-carbon p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[80%] -translate-x-1/2 blob opacity-30" />
        <div className="relative">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold">{title}</h3>
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="flex h-8 w-8 items-center justify-center rounded-full text-ash transition-colors hover:bg-white/10 hover:text-soft"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
