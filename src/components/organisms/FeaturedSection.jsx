import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Chip from '../atoms/Chip.jsx';
import MediaCard from '../molecules/MediaCard.jsx';

export default function FeaturedSection({ data, moods, personalizada, usuario, onReproducir }) {
    const filaRef = useRef(null);

    const desplazar = (dir) => {
        const fila = filaRef.current;
        if (fila) fila.scrollBy({ left: dir * fila.clientWidth * 0.8, behavior: 'smooth' });
    };

    return (
        <section className="featured" aria-label="Contenido destacado">
            <div className="mood-chips">
                {moods.map((m) => <Chip key={m}>{m}</Chip>)}
            </div>

            <header className="featured-header">
                {personalizada && (
                    <img className="featured-avatar" src={usuario.avatar} alt={usuario.nombre} />
                )}
                <div className="featured-heading">
                    {personalizada && (
                        <span className="featured-label">{usuario.nombre}</span>
                    )}
                    <h2 className="featured-title">{data.titulo}</h2>
                </div>

                <div className="featured-controls">
                    <button type="button" className="btn-mas">Más</button>
                    <button type="button" className="btn-flecha" onClick={() => desplazar(-1)} aria-label="Anterior">
                        <ChevronLeft size={18} />
                    </button>
                    <button type="button" className="btn-flecha" onClick={() => desplazar(1)} aria-label="Siguiente">
                        <ChevronRight size={18} />
                    </button>
                </div>
            </header>

            <div className="featured-row" ref={filaRef}>
                {data.items.map((item) => (
                    <MediaCard key={item.id} item={item} onPlay={onReproducir} />
                ))}
            </div>
        </section>
    );
}