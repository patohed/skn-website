"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Inicio", href: "/" },
    { name: "Portafolio", href: "/portfolio" },
    { name: "Dirección Creativa", href: "/creative-direction" },
    { name: "Suscripción", href: "/subscription" },
    { name: "Cursos", href: "/courses" },
  ];

  return (
    <>
      {/* Logo - Top Left */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/" className="text-3xl font-bold">
          <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            SKN®️
          </span>
        </Link>
      </div>

      {/* CTA Buttons & Theme Toggle - Top Center */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3">
        <Link
          href="/portfolio"
          className="glass px-4 py-2 rounded-full text-sm font-semibold text-gray-900 dark:text-white hover:scale-105 transition-all duration-300 hover:bg-gray-200 dark:hover:bg-white/10 backdrop-blur-md border border-gray-800/40 dark:border-slate-200/20"
        >
          Ver Portfolio
        </Link>
        <Link
          href="/creative-direction"
          className="bg-gray-900 text-white dark:bg-white dark:text-black px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Dirección Creativa
        </Link>
        <ThemeToggle />
      </div>

      {/* Floating Navbar - Bottom Center (like pmdevop.com) */}
      <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="hidden md:flex items-center justify-center gap-2 px-6 py-3 dark:bg-black/20 bg-white/20 backdrop-blur-md rounded-full border border-gray-800/40 dark:border-slate-200/20 shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`relative px-4 py-2 rounded-full transition-all duration-300 text-sm font-medium
                ${
                  pathname === item.href
                    ? "text-gray-900 dark:text-white scale-105"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                }
              `}
            >
              {pathname === item.href && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-slate-200/50 dark:bg-slate-800/50 rounded-full -z-10"
                  transition={{ type: "spring", duration: 0.6 }}
                />
              )}
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center justify-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="glass p-3 rounded-full text-gray-900 dark:text-white backdrop-blur-md border border-gray-800/40 dark:border-slate-200/20"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-40 md:hidden"
        >
          <div className="glass rounded-2xl p-4 backdrop-blur-md border border-gray-800/40 dark:border-slate-200/20 shadow-lg min-w-[200px]">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    pathname === item.href
                      ? "bg-gray-900 text-white dark:bg-white dark:text-black"
                      : "text-gray-700 dark:text-gray-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}


    </>
  );
}
