"use client";

import { motion } from "framer-motion";
import { Check, Mail, MessageCircle, Zap } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Asesoría",
    description: "Consultoría personalizada para tu proyecto",
    price: "Desde $99",
    features: [
      "Sesión 1:1 de consultoría",
      "Análisis de proyecto actual",
      "Recomendaciones estratégicas",
      "Soporte por email",
    ],
    icon: MessageCircle,
    highlight: false,
  },
  {
    name: "Taller Creativo",
    description: "Formación intensiva en dirección creativa",
    price: "Desde $299",
    features: [
      "Workshops semanales en grupo",
      "Acceso a recursos exclusivos",
      "Feedback personalizado",
      "Comunidad privada",
      "Certificado de finalización",
    ],
    icon: Zap,
    highlight: true,
  },
  {
    name: "Full Creative",
    description: "Servicio completo de producción",
    price: "Personalizado",
    features: [
      "Dirección creativa completa",
      "Producción audiovisual",
      "Branding & identidad visual",
      "Estrategia de contenido",
      "Soporte continuo",
      "Revisiones ilimitadas",
    ],
    icon: Check,
    highlight: false,
  },
];

export default function Subscription() {
  return (
    <section id="subscription" className="py-24 relative">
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
              Suscripción
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Elige el plan perfecto para tu proyecto
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass rounded-2xl p-8 ${
                  plan.highlight
                    ? "ring-2 ring-gray-900 dark:ring-white scale-105 shadow-glass-lg"
                    : "hover:scale-105"
                } transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-full bg-gray-900 text-white dark:bg-white dark:text-black">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                    {plan.highlight && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">Más popular</span>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>
                <div className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
                  {plan.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    plan.highlight
                      ? "bg-gray-900 text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
                      : "glass text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white hover:text-black"
                  }`}
                >
                  Elegir plan
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            ¿Listo para comenzar tu proyecto?
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Contáctanos directamente para discutir tu visión creativa
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:contact@skn-creative.com"
              className="glass px-8 py-4 rounded-full font-semibold text-gray-900 dark:text-white hover:scale-105 transition-all duration-300 flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-white/10"
            >
              <Mail className="w-5 h-5" />
              Enviar Email
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white dark:bg-white dark:text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-3d hover:bg-gray-800 dark:hover:bg-gray-200"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Business
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
