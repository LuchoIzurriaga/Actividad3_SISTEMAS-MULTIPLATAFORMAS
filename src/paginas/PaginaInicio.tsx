import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function PaginaInicio() {
  const variantesContenedor = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const variantesElemento = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#FDFCFB] overflow-hidden flex flex-col justify-between">
      {/* Patrón decorativo de fondo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e150_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e150_1px,transparent_1px)] bg-[size:32px_32px]" />

      <main className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24 flex-grow flex flex-col justify-center">
        <motion.div
          variants={variantesContenedor}
          initial="hidden"
          animate="visible"
          className="text-center space-y-8 max-w-3xl mx-auto"
        >
          {/* Título */}
          <motion.h1 
            variants={variantesElemento} 
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#1A1A1A] leading-tight"
          >
            Actividad 3: <span className="italic font-normal">Aplicación para blog</span>
          </motion.h1>

          {/* Descripción */}
          <motion.p 
            variants={variantesElemento} 
            className="text-sm sm:text-base text-[#555550] leading-relaxed max-w-xl mx-auto font-light"
          >
            Bienvenido a la aplicación web de la Actividad 3 de la materia sistemas multiplataforma
          </motion.p>

          {/* Llamada a la acción */}
          <motion.div variants={variantesElemento} className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/blog"
              className="group inline-flex items-center space-x-2 px-8 py-4 bg-[#2D302D] hover:bg-black text-white text-xs uppercase tracking-widest font-bold transition-all"
            >
              <span>Ingresar al Sitio Web</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}

