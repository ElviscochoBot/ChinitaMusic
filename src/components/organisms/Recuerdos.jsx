import { useCallback, useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore';
import { ChevronLeft, ChevronRight, Play, Plus, Trash2, X } from 'lucide-react';
import { db } from '../../services/firebase.js';
import NuevoRecuerdo from '../molecules/NuevoRecuerdo.jsx';
import '../../styles/recuerdos.css';

const coleccion = collection(db, 'recuerdos');
const portada = (r) => r.imagen ?? `https://i.ytimg.com/vi/${r.videoId}/hqdefault.jpg`;

export default function Recuerdos({ canciones, esAdmin, onAbrir }) {
    const [lista, setLista] = useState(null);
    const [error, setError] = useState('');
    const [indice, setIndice] = useState(null);
    const [agregando, setAgregando] = useState(false);

    const cargar = useCallback(
        () => getDocs(query(coleccion, orderBy('fecha')))
            .then((s) => setLista(s.docs.map((d) => ({ id: d.id, ...d.data() }))))
            .catch((e) => setError(e.message)),
        []
    );

    useEffect(() => {
        cargar();
    }, [cargar]);

    const abrir = (i) => {
        setIndice(i);
        onAbrir(lista[i]); // dentro del clic, para que el celular deje sonar la música
    };
    const mover = (paso) => abrir((indice + paso + lista.length) % lista.length);

    const borrar = async () => {
        if (!window.confirm('¿Borrar este recuerdo?')) return;
        try {
            await deleteDoc(doc(db, 'recuerdos', lista[indice].id));
            setIndice(null);
            await cargar();
        } catch (e) {
            setError(e.message);
        }
    };

    const actual = indice === null ? null : lista?.[indice];

    return (
        <div className="recuerdos">
            <header className="recuerdos-cabecera">
                <h2>Nuestros recuerdos</h2>
                {esAdmin && (
                    <button type="button" className="boton" onClick={() => setAgregando(!agregando)}>
                        <Plus size={16} /> Agregar
                    </button>
                )}
            </header>

            {agregando && (
                <NuevoRecuerdo
                    canciones={canciones}
                    onGuardar={async (datos) => {
                        await addDoc(coleccion, datos);
                        await cargar();
                        setAgregando(false);
                    }}
                />
            )}

            {error && <p>No se pudo completar: {error}</p>}
            {!lista && !error && <p>Cargando…</p>}
            {lista?.length === 0 && <p>Todavía no hay recuerdos.</p>}

            <div className="recuerdos-rejilla">
                {lista?.map((r, i) => (
                    <button type="button" key={r.id} className="recuerdo" onClick={() => abrir(i)}>
                        <img src={portada(r)} alt={r.texto || 'Recuerdo'} />
                        {r.tipo === 'video' && <Play className="recuerdo-play" fill="currentColor" />}
                    </button>
                ))}
            </div>

            {actual && (
                <div className="visor">
                    <div className="visor-barra">
                        {esAdmin && (
                            <button type="button" className="boton" onClick={borrar} aria-label="Borrar">
                                <Trash2 size={18} />
                            </button>
                        )}
                        <button type="button" className="boton" onClick={() => setIndice(null)} aria-label="Cerrar">
                            <X size={18} />
                        </button>
                    </div>

                    <div className="visor-medio">
                        {actual.tipo === 'video' ? (
                            <iframe
                                key={actual.id}
                                src={`https://www.youtube.com/embed/${actual.videoId}?playsinline=1&rel=0`}
                                title={actual.texto || 'Video'}
                                allow="encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                            />
                        ) : (
                            <img src={actual.imagen} alt={actual.texto || 'Recuerdo'} />
                        )}
                    </div>

                    <div className="visor-pie">
                        <button type="button" className="boton" onClick={() => mover(-1)} aria-label="Anterior">
                            <ChevronLeft size={20} />
                        </button>
                        <p>{actual.texto}</p>
                        <button type="button" className="boton" onClick={() => mover(1)} aria-label="Siguiente">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
