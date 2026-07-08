import React from "react";

export default function PiePagina() {
  return (
    <footer className="bg-[#FDFCFB] text-[#6B6B66] border-t border-[#E5E5E1]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm font-sans font-light">
          <div className="space-y-2">
            <p><strong className="font-semibold text-[#1A1A1A]">Alumno:</strong> Lucio Izurriaga</p>
            <p><strong className="font-semibold text-[#1A1A1A]">DNI:</strong> 42823395</p>
            <p><strong className="font-semibold text-[#1A1A1A]">Mail:</strong> lucio.izu@hotmail.com</p>
            <p><strong className="font-semibold text-[#1A1A1A]">Fecha de entrega:</strong> 7/7/2026</p>
          </div>
          <div className="space-y-2 md:text-right">
            <p><strong className="font-semibold text-[#1A1A1A]">Materia:</strong> Sistema multiplataforma</p>
            <p><strong className="font-semibold text-[#1A1A1A]">N° de Legajo:</strong> 231032</p>
            <p><strong className="font-semibold text-[#1A1A1A]">Carrera:</strong> Tecnicatura en tecnología de la información</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
