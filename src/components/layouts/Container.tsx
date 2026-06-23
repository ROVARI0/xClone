"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface ContainerLayoutProps {
  children: React.ReactNode;
  title: string;
  showBackButton?: boolean;
}

export default function Container({
  showBackButton = false,
  title,
  children,
}: ContainerLayoutProps) {
  const router = useRouter();
  return (
    <section className="flex justify-center mb-15">
      <div className="bg-white border-4 border-black p-6 rounded-none w-full max-w-xl mx-2 shadow-[6px_6px_0px_0px_black]">
        <header className="fixed top-0 left-0 w-full h-14 bg-white  flex gap-4 items-center justify-center z-50">
          {showBackButton && (
            <button
              onClick={() => router.back()}
              className="text-black hover:bg-black hover:text-white border-2 border-black px-2 py-1 transition font-bold"
            >
              <ArrowLeft size={22} />
            </button>
          )}
          <h2 className="text-lg font-bold text-black uppercase tracking-wide">
            {title}
          </h2>
        </header>
        <div className="mt-16 text-black font-bold">{children}</div>
      </div>
    </section>
  );
}
