import { useState, useRef, useEffect } from 'react';
import {ChevronLeft } from 'lucide-react';
import './styles/tokens.css';
import { SECCIONES_INICIO, PLAYLISTS_USUARIO, SECCIONES_EXPLORAR, VOLVER_A_ESCUCHAR, MOODS } from './data/mockData.js';
import Sidebar from './components/organisms/Sidebar.jsx';
import Navbar from './components/organisms/Navbar.jsx';
import Card from './components/molecules/Card.jsx';
import FeaturedSection from './components/organisms/FeaturedSection.jsx';
import './stylesheet.css';


function CardSection({ titulo, items, onSeleccionar }) {
    return (
        <section className="card-section">
            <h2 className="row-title">{titulo}</h2>
            <div className="card-row">
                {items.map((item) => (
                    <Card key={item.id} item={item} onClick={onSeleccionar} />
                ))}
            </div>
        </section>
    );
}

export default function App() {
    const [sidebarColapsada, setSidebarColapsada] = useState(
        () => window.matchMedia('(max-width: 768px)').matches
    );
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [pantallaActiva, setPantallaActiva] = useState('inicio');
    const [cancionActual, setCancionActual] = useState(null);
    const [reproduciendo, setReproduciendo] = useState(false);
    const [tiempoActual, setTiempoActual] = useState(0);
    const [duracion, setDuracion] = useState(0);
    const [volumen, setVolumen] = useState(0.35);
    const [historial, setHistorial] = useState([]);

    const audioRef = useRef(null);

    // EL AUDIO SE SETEA EN 35% POR DEFECTO ANTES ERA 50% PERO CREO QUE ESTO ES MEJOR
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volumen;
        }
    }, [volumen]);

    // LA PESTAÑA DEL NAVEGADOR TENDRA EL NOMBRE DE LA CANCION
    useEffect(() => {
        if (cancionActual) {
            document.title = `YouTube Music - ${cancionActual.titulo}`;
        }
    }, [cancionActual]);

    const formatearTiempo = (segundos) => {
        if (!segundos || isNaN(segundos)) return '0:00';
        const min = Math.floor(segundos / 60);
        const seg = Math.floor(segundos % 60);
        return `${min}:${seg < 10 ? '0' : ''}${seg}`;
    };

    const reproducirCancion = (cancion) => {
        setCancionActual(cancion);
        setReproduciendo(true);
        setHistorial((prevHistorial) => {
            const sinDuplicados = prevHistorial.filter((item) => item.id !== cancion.id);
            return [cancion, ...sinDuplicados];
        });

        setTimeout(() => {
            if (audioRef.current) {
                audioRef.current.play();
            }
        }, 0);
    };

    const darlePlay = () => {
        if (!cancionActual || !audioRef.current) return;
        if (audioRef.current.paused) {
            audioRef.current.play();
            setReproduciendo(true);
        } else {
            audioRef.current.pause();
            setReproduciendo(false);
        }
    };

    const handleProgreso = (e) => {
        if (audioRef.current && duracion) {
            audioRef.current.currentTime = (e.target.value / 100) * duracion;
        }
    };

    const handleVolumen = (e) => {
        const nuevoVol = parseFloat(e.target.value);
        setVolumen(nuevoVol);
        if (audioRef.current) {
            audioRef.current.volume = nuevoVol;
        }
    };

    return (
        <>

            <Navbar
                isLoggedIn={isLoggedIn}
                setSidebarColapsada={setSidebarColapsada}
                setIsLoggedIn={setIsLoggedIn}
            />

            <div className="layout">
                <div className="fondo-gradiente"></div>

                {!sidebarColapsada && (
                    <div
                        className="sidebar-overlay"
                        onClick={() => setSidebarColapsada(true)}
                    />
                )}

                <Sidebar
                    colapsada={sidebarColapsada}
                    pantallaActiva={pantallaActiva}
                    onCambiarPantalla={setPantallaActiva}
                    isLoggedIn={isLoggedIn}
                    playlists={PLAYLISTS_USUARIO}
                />

                <main>
                    {/* Reemplacé el "Explorar" que tenias escrito por un mapeo que automaticamente hace todas las secciones en Inicio, todo lo saco de mockData.js*/}
                    <section id="inicio" className={`pantalla ${pantallaActiva === 'inicio' ? 'seleccionada' : ''}`}>

                        <FeaturedSection
                            data={isLoggedIn ? VOLVER_A_ESCUCHAR : { ...VOLVER_A_ESCUCHAR, titulo: 'Descubre música' }}
                            moods={MOODS}
                            personalizada={isLoggedIn}
                            usuario={{ nombre: 'Claudia Cortés', avatar: '/HOTARU-CHAN.png' }}
                            onReproducir={reproducirCancion}
                        />

                        {SECCIONES_INICIO.filter((o) => isLoggedIn || !o.requiereSesion).map((seccion) => (
                                <CardSection key={seccion.id} titulo={seccion.titulo} items={seccion.items} onSeleccionar={reproducirCancion} />
                            ))}
                    </section>
                    
                    <section id="explorar" className={`pantalla ${pantallaActiva === 'explorar' ? 'seleccionada' : ''}`}>
                         {(SECCIONES_EXPLORAR.filter((o) => isLoggedIn || !o.requiereSesion)).map((seccion) => (
                                <CardSection key={seccion.id} titulo={seccion.titulo} items={seccion.items} onSeleccionar={reproducirCancion} />
                            ))}
                        
                    </section>

                    <section id="biblioteca" className={`pantalla ${pantallaActiva === 'biblioteca' ? 'seleccionada' : ''}`}>
                        <h1>Biblioteca</h1>
                    </section>

                    <section id="historial" className={`pantalla ${pantallaActiva === 'historial' ? 'seleccionada' : ''}`}>
                        {historial.length > 0 ? (
                            <CardSection
                                titulo="Escuchado recientemente"
                                items={historial}
                                onSeleccionar={reproducirCancion}//SE CREA EL HISTORIAL, SI NO HAY NADA EN EL HISTORIAL, SE MUESTRA EL TEXTO 'HISTORIAL VACIO'
                            />
                        ) : (
                            <h1>Historial Vacío</h1>
                        )}

                    </section>

                    <section id="playlists" className={`pantalla ${pantallaActiva === 'playlists' ? 'seleccionada' : ''}`}>
                        <h1>Playlists</h1>
                    </section>
                </main>
            </div>

            <footer className="player">
                <div>
                    <button id="btn-anterior" onClick={darlePlay}>
                        <ChevronLeft size={25}/>
                    </button>
                    <button id="btn-play" onClick={darlePlay}>
                        {reproduciendo ? '⏸' : '▶'}
                    </button>
                </div>
                
                <div className="cancion-actual">
                    <img
                        id="player-img"
                        src={cancionActual ? cancionActual.imagen : '/ytmusic_logo.png'}
                        alt="Carátula"
                    />
                    <div>
                        <h4 id="player-titulo">
                            {cancionActual ? cancionActual.titulo : 'Elige una canción'}
                        </h4>
                        <p id="player-artista">
                            {cancionActual ? cancionActual.artista : '---'}
                        </p>
                    </div>
                </div>

                <div className="controles-player">
                    <span id="tiempo-actual">{formatearTiempo(tiempoActual)}</span>
                    <input
                        type="range"
                        id="barra-progreso"
                        value={duracion ? (tiempoActual / duracion) * 100 : 0}
                        min="0"
                        max="100"
                        onChange={handleProgreso}
                    />
                    <span id="duracion-total">{formatearTiempo(duracion)}</span>
                </div>

                <div className="control-volumen">
                    <span>🔊</span>
                    <input
                        type="range"
                        id="barra-volumen"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volumen}
                        onChange={handleVolumen}
                    />
                </div>

                <audio
                    id="audio-principal"
                    ref={audioRef}
                    src={cancionActual ? cancionActual.audio : undefined}
                    onTimeUpdate={(e) => setTiempoActual(e.target.currentTime)}
                    onLoadedMetadata={(e) => setDuracion(e.target.duration)}
                    onEnded={() => setReproduciendo(false)}
                />
            </footer>
        </>
    );
}