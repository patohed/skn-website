"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Users, Video } from "lucide-react";

const courses = [
  {
    title: "Dirección Creativa 101",
    description: "Fundamentos de dirección creativa para proyectos audiovisuales",
    duration: "8 semanas",
    level: "Principiante",
    icon: BookOpen,
    features: [
      "Video lecciones semanales",
      "Material descargable",
      "Proyectos prácticos",
      "Certificado final",
    ],
  },
  {
    title: "Producción Musical Visual",
    description: "Aprende a crear contenido visual para proyectos musicales",
    duration: "6 semanas",
    level: "Intermedio",
    icon: Video,
    features: [
      "Técnicas de videoclip",
      "Dirección de arte",
      "Postproducción avanzada",
      "Portfolio final",
    ],
  },
  {
    title: "Branding para Artistas",
    description: "Construye una identidad visual sólida para tu marca",
    duration: "4 semanas",
    level: "Todos los niveles",
    icon: GraduationCap,
    features: [
      "Identidad visual",
      "Estrategia de marca",
      "Diseño aplicado",
      "Caso de estudio real",
    ],
  },
];

const mentorship = {
  title: "Asesorías Creativas 1:1",
  description: "Sesiones personalizadas para impulsar tu carrera creativa",
  features: [
    "Análisis profundo de tu proyecto",
    "Estrategia personalizada",
    "Feedback profesional directo",
    "Networking y conexiones",
    "Seguimiento continuo",
  ],
};

export default function Courses() {
  return (
    <section id="courses" className="py-24 relative">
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
              Cursos & Mentorship
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Formación profesional y asesoría personalizada
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-3d"
              >
                <div className="p-3 rounded-full bg-gray-900 text-white dark:bg-white dark:text-black w-fit mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{course.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{course.description}</p>
                <div className="flex gap-4 mb-6 text-sm">
                  <span className="glass px-3 py-1 rounded-full text-gray-900 dark:text-white">
                    {course.duration}
                  </span>
                  <span className="glass px-3 py-1 rounded-full text-gray-900 dark:text-white">
                    {course.level}
                  </span>
                </div>
                <ul className="space-y-2 mb-6">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-gray-900 dark:text-white">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full glass px-4 py-3 rounded-lg font-semibold text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white hover:text-black transition-all duration-300">
                  Más información
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Mentorship Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gray-400/30 dark:bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-full bg-gray-900 text-white dark:bg-white dark:text-black">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{mentorship.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{mentorship.description}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Incluye:</h4>
                <ul className="space-y-3">
                  {mentorship.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-gray-900 dark:text-white text-xl">•</span>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center">
                <div className="glass rounded-xl p-6 mb-4">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    $150/hora
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Paquetes disponibles con descuento
                  </p>
                </div>
                <button className="bg-gray-900 text-white dark:bg-white dark:text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-3d hover:bg-gray-800 dark:hover:bg-gray-200">
                  Agendar Sesión
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Registration Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 mt-12"
        >
          <h3 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
            Inscríbete para recibir información
          </h3>
          <form className="max-w-2xl mx-auto space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nombre"
                className="glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white bg-transparent text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <input
                type="email"
                placeholder="Email"
                className="glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white bg-transparent text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
            </div>
            <select className="w-full glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white bg-transparent text-gray-900 dark:text-white">
              <option className="bg-white dark:bg-gray-900">Selecciona tu interés</option>
              <option className="bg-white dark:bg-gray-900">Cursos</option>
              <option className="bg-white dark:bg-gray-900">Asesorías 1:1</option>
              <option className="bg-white dark:bg-gray-900">Ambos</option>
            </select>
            <textarea
              placeholder="Cuéntanos sobre tu proyecto..."
              rows={4}
              className="w-full glass px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white bg-transparent text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-gray-900 text-white dark:bg-white dark:text-black px-8 py-4 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-3d hover:bg-gray-800 dark:hover:bg-gray-200"
            >
              Enviar Solicitud
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
