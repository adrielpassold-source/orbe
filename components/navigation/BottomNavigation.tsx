"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  PlusCircle,
  History,
  Settings,
} from "lucide-react";

export default function BottomNavigation() {
  const pathname = usePathname();

  const itens = [
    {
      href: "/",
      label: "Home",
      icon: House,
    },
    {
      href: "/novo",
      label: "Novo",
      icon: PlusCircle,
    },
    {
      href: "/historico",
      label: "Histórico",
      icon: History,
    },
    {
      href: "/configuracoes",
      label: "Config.",
      icon: Settings,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white">
      <div className="mx-auto flex max-w-md justify-around py-3">
        {itens.map((item) => {
          const Icon = item.icon;

          const ativo =
            pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-xs ${
                ativo
                  ? "text-[#234E70] font-semibold"
                  : "text-gray-500"
              }`}
            >
              <Icon size={22} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}