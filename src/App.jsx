import { useState } from 'react';
import './styles/tokens.css';
import { MOODS, USUARIO } from './data/mockData.js';
import useAudioPlayer from './hooks/useAudioPlayer.js';
import usePlaylist from './hooks/usePlaylist.js';
import Sidebar from './components/organisms/Sidebar.jsx';
import Navbar from './components/organisms/Navbar.jsx';
import FeaturedSection from './components/organisms/FeaturedSection.jsx';
import CardSection from './components/organisms/CardSection.jsx';
import Player from './components/organisms/Player.jsx';
import './StyleSheet.css';
import './styles/mobile.css';

export default function App({ config, onSalir }) {
    const usuario = { ...USUARIO, nombre: config.nombre };
    const [sidebarColapsada, setSidebarColapsada] = useState(
        () => window.matchMedia('(max-width: 768px)').matches
    );
    const [pantallaActiva, setPantallaActiva] = useState('inicio');

    const { canciones, cargando, error } = usePlaylist(config.playlistId, config.recuerdos);
    const {
        contenedorRef, listo, cancionActual, reproduciendo, tiempoActual, duracion, volumen,
        historial, reproducirCancion, siguiente, alternarPlay, reiniciar, cambiarProgreso,
        cambiarVolumen,
    } = useAudioPlayer(canciones);

    // Hasta que el reproductor esté listo, un clic no haría nada
    const seleccionar = (cancion) => {
        if (listo) reproducirCancion(cancion);
    };

    const conRecuerdo = canciones.filter((c) => c.recuerdo);
    const clase = (id) => `pantalla ${pantallaActiva === id ? 'seleccionada' : ''}`;
    const seccion = (titulo, items) =>
        items.length > 0 && <CardSection titulo={titulo} items={items} onSeleccionar={seleccionar} />;

    return (
        <>
            <Navbar
                isLoggedIn
                usuario={usuario}
                setSidebarColapsada={setSidebarColapsada}
                onAlternarSesion={onSalir}
            />

            <div className="layout">
                <div className="fondo-gradiente"></div>

                {!sidebarColapsada && (
                    <div className="sidebar-overlay" onClick={() => setSidebarColapsada(true)} />
                )}

                <Sidebar
                    colapsada={sidebarColapsada}
                    pantallaActiva={pantallaActiva}
                    onCambiarPantalla={setPantallaActiva}
                    isLoggedIn
                    playlists={[{ id: 1, titulo: 'Love' }]}
                />

                <main>
                    {cargando && <h2>Cargando nuestras canciones…</h2>}
                    {error && <h2>{error}</h2>}

                    <section className={clase('inicio')}>
                        <FeaturedSection
                            data={{ titulo: 'Nuestras canciones', items: canciones }}
                            moods={MOODS}
                            personalizada
                            usuario={usuario}
                            onReproducir={seleccionar}
                        />
                        {seccion('Con un recuerdo', conRecuerdo)}
                    </section>

                    <section className={clase('explorar')}>
                        {seccion('Al revés', [...canciones].reverse())}
                    </section>

                    <section className={clase('biblioteca')}>
                        {seccion('Toda la playlist', canciones)}
                    </section>

                    <section className={clase('historial')}>
                        {seccion('Escuchado recientemente', historial)}
                        {historial.length === 0 && <h1>Historial vacío</h1>}
                    </section>
                </main>
            </div>

            <Player
                contenedorRef={contenedorRef}
                cancion={cancionActual}
                reproduciendo={reproduciendo}
                tiempoActual={tiempoActual}
                duracion={duracion}
                volumen={volumen}
                onAlternar={alternarPlay}
                onAnterior={reiniciar}
                onSiguiente={siguiente}
                onProgreso={cambiarProgreso}
                onVolumen={cambiarVolumen}
            />
        </>
    );
}
