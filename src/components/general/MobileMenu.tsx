"use client";

import { usePathname } from "next/navigation";
import { navItems } from "./Sidebar";
import Link from "next/link";
import { useModalStore } from "@/store/useModalStore";

export default function MobileMenu() {
  const pathname = usePathname();
    const { openCreatePost } = useModalStore();
  
  return (
    <nav className="fixed bottom-0 left-0 w-full h-16 bg-white border-t-4 border-black flex items-center justify-around md:hidden">
      {navItems.map((item, index) => {
        const Icon = item.icon;

        if (item.isAction) {
          return (
            <button
            onClick={openCreatePost}
              key={index}
              className="px-4 py-2 bg-black text-white rounded-md border-2 border-black hover:bg-white hover:text-black transition font-bold"
            >
              <Icon size={26} />
            </button>
          );
        }

        const isActive = pathname === item.href;
        return (
          <Link key={index} href={item.href!}>
            <div
              className={`p-2 rounded-md border-2 border-black transition font-bold ${
                isActive
                  ? "bg-black text-white" // active: inverted block
                  : "bg-white text-black hover:bg-black hover:text-white" // inactive: white block, hover flips
              }`}
            >
              <Icon size={26} />
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
