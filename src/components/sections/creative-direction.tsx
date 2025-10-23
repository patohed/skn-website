"use client";

import { motion } from "framer-motion";
import { Music, Mic, Video } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Proyectos Musicales",
    icon: Music,
    description: "Teorema, SR Bando, PepeFly y más",
    items: [
      "Teorema - Proyecto musical experimental",
      "SR Bando - Hip hop y trap latino",
      "PepeFly - Artista emergente urbano",
    ],
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=600&fit=crop",
  },
  {
    title: "Plantado Podcast",
    icon: Mic,
    description: "Lucas Espinoza - Conversaciones profundas",
    items: [
      "Entrevistas con artistas y creadores",
      "Behind the scenes y making of",
      "Episodios semanales de conversación",
    ],
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&h=600&fit=crop",
  },
  {
    title: "BackRoom on the Road",
    icon: Video,
    description: "Serie documental de viajes musicales",
    items: [
      "Rutas y experiencias audiovisuales",
      "Documentación de procesos creativos",
      "Producción audiovisual de alto nivel",
    ],
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
  },
];

export default function CreativeDirection() {
  return (
    <section id="creative" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Dirección Creativa
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Proyectos activos bajo nuestra dirección
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl overflow-hidden group hover:scale-105 transition-all duration-300 shadow-3d"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-6 h-6 text-white" />
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    </div>
                    <p className="text-gray-200 text-sm">{project.description}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {project.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gray-900 dark:text-white mt-1">•</span>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 w-full glass px-4 py-3 rounded-lg font-semibold text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white hover:text-black transition-all duration-300">
                    Ver más
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
