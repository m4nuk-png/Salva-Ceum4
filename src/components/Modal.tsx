"use client";
import { useEffect } from "react";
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
  // Esc fecha, e o fundo para de rolar enquanto o modal está aberto —
  // no celular, rolar a página por trás de um modal é desorientador.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    // Mobile: folha deslizante colada embaixo, rolável — um modal centralizado
    // fica com o botão de enviar fora da tela quando o teclado abre.
    // Desktop (sm+): volta a ser o cartão centralizado.
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto overscroll-contain bg-jet/80 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop relative max-h-[92dvh] w-full max-w-md overflow-y-auto scrollbar-slim rounded-t-[26px] border border-white/12 bg-carbon p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:max-h-[85dvh] sm:rounded-[26px] sm:p-6 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[80%] -translate-x-1/2 blob opacity-30" />
        <div className="relative">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold">{title}</h3>
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ash transition-colors hover:bg-white/10 hover:text-soft active:bg-white/15"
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
