import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, PlusCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Encabezado() {
  const [estaAbierto, setEstaAbierto] = useState(false);
  const ubicacion = useLocation();

  const esEnlaceActivo = (ruta: string) => {
    if (ruta === "/") {
      return ubicacion.pathname === "/";
    }
    return ubicacion.pathname.startsWith(ruta);
  };

  const enlacesNavegacion = [
    { name: "Bienvenida", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FDFCFB]/90 backdrop-blur-md border-b border-[#E5E5E1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Logotipo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-sm sm:text-base font-serif uppercase tracking-widest font-bold text-[#2D302D] group-hover:text-black transition-colors">
              Actividad 3: Aplicación para blog<span className="text-[#B58E58]">.</span>
            </span>
          </Link>

          {/* Navegación para Escritorio */}
          <nav className="hidden md:flex space-x-8 items-center">
            {enlacesNavegacion.map((enlace) => (
              <Link
                key={enlace.path}
                to={enlace.path}
                className={`text-[11px] uppercase tracking-[0.15em] font-medium transition-all py-1 border-b ${
                  esEnlaceActivo(enlace.path)
                    ? "text-[#1A1A1A] border-[#1A1A1A] font-semibold"
                    : "text-[#6B6B66] border-transparent hover:text-[#1A1A1A] hover:border-[#1A1A1A]"
                }`}
              >
                {enlace.name}
              </Link>
            ))}

            <Link
              to="/blog?create=true"
              className="ml-4 inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-widest border border-[#1A1A1A] px-5 py-2 hover:bg-[#1A1A1A] hover:text-white transition-all font-semibold"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Nueva Publicación</span>
            </Link>
          </nav>

          {/* Botón de menú móvil */}
          <div className="md:hidden">
            <button
              onClick={() => setEstaAbierto(!estaAbierto)}
              className="p-2 text-[#1A1A1A] hover:text-[#B58E58] focus:outline-none"
              aria-label="Alternar Menú"
            >
              {estaAbierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil con AnimatePresence */}
      <AnimatePresence>
        {estaAbierto && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#E5E5E1] bg-[#FDFCFB]"
          >
            <div className="px-6 pt-2 pb-6 space-y-2">
              {enlacesNavegacion.map((enlace) => (
                <Link
                  key={enlace.path}
                  to={enlace.path}
                  onClick={() => setEstaAbierto(false)}
                  className={`block py-3 text-xs uppercase tracking-[0.12em] transition-colors border-b border-[#F0F0EE] ${
                    esEnlaceActivo(enlace.path)
                      ? "text-[#1A1A1A] font-bold"
                      : "text-[#6B6B66] hover:text-[#1A1A1A]"
                  }`}
                >
                  {enlace.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/blog?create=true"
                  onClick={() => setEstaAbierto(false)}
                  className="flex items-center justify-center space-x-2 w-full py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest hover:bg-[#333] transition-all font-semibold"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>Nueva Publicación</span>
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

