import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Plus, Calendar, Clock, ArrowRight, X, Image as ImageIcon, AlertCircle } from "lucide-react";
import { PublicacionBlog } from "../tipos";
import { motion, AnimatePresence } from "motion/react";

interface PropiedadesListaBlogPage {
  publicaciones: PublicacionBlog[];
  alAgregarPublicacion: (publicacion: Omit<PublicacionBlog, "id" | "fecha" | "tiempoLectura" | "autor"> & { nombreAutor?: string }) => void;
}

const IMAGENES_PREDEFINIDAS = [
  {
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    name: "Espacio de Trabajo Tech",
  },
  {
    url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    name: "Minimalismo Retro",
  },
  {
    url: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80",
    name: "Diseño & Creatividad",
  },
  {
    url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    name: "Código de Desarrollo",
  },
];

export default function ListaBlogPage({ publicaciones, alAgregarPublicacion }: PropiedadesListaBlogPage) {
  const [parametrosBusqueda, establecerParametrosBusqueda] = useSearchParams();
  const [consultaBusqueda, establecerConsultaBusqueda] = useState("");
  const [categoriaSeleccionada, establecerCategoriaSeleccionada] = useState("Todos");
  const [estaModalAbierto, establecerEstaModalAbierto] = useState(false);

  // Estado del formulario para nueva publicación
  const [nuevaPublicacion, establecerNuevaPublicacion] = useState({
    titulo: "",
    resumen: "",
    contenido: "",
    categoria: "",
    urlImagen: IMAGENES_PREDEFINIDAS[0].url,
    nombreAutorPersonalizado: "",
  });

  // Controlar si el parámetro de consulta 'create=true' está presente para abrir el modal automáticamente
  useEffect(() => {
    if (parametrosBusqueda.get("create") === "true") {
      establecerEstaModalAbierto(true);
      // Limpiar parámetro de consulta para que no se vuelva a abrir inesperadamente
      const nuevosParametros = new URLSearchParams(parametrosBusqueda);
      nuevosParametros.delete("create");
      establecerParametrosBusqueda(nuevosParametros);
    }
  }, [parametrosBusqueda, establecerParametrosBusqueda]);

  // Categorías presentes en las publicaciones actuales
  const categorias = ["Todos", ...Array.from(new Set(publicaciones.map((pub) => pub.categoria || "General")))];

  // Lógica de filtrado
  const publicacionesFiltradas = publicaciones.filter((pub) => {
    const titulo = pub.titulo || "";
    const resumen = pub.resumen || "";
    const categoria = pub.categoria || "General";

    const coincideBusqueda =
      titulo.toLowerCase().includes(consultaBusqueda.toLowerCase()) ||
      resumen.toLowerCase().includes(consultaBusqueda.toLowerCase()) ||
      categoria.toLowerCase().includes(consultaBusqueda.toLowerCase());
    const coincideCategoria = categoriaSeleccionada === "Todos" || categoria === categoriaSeleccionada;
    return coincideBusqueda && coincideCategoria;
  });

  const manejarEnvioFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaPublicacion.titulo.trim() || !nuevaPublicacion.resumen.trim() || !nuevaPublicacion.contenido.trim()) {
      return;
    }

    alAgregarPublicacion({
      titulo: nuevaPublicacion.titulo,
      resumen: nuevaPublicacion.resumen,
      contenido: nuevaPublicacion.contenido,
      categoria: nuevaPublicacion.categoria.trim() || "General",
      urlImagen: nuevaPublicacion.urlImagen,
      nombreAutor: nuevaPublicacion.nombreAutorPersonalizado.trim() || "Lucio Izurriaga",
    });

    // Reiniciar formulario
    establecerNuevaPublicacion({
      titulo: "",
      resumen: "",
      contenido: "",
      categoria: "",
      urlImagen: IMAGENES_PREDEFINIDAS[0].url,
      nombreAutorPersonalizado: "",
    });
    establecerEstaModalAbierto(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
      {/* Sección de cabecera con botón de acción */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#E5E5E1] pb-6">
        <div className="space-y-2">
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#1A1A1A] leading-none">
            Publicaciones
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6B66] max-w-xl font-light">
            Mira todas la publicaciones del blog aquí
          </p>
        </div>

        <button
          onClick={() => establecerEstaModalAbierto(true)}
          className="inline-flex items-center space-x-2 px-6 py-3.5 bg-[#2D302D] hover:bg-black text-white text-xs uppercase tracking-widest font-bold transition-all self-start md:self-auto rounded-none"
        >
          <Plus className="h-4 w-4" />
          <span>Escribir Publicación</span>
        </button>
      </div>

      {/* Contenido principal de la grilla */}
      <div className="w-full">
        {/* Lista de publicaciones */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {publicacionesFiltradas.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white border border-[#E5E5E1] rounded-none p-12 text-center space-y-4"
              >
                <div className="p-3 bg-[#F7F6F2] rounded-none text-[#B58E58] w-fit mx-auto">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg text-[#1A1A1A]">
                  No se encontraron resultados
                </h3>
                <p className="text-xs text-[#6B6B66] max-w-md mx-auto font-light">
                  Prueba modificando tus filtros de búsqueda o restableciendo la categoría seleccionada.
                </p>
                <button
                  onClick={() => {
                    establecerConsultaBusqueda("");
                    establecerCategoriaSeleccionada("Todos");
                  }}
                  className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-white bg-[#1A1A1A] hover:bg-black rounded-none transition-colors"
                >
                  Restablecer filtros
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publicacionesFiltradas.map((pub) => (
                  <motion.article
                    key={pub.id}
                    layoutId={`post-card-${pub.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-[#E5E5E1] rounded-none overflow-hidden hover:shadow-md transition-all group flex flex-col h-full"
                  >
                    {/* Área de la imagen */}
                    <div className="relative aspect-video overflow-hidden bg-[#F7F6F2]">
                      <img
                        src={pub.urlImagen}
                        alt={pub.titulo}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#1A1A1A] text-[9px] font-bold text-white uppercase tracking-wider px-2.5 py-1 rounded-none shadow-none">
                        {pub.categoria}
                      </span>
                    </div>

                    {/* Meta y área de contenido */}
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        {/* Fecha y tiempo */}
                        <div className="flex items-center space-x-3 text-[#8B8B85] text-[10px] font-mono uppercase tracking-widest">
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{pub.fecha}</span>
                          </span>
                          <span className="w-1 h-1 rounded-full bg-[#D1D1CB]" />
                          <span className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{pub.tiempoLectura}</span>
                          </span>
                        </div>

                        {/* Título */}
                        <h2 className="font-serif text-lg text-[#1A1A1A] group-hover:text-[#B58E58] transition-colors leading-snug line-clamp-2">
                          <Link to={`/blog/${pub.id}`}>{pub.titulo}</Link>
                        </h2>

                        {/* Resumen */}
                        <p className="text-[#6B6B66] text-xs leading-relaxed line-clamp-3 font-light">
                          {pub.resumen}
                        </p>
                      </div>

                      {/* Enlace y Autor */}
                      <div className="pt-4 border-t border-[#F0F0EE] flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {pub.autor.avatar.startsWith("http") ? (
                            <img
                              src={pub.autor.avatar}
                              alt={pub.autor.nombre}
                              referrerPolicy="no-referrer"
                              className="w-6 h-6 rounded-none object-cover border border-[#E5E5E1]"
                            />
                          ) : (
                            <span className="w-6 h-6 flex items-center justify-center text-xs border border-[#E5E5E1] bg-[#F7F6F2]">
                              {pub.autor.avatar}
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-[#6B6B66]">
                            {pub.autor.nombre}
                          </span>
                        </div>

                        <Link
                          to={`/blog/${pub.id}`}
                          className="inline-flex items-center space-x-1 text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A] hover:text-[#B58E58] transition-colors border-b border-transparent hover:border-[#B58E58]"
                        >
                          <span>Leer Más</span>
                          <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal creativo de nueva publicación */}
      <AnimatePresence>
        {estaModalAbierto && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Fondo translúcido */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => establecerEstaModalAbierto(false)}
              className="fixed inset-0 bg-black"
            />

            {/* Cuerpo del Modal */}
            <div className="flex min-h-screen items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-xl rounded-none shadow-2xl z-10 border border-[#E5E5E1]"
              >
                {/* Cabecera del modal */}
                <div className="px-6 py-4 bg-[#F7F6F2] border-b border-[#E5E5E1] flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-lg text-[#1A1A1A]">
                      Crear Nueva Publicación
                    </h3>
                    <p className="text-[11px] text-[#6B6B66] font-light">
                      Completa el formulario para publicar un post estático.
                    </p>
                  </div>
                  <button
                    onClick={() => establecerEstaModalAbierto(false)}
                    className="p-1.5 hover:bg-[#E5E5E1] text-[#1A1A1A] transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Formulario */}
                <form onSubmit={manejarEnvioFormulario} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                  {/* Título */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      Título de la Publicación
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Dominando las Grid layout de CSS"
                      value={nuevaPublicacion.titulo}
                      onChange={(e) => establecerNuevaPublicacion({ ...nuevaPublicacion, titulo: e.target.value })}
                      className="w-full px-4 py-2 border border-[#D1D1CB] rounded-none text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {/* Resumen y grilla de categoría */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                        Categoría
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Diseño Web"
                        value={nuevaPublicacion.categoria}
                        onChange={(e) => establecerNuevaPublicacion({ ...nuevaPublicacion, categoria: e.target.value })}
                        className="w-full px-4 py-2 border border-[#D1D1CB] rounded-none text-sm focus:outline-none focus:border-black transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                        Autor
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Lucio Izurriaga"
                        value={nuevaPublicacion.nombreAutorPersonalizado}
                        onChange={(e) => establecerNuevaPublicacion({ ...nuevaPublicacion, nombreAutorPersonalizado: e.target.value })}
                        className="w-full px-4 py-2 border border-[#D1D1CB] rounded-none text-sm focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>

                  {/* Resumen */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      Resumen / Descripción
                    </label>
                    <textarea
                      required
                      rows={2}
                      maxLength={180}
                      placeholder="Escribe una breve descripción atractiva de tu publicación..."
                      value={nuevaPublicacion.resumen}
                      onChange={(e) => establecerNuevaPublicacion({ ...nuevaPublicacion, resumen: e.target.value })}
                      className="w-full px-4 py-2 border border-[#D1D1CB] rounded-none text-sm focus:outline-none focus:border-black transition-colors resize-none"
                    />
                  </div>

                  {/* Contenido principal */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-1">
                      Contenido Principal
                    </label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Puedes escribir el contenido de tu post aquí. Separa con saltos de línea para crear párrafos..."
                      value={nuevaPublicacion.contenido}
                      onChange={(e) => establecerNuevaPublicacion({ ...nuevaPublicacion, contenido: e.target.value })}
                      className="w-full px-4 py-2 border border-[#D1D1CB] rounded-none text-sm focus:outline-none focus:border-black transition-colors resize-none"
                    />
                  </div>

                  {/* Selector de imágenes predefinidas de portada */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest flex items-center space-x-1.5">
                      <ImageIcon className="h-4 w-4 text-[#8B8B85]" />
                      <span>Seleccionar Imagen de Portada</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {IMAGENES_PREDEFINIDAS.map((img) => (
                        <button
                          key={img.url}
                          type="button"
                          onClick={() => establecerNuevaPublicacion({ ...nuevaPublicacion, urlImagen: img.url })}
                          className={`relative aspect-video overflow-hidden border-2 transition-all rounded-none ${
                            nuevaPublicacion.urlImagen === img.url
                              ? "border-[#B58E58]"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={img.url}
                            alt={img.name}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Acciones del formulario */}
                  <div className="pt-4 border-t border-[#E5E5E1] flex items-center justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => establecerEstaModalAbierto(false)}
                      className="px-4 py-2 border border-[#D1D1CB] text-[#6B6B66] hover:bg-[#F7F6F2] rounded-none text-[10px] uppercase tracking-wider font-bold transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white rounded-none text-[10px] uppercase tracking-wider font-bold transition-all"
                    >
                      Publicar Publicación
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
