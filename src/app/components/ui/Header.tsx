"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FlakeCakeLogo } from "@/app/icons/FlakeCakeLogo";

interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClasses = (href: string) =>
    pathname === href ? "lg:border-b lg:border-b-[#FCAC45] pb-3" : "pb-3";

  return (
    <header
      className={`w-full flex justify-between lg:flex-col items-center gap-7 py-3 px-5 ${className}`}
    >
      <Link href="/" className="pb-3 border-b border-[#FCAC45] w-[161px] lg:w-[215px]">
        <FlakeCakeLogo className="w-full h-full" />
      </Link>

      <div className="hidden lg:flex">
        <nav className="flex items-center gap-20 text-[18px] font-semibold">
          <Link className={getLinkClasses("/")} href="/">
            О нас
          </Link>
          <Link className={getLinkClasses("/torty")} href="/torty">
            ⁠Торты
          </Link>
          <Link className={getLinkClasses("/pirozhnoe")} href="/pirozhnoe">
            Пирожное
          </Link>
          <Link className={getLinkClasses("/tartaletki")} href="/tartaletki">
            Тарталетки
          </Link>
          <Link className={getLinkClasses("/vypechki")} href="/vypechki">
            Выпечки
          </Link>
        </nav>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-white z-40 p-6 flex flex-col gap-6 overflow-y-auto lg:hidden">
          <nav className="flex flex-col items-start lg:items-center gap-6 text-[26px]">
            <Link className={getLinkClasses("/")} href="/">
              О нас
            </Link>
            <Link className={getLinkClasses("/torty")} href="/torty">
              ⁠Торты
            </Link>
            <Link className={getLinkClasses("/pirozhnoe")} href="/pirozhnoe">
              Пирожное
            </Link>
            <Link className={getLinkClasses("/tartaletki")} href="/tartaletki">
              Тарталетки
            </Link>
            <Link className={getLinkClasses("/vypechki")} href="/vypechki">
              Выпечки
            </Link>
          </nav>
        </div>
      )}

      {/* Бургер-иконка для мобилки/планшета */}
      <div className="flex lg:hidden z-50 cursor-pointer">
        {isOpen ? (
          <X className="w-7 h-7 text-[#242424]" onClick={() => setIsOpen(false)} />
        ) : (
          <Menu className="w-7 h-7 text-[#242424]" onClick={() => setIsOpen(true)} />
        )}
      </div>
    </header>
  );
}
