"use client";

import { motion } from "framer-motion";
import CreativeDirection from "@/components/sections/creative-direction";

export default function CreativeDirectionPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24"
    >
      <CreativeDirection />
    </motion.main>
  );
}
