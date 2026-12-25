import { useState } from 'react';
import './styles/tokens.css';
import { USUARIO } from './data/mockData.js';
import useAudioPlayer from './hooks/useAudioPlayer.js';
import usePlaylist from './hooks/usePlaylist.js';
import Sidebar from './components/organisms/Sidebar.jsx';
import Navbar from './components/organisms/Navbar.jsx';
import CardSection from './components/organisms/CardSection.jsx';
import Recuerdos from './components/organisms/Recuerdos.jsx';
import { auth } from './services/firebase.js';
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

    const [videoCerrado, setVideoCerrado] = useState(false);
    // Mientras algo suena, el video siempre se ve
    const videoVisible = Boolean(cancionActual) && (reproduciendo || !videoCerrado);

    // La flecha: al ocultar el video se pausa, al mostrarlo continúa
    const alternarVideo = () => {
        setVideoCerrado(videoVisible);
        if (videoVisible === reproduciendo) alternarPlay();
    };

    // Hasta que el reproductor esté listo, un clic no haría nada
    const seleccionar = (cancion) => {
        if (!listo) return;
        setVideoCerrado(false);
        reproducirCancion(cancion);
    };

    // Al abrir un recuerdo: en videos se pausa la música, en fotos suena su canción
    const abrirRecuerdo = (r) => {
        if (r.tipo === 'video') {
            if (reproduciendo) alternarPlay();
            setVideoCerrado(true);
            return;
        }
        const cancion = canciones.find((c) => c.id === r.cancionId)
            ?? cancionActual ?? canciones[0];
        if (!cancion) return;
        setVideoCerrado(false);
        if (cancion.id !== cancionActual?.id) seleccionar(cancion);
        else if (!reproduciendo) alternarPlay();
    };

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
                        <Recuerdos
                            canciones={canciones}
                            esAdmin={auth.currentUser?.email === config.admin}
                            onAbrir={abrirRecuerdo}
                        />
                    </section>

                    <section className={clase('explorar')}>
                        {seccion('Nuestra Playlist', [...canciones].reverse())}
                    </section>

                    <section className={clase('biblioteca')}>
                        {seccion('Más Canciones bb', canciones)}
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
                videoVisible={videoVisible}
                onAlternarVideo={alternarVideo}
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
