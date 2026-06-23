"use client";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import {
  Home,
  Search,
  Heart,
  User,
  Plus,
  LucideIcon,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useModalStore } from "@/store/useModalStore";
import { authClient } from "@/lib/auth-client"; // import your client

type NavItem =
  | { href: string; icon: LucideIcon; isAction?: false }
  | { icon: LucideIcon; isAction: true };

export const navItems: NavItem[] = [
  { href: "/feed", icon: Home },
  { href: "/search", icon: Search },
  { icon: Plus, isAction: true }, // middle button
  { href: "/favorites", icon: Heart },
  { href: "/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { openCreatePost } = useModalStore();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await authClient.signOut(); // clears session
      router.push("/login"); // manually redirect
    } catch (error) {
      console.error("LOGOUT_ERROR", error);
    }
  };
  return (
    <aside className="m-3 hidden md:flex items-center justify-between flex-col fixed z-50 top-0 left-0 h-screen bg-white ">
      <Logo />

      {/* Navigation */}
      <div className="flex flex-col gap-4">
        {navItems.map((item, index) => {
          const Icon = item.icon;

          if (item.isAction) {
            return (
              <button
                onClick={openCreatePost}
                key={index}
                className="p-4 bg-black text-white rounded-md border-2 border-black hover:bg-white hover:text-black transition font-bold"
              >
                <Icon size={30} />
              </button>
            );
          }

          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={index}>
              <div
                className={`p-4 rounded-md border-2 border-black transition font-bold ${
                  isActive
                    ? "bg-black text-white" // active: inverted block
                    : "bg-white text-black hover:bg-black hover:text-white" // inactive: white block, hover flips
                }`}
              >
                <Icon size={30} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Logout button */}
      <button
        onClick={handleLogout}
        className="mb-6 p-4 rounded-md border-2 border-black bg-white text-black hover:bg-black hover:text-white transition font-bold"
      >
        <LogOut size={30} />
      </button>
    </aside>
  );
}
