import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function Searchbar({ onBuscar }) {
    const [texto, setTexto] = useState('');

    const enviar = (e) => {
        e.preventDefault();
        if (texto.trim()) onBuscar?.(texto.trim());
    };

    return (
        <form className="search-bar" role="search" onSubmit={enviar}>
            <Search size={20} className="search-icono" />

            <input
                type="text"
                className="search-input"
                placeholder="Buscar canciones, álbumes, artistas"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                aria-label="Buscar"
            />

            {texto && (
                <button
                    type="button"
                    className="search-limpiar"
                    onClick={() => setTexto('')}
                    aria-label="Limpiar búsqueda"
                >
                    <X size={18} />
                </button>
            )}
        </form>
    );
}