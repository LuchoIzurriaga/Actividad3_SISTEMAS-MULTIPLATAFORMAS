export interface Autor {
  nombre: string;
  avatar: string;
  biografia: string;
}

export interface PublicacionBlog {
  id: string;
  titulo: string;
  resumen: string;
  contenido: string;
  categoria: string;
  tiempoLectura: string;
  fecha: string;
  urlImagen: string;
  autor: Autor;
}

