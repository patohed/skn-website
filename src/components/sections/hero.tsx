"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          {/* Graffiti urbano - Arte callejero */}
          <source
            src="https://videos.pexels.com/video-files/2795750/2795750-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
          {/* Fallback: Ciudad nocturna */}
          <source
            src="https://videos.pexels.com/video-files/2022395/2022395-uhd_2560_1440_24fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay for day/night theme support */}
        <div className="absolute inset-0 bg-white/40 dark:bg-black/60 backdrop-blur-[2px] transition-colors duration-500"></div>
        
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80 dark:to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 dark:from-black/30 dark:via-transparent dark:to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="space-y-8"
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-8xl md:text-9xl lg:text-[12rem] font-bold mb-4"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                ease: [0.4, 0.0, 0.2, 1],
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <span className="bg-gradient-to-r from-gray-900 via-black to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent drop-shadow-2xl">
                SKN®️
              </span>
            </motion.h1>
          </motion.div>

          {/* Manifiesto */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="glass rounded-2xl p-8 md:p-12 max-w-4xl mx-auto backdrop-blur-md"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-7 h-7 text-gray-500 dark:text-gray-400 animate-pulse" />
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
                Ecosistema Creativo Premium
              </h2>
              <Sparkles className="w-7 h-7 text-gray-500 dark:text-gray-400 animate-pulse" />
            </div>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed">
              Dirección creativa, producción audiovisual y branding de alto impacto
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6"
          >
            <Link
              href="/portfolio"
              className="glass px-8 py-4 rounded-full font-semibold text-gray-900 dark:text-white hover:scale-105 transition-all duration-300 shadow-glass-lg hover:bg-gray-200 dark:hover:bg-white/10 backdrop-blur-md"
            >
              Ver Portafolio
            </Link>
            <Link
              href="/creative-direction"
              className="bg-gray-900 text-white dark:bg-white dark:text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-3d hover:bg-gray-800 dark:hover:bg-gray-200"
            >
              Dirección Creativa
            </Link>
          </motion.div>

          {/* Language selector */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex justify-center gap-4 mt-8"
          >
            <button className="glass px-5 py-2.5 rounded-full text-sm font-semibold text-gray-900 dark:text-white hover:scale-105 transition-all hover:bg-gray-200 dark:hover:bg-white/10 backdrop-blur-md">
              🇪🇸 ES
            </button>
            <button className="glass px-5 py-2.5 rounded-full text-sm font-semibold text-gray-700 dark:text-gray-400 hover:scale-105 transition-all opacity-60 hover:opacity-100 backdrop-blur-md">
              🇬🇧 EN
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="glass p-3 rounded-full backdrop-blur-md">
            <ArrowDown className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
