"use client";

import { motion } from "framer-motion";
import Portfolio from "@/components/sections/portfolio";

export default function PortfolioPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24"
    >
      <Portfolio />
    </motion.main>
  );
}
