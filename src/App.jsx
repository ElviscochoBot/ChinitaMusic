import { useState, useRef, useEffect } from 'react';
import './styleSheet.css';

const CANCIONES = [
    {
        id: 1,
        seccion: 'explorar',
        titulo: 'Everscape',
        artista: 'Millsage',
        imagen: '/everscape.png',
        audio: '/Millsage-Everscape.mp3',
    },
    {
        id: 2,
        seccion: 'explorar',
        titulo: 'In Your Eyes',
        artista: 'The Weeknd',
        imagen: '/AfterHours-TheWeeknd.png',
        audio: '/InYourEyes-TheWeeknd.mp3',
    },
];

function TarjetaCancion({ cancion, onSeleccionar }) {
    return (
        <div className="tarjeta-cancion" onClick={() => onSeleccionar(cancion)}>
            <img src={cancion.imagen} alt={cancion.titulo} />
            <h3 title={cancion.titulo}>{cancion.titulo}</h3>
            <p title={cancion.artista}>{cancion.artista}</p>
        </div>
    );
}

export default function App() {
    const [pantallaActiva, setPantallaActiva] = useState('inicio');
    const [cancionActual, setCancionActual] = useState(null);
    const [reproduciendo, setReproduciendo] = useState(false);
    const [tiempoActual, setTiempoActual] = useState(0);
    const [duracion, setDuracion] = useState(0);
    const [volumen, setVolumen] = useState(0.5);

    const audioRef = useRef(null);

    const menuOpciones = [
        { id: 'inicio', label: 'Inicio' },
        { id: 'explorar', label: 'Explorar' },
        { id: 'biblioteca', label: 'Biblioteca' },
        { id: 'historial', label: 'Historial' },
        { id: 'playlists', label: 'Playlists' },
    ];

    // EL AUDIO SE SETEA EN 50% POR DEFECTO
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
            <div className="fondo-gradiente"></div>

            <div className="layout">
                <div className="sidebar-menu">
                    <div className="div-icono">
                        <img src="/ytmusic_logo.png" alt="Logo" className="icon" />
                    </div>

                    <div className="usuario-widget">
                        <img src="/HOTARU-CHAN.png" alt="Foto de perfil" className="usuario-pfp" />
                        <div className="usuario-datos">
                            <span className="usuario-nombre">Claudia Cortes</span>
                            <span className="usuario-plan">YouTube Music</span>
                        </div>
                    </div>

                    {menuOpciones.map((opcion) => (
                        <div key={opcion.id}>
                            <button
                                className={pantallaActiva === opcion.id ? 'seleccionada' : ''}
                                onClick={() => setPantallaActiva(opcion.id)}
                            >
                                {opcion.label}
                            </button>
                        </div>
                    ))}
                </div>

                <main>
                    <section id="inicio" className={`pantalla ${pantallaActiva === 'inicio' ? 'seleccionada' : ''}`}>
                        <h1>Inicio</h1>
                    </section>

                    <section id="explorar" className={`pantalla ${pantallaActiva === 'explorar' ? 'seleccionada' : ''}`}>
                        <h1>Explorar</h1>
                        <div id="canciones-explorar" className="grid-canciones">
                            {CANCIONES.filter((cancion) => cancion.seccion === 'explorar').map((cancion) => (//LA FUNCION FILTER HACE QUE UNICAMENTE SE AGREGUEN LAS CANCIONES QUE TIENEN EL ID DE CONTAINER DE EXPLORAR
                                <TarjetaCancion//LA FUNCION MAP CREA LAS TARJETAS DINAMICAMENTE HASTA QUE TODAS CON LA PROPIEDAD FILTRADA SEAN CREADAS
                                    key={cancion.id}//ES IGUAL A UN FOR LOOP
                                    cancion={cancion}//Y LUEGO INGRESAMOS LOS DATOS OBTENIDOS DE CADA CANCION FILTRADA EN LAS TARJETAS
                                    onSeleccionar={reproducirCancion}
                                />
                            ))}
                        </div>
                    </section>

                    <section id="biblioteca" className={`pantalla ${pantallaActiva === 'biblioteca' ? 'seleccionada' : ''}`}>
                        <h1>Biblioteca</h1>
                    </section>

                    <section id="historial" className={`pantalla ${pantallaActiva === 'historial' ? 'seleccionada' : ''}`}>
                        <h1>Historial</h1>
                    </section>

                    <section id="playlists" className={`pantalla ${pantallaActiva === 'playlists' ? 'seleccionada' : ''}`}>
                        <h1>Playlists</h1>
                    </section>
                </main>
            </div>

            <footer className="player">
                <div className="cancion-actual">
                    <img
                        id="player-img"
                        src={cancionActual ? cancionActual.imagen : '/ytmusic_logo.png'}
                        alt="Carátula"
                    />
                    <div>
                        <h4 id="player-titulo">
                            {cancionActual ? cancionActual.titulo : 'Selecciona una canción'}
                        </h4>
                        <p id="player-artista">
                            {cancionActual ? cancionActual.artista : '---'}
                        </p>
                    </div>
                </div>

                <div className="controles-audio">
                    <button id="btn-play" onClick={darlePlay}>
                        {reproduciendo ? '⏸' : '▶'}
                    </button>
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