"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = ["Todos", "Videoclips", "Branding", "Producción", "Campañas"];

const projects = [
  {
    id: 1,
    title: "Teorema - Visual Identity",
    category: "Branding",
    client: "Teorema",
    role: "Dirección Creativa & Branding",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    description: "Desarrollo completo de identidad visual para proyecto musical Teorema",
  },
  {
    id: 2,
    title: "SR Bando - Videoclip",
    category: "Videoclips",
    client: "SR Bando",
    role: "Producción & Dirección",
    image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=800&h=600&fit=crop",
    description: "Producción audiovisual completa para lanzamiento musical",
  },
  {
    id: 3,
    title: "PepeFly - Campaña Artística",
    category: "Campañas",
    client: "PepeFly",
    role: "Dirección Creativa",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop",
    description: "Campaña de lanzamiento y contenido visual para artista emergente",
  },
  {
    id: 4,
    title: "BackRoom - Producción",
    category: "Producción",
    client: "BackRoom on the Road",
    role: "Producción Audiovisual",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop",
    description: "Serie audiovisual documental de viajes musicales",
  },
  {
    id: 5,
    title: "Plantado Podcast - Branding",
    category: "Branding",
    client: "Lucas Espinoza",
    role: "Branding & Diseño",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=600&fit=crop",
    description: "Identidad visual completa para podcast de conversación",
  },
  {
    id: 6,
    title: "Urban Sessions - Videoclip",
    category: "Videoclips",
    client: "Varios Artistas",
    role: "Dirección & Producción",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
    description: "Serie de sesiones urbanas con artistas locales",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 relative">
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
              Portafolio
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Trabajos destacados y proyectos creativos
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400 self-center" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`glass px-6 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gray-900 text-white dark:bg-white dark:text-black shadow-glass-lg scale-105"
                  : "hover:scale-105 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer hover:scale-105 transition-all duration-300 shadow-3d"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white" />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="glass px-3 py-1 rounded-full text-xs">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    <span className="text-gray-900 dark:text-white font-semibold">Cliente:</span>{" "}
                    {project.client}
                  </p>
                  <p>
                    <span className="text-gray-900 dark:text-white font-semibold">Rol:</span> {project.role}
                  </p>
                </div>
                {hoveredProject === project.id && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 text-sm text-gray-300"
                  >
                    {project.description}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
