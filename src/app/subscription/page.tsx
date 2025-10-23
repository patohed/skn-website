"use client";

import { motion } from "framer-motion";
import Subscription from "@/components/sections/subscription";

export default function SubscriptionPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24"
    >
      <Subscription />
    </motion.main>
  );
}
