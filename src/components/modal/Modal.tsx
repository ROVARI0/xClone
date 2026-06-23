import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
}: ModalProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-opacity duration-700 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* backdrop */}
      <div
        className={`absolute inset-0 bg-white transition-all duration-700 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* content */}
      <div
        className={`z-10 w-full max-w-lg border-4 border-black bg-white shadow-[8px_8px_0px_0px_black] p-6 transform transition-all duration-700 ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b-4 border-black mb-4">
          <h2 className="py-2 text-black font-bold uppercase tracking-wide">
            {title}
          </h2>
          <button
            className="border-2 border-black p-1 font-bold text-black hover:bg-black hover:text-white transition shadow-[3px_3px_0px_0px_black]"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
