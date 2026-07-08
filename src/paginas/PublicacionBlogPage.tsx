import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Trash2, Tag } from "lucide-react";
import { PublicacionBlog } from "../tipos";

interface PropiedadesPublicacionBlogPage {
  publicaciones: PublicacionBlog[];
  alEliminarPublicacion?: (id: string) => void;
}

export default function PublicacionBlogPage({ publicaciones, alEliminarPublicacion }: PropiedadesPublicacionBlogPage) {
  const { id } = useParams<{ id: string }>();
  const navegar = useNavigate();

  const publicacion = publicaciones.find((p) => p.id === id);

  if (!publicacion) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-6">
        <h1 className="font-serif text-3xl font-light text-[#1A1A1A]">Publicación No Encontrada</h1>
        <p className="text-xs sm:text-sm text-[#6B6B66] font-light">
          La publicación que estás buscando no existe o fue eliminada de esta sesión.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white text-xs uppercase tracking-widest font-bold rounded-none transition-all"
        >
          <span>Volver al Blog</span>
        </Link>
      </div>
    );
  }

  const manejarEliminar = () => {
    if (alEliminarPublicacion) {
      if (confirm("¿Estás seguro de que deseas eliminar esta publicación de la sesión local?")) {
        alEliminarPublicacion(publicacion.id);
        navegar("/blog");
      }
    }
  };

  // Procesar texto multilínea para formatear párrafos
  const parrafosContenido = publicacion.contenido.split("\n\n");

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
      {/* Botón Volver */}
      <div className="mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#B58E58] border-b border-[#1A1A1A] hover:border-[#B58E58] pb-0.5 group transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Volver a todas las publicaciones</span>
        </Link>
      </div>

      {/* Diseño del Artículo Principal */}
      <div className="max-w-4xl mx-auto">
        <article className="space-y-8 bg-white border border-[#E5E5E1] rounded-none p-6 sm:p-12 shadow-none">
          {/* Categoría y Tiempo de lectura */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#F7F6F2] border border-[#E5E5E1] text-[#8B8B85] text-[9px] uppercase tracking-widest font-bold rounded-none">
              <Tag className="h-3 w-3" />
              <span>{publicacion.categoria}</span>
            </span>
            <span className="flex items-center space-x-1 text-[#8B8B85] text-[10px] font-mono uppercase tracking-widest">
              <Clock className="h-3.5 w-3.5" />
              <span>{publicacion.tiempoLectura}</span>
            </span>
          </div>

          {/* Título */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#1A1A1A] leading-tight">
            {publicacion.titulo}
          </h1>

          {/* Meta (Autor y Fecha) */}
          <div className="flex items-center justify-between border-y border-[#E5E5E1] py-4">
            <div className="flex items-center space-x-3">
              {publicacion.autor.avatar.startsWith("http") ? (
                <img
                  src={publicacion.autor.avatar}
                  alt={publicacion.autor.nombre}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-none object-cover border border-[#E5E5E1]"
                />
              ) : (
                <span className="w-10 h-10 flex items-center justify-center text-2xl border border-[#E5E5E1] bg-[#F7F6F2]">
                  {publicacion.autor.avatar}
                </span>
              )}
              <div>
                <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] block">{publicacion.autor.nombre}</span>
                <span className="text-[10px] uppercase tracking-widest text-[#8B8B85] font-mono">Escrito el {publicacion.fecha}</span>
              </div>
            </div>

            {/* Botón Eliminar si no es la primera publicación inicial */}
            {publicacion.id !== "1" && alEliminarPublicacion && (
              <button
                onClick={manejarEliminar}
                className="p-2.5 bg-[#F7F6F2] border border-[#E5E5E1] hover:bg-red-50 hover:text-red-700 text-[10px] uppercase tracking-widest font-bold text-[#6B6B66] rounded-none transition-all flex items-center space-x-1.5"
                title="Eliminar publicación"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Eliminar</span>
              </button>
            )}
          </div>

          {/* Imagen de portada */}
          <div className="aspect-video rounded-none overflow-hidden bg-[#F7F6F2] border border-[#E5E5E1]">
            <img
              src={publicacion.urlImagen}
              alt={publicacion.titulo}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Contenido en párrafos */}
          <div className="text-[#2D302D] space-y-6 text-sm sm:text-base leading-relaxed font-light font-sans">
            {parrafosContenido.map((parrafo, indice) => {
              // Validar si el párrafo es un subtítulo (empieza con ###)
              if (parrafo.startsWith("###")) {
                return (
                  <h3 key={indice} className="font-serif text-xl sm:text-2xl font-normal text-gray-900 pt-6 pb-2 border-b border-[#E5E5E1]">
                    {parrafo.replace("###", "").trim()}
                  </h3>
                );
              }
              // Validar si el párrafo tiene viñetas (empieza con *)
              if (parrafo.includes("* ")) {
                const elementosLista = parrafo.split("\n");
                return (
                  <ul key={indice} className="space-y-3 list-disc pl-5 text-[#6B6B66]">
                    {elementosLista.map((item, itemIdx) => {
                      const itemLimpio = item.replace("*", "").trim();
                      if (itemLimpio.includes("**")) {
                        const partes = itemLimpio.split("**");
                        return (
                          <li key={itemIdx} className="text-xs sm:text-sm leading-relaxed">
                            <strong>{partes[1]}</strong>
                            {partes[2] || ""}
                          </li>
                        );
                      }
                      return <li key={itemIdx} className="text-xs sm:text-sm leading-relaxed">{itemLimpio}</li>;
                    })}
                  </ul>
                );
              }

              return <p key={indice}>{parrafo}</p>;
            })}
          </div>
        </article>
      </div>
    </div>
  );
}
