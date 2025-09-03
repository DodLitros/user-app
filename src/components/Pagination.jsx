import React, { useState, useEffect } from "react";

export default function Pagination({ total, perPage, current, onPageChange }) {
  const totalPages = Math.ceil(total / perPage);

  // Estado local para controlar lo que escribe el usuario
  const [inputValue, setInputValue] = useState(current);

  // Se sincroniza si cambia current desde afuera (ej: al cambiar perPage o buscar)
  useEffect(() => {
    setInputValue(current);
  }, [current]);

  const handleInputChange = (e) => {
    const value = e.target.value;

    // Solo permitir números
    if (/^\d*$/.test(value)) {
      setInputValue(value);
    }
  };

  const handleInputBlur = () => {
    let page = parseInt(inputValue, 10);

    if (isNaN(page)) {
      setInputValue(current); // reset si está vacío
      return;
    }

    // Validaciones de rango
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;

    setInputValue(page);
    onPageChange(page);
  };

  return (
    <div className="flex gap-2 mt-4 mb-4 justify-between items-center">
      <button
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
        className="px-2 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      <span className="flex items-center gap-2">
        Página
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className="w-12 text-center border rounded bg-transparent"
        />
        de {totalPages}
      </span>

      <button
        disabled={current === totalPages}
        onClick={() => onPageChange(current + 1)}
        className="px-2 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
