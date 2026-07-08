import React, { useState, useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { PublicacionBlog } from "./tipos";
import { publicacionesIniciales } from "./datos/publicacionesIniciales";
import Encabezado from "./componentes/Encabezado";
import PiePagina from "./componentes/PiePagina";
import PaginaInicio from "./paginas/PaginaInicio";
import ListaBlogPage from "./paginas/ListaBlogPage";
import PublicacionBlogPage from "./paginas/PublicacionBlogPage";

// Componente asistente para restaurar el scroll al inicio en cambios de ruta
function DesplazarAlInicio() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [publicaciones, establecerPublicaciones] = useState<PublicacionBlog[]>(() => {
    const guardadas = localStorage.getItem("actividad3_blog_posts");
    if (guardadas) {
      try {
        const parseadas = JSON.parse(guardadas);
        if (Array.isArray(parseadas)) {
          return parseadas.map((post: any) => {
            // Migrar del formato viejo (inglés) al formato nuevo (español)
            const id = post.id || Date.now().toString();
            const titulo = post.titulo || post.title || "Sin título";
            const resumen = post.resumen || post.summary || "";
            const contenido = post.contenido || post.content || "";
            const categoria = post.categoria || post.category || "General";
            const tiempoLectura = post.tiempoLectura || post.readingTime || "1 min de lectura";
            const fecha = post.fecha || post.date || "7 de Julio, 2026";
            const urlImagen = post.urlImagen || post.imageUrl || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80";
            
            // Migrar autor
            let autor = post.autor;
            if (!autor && post.author) {
              autor = {
                nombre: post.author.name || "Lucio Izurriaga",
                avatar: post.author.avatar || "👨‍💻",
                biografia: post.author.bio || "Estudiante de la Universidad Kennedy",
              };
            } else if (!autor) {
              autor = {
                nombre: "Lucio Izurriaga",
                avatar: "👨‍💻",
                biografia: "Estudiante de la Universidad Kennedy",
              };
            } else {
              // Asegurar campos internos del autor en español
              autor = {
                nombre: autor.nombre || autor.name || "Lucio Izurriaga",
                avatar: autor.avatar || "👨‍💻",
                biografia: autor.biografia || autor.bio || "Estudiante de la Universidad Kennedy",
              };
            }

            return {
              id,
              titulo,
              resumen,
              contenido,
              categoria,
              tiempoLectura,
              fecha,
              urlImagen,
              autor,
            };
          });
        }
      } catch (error) {
        console.error("Error al leer las publicaciones de localStorage", error);
      }
    }
    return publicacionesIniciales;
  });

  // Guardar publicaciones en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem("actividad3_blog_posts", JSON.stringify(publicaciones));
  }, [publicaciones]);

  // Manejar la creación de una nueva publicación del blog
  const manejarAgregarPublicacion = (datosNuevaPublicacion: Omit<PublicacionBlog, "id" | "fecha" | "tiempoLectura" | "autor"> & { nombreAutor?: string }) => {
    // Calcular tiempo de lectura estimado: ~200 palabras por minuto
    const conteoPalabras = datosNuevaPublicacion.contenido.trim().split(/\s+/).length;
    const minutos = Math.max(1, Math.ceil(conteoPalabras / 200));
    const tiempoLectura = `${minutos} min de lectura`;

    // Formatear la fecha actual en español
    const opciones: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };
    const cadenaFecha = new Date().toLocaleDateString("es-ES", opciones);

    const nombreAutor = datosNuevaPublicacion.nombreAutor?.trim() || "Lucio Izurriaga";
    // Obtener la inicial del nombre del autor para un avatar sencillo y limpio
    const caracterAvatar = nombreAutor.charAt(0).toUpperCase();

    const nuevaPublicacion: PublicacionBlog = {
      id: Date.now().toString(),
      titulo: datosNuevaPublicacion.titulo,
      resumen: datosNuevaPublicacion.resumen,
      contenido: datosNuevaPublicacion.contenido,
      categoria: datosNuevaPublicacion.categoria,
      tiempoLectura,
      fecha: cadenaFecha,
      urlImagen: datosNuevaPublicacion.urlImagen,
      autor: {
        nombre: nombreAutor,
        avatar: caracterAvatar,
        biografia: `Publicado por ${nombreAutor} en la bitácora digital.`,
      },
    };

    establecerPublicaciones((previas) => [nuevaPublicacion, ...previas]);
  };

  // Manejar la eliminación de una publicación
  const manejarEliminarPublicacion = (id: string) => {
    establecerPublicaciones((previas) => previas.filter((pub) => pub.id !== id));
  };

  return (
    <Router>
      <DesplazarAlInicio />
      <div className="flex flex-col min-h-screen bg-[#fafafa]">
        {/* Encabezado de Navegación */}
        <Encabezado />

        {/* Contenedor de Páginas de Rutas Dinámicas */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<PaginaInicio />} />
            <Route
              path="/blog"
              element={<ListaBlogPage publicaciones={publicaciones} alAgregarPublicacion={manejarAgregarPublicacion} />}
            />
            <Route
              path="/blog/:id"
              element={<PublicacionBlogPage publicaciones={publicaciones} alEliminarPublicacion={manejarEliminarPublicacion} />}
            />
          </Routes>
        </main>

        {/* Pie de Página Global */}
        <PiePagina />
      </div>
    </Router>
  );
}
