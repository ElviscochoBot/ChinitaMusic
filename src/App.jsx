import { useState } from 'react';
import './styles/tokens.css';
import {
    SECCIONES_INICIO, SECCIONES_EXPLORAR, PLAYLISTS_USUARIO,
    VOLVER_A_ESCUCHAR, MOODS, USUARIO, BIBLIOTECA,
} from './data/mockData.js';
import useAudioPlayer from './hooks/useAudioPlayer.js';
import Sidebar from './components/organisms/Sidebar.jsx';
import Navbar from './components/organisms/Navbar.jsx';
import FeaturedSection from './components/organisms/FeaturedSection.jsx';
import CardSection from './components/organisms/CardSection.jsx';
import Player from './components/organisms/Player.jsx';
import './stylesheet.css';

export default function App() {
    const [sidebarColapsada, setSidebarColapsada] = useState(
        () => window.matchMedia('(max-width: 768px)').matches
    );
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [pantallaActiva, setPantallaActiva] = useState('inicio');

    const player = useAudioPlayer();

    const alternarSesion = () => {
        const enPantallaPrivada = pantallaActiva === 'biblioteca' || pantallaActiva === 'historial';
        if (isLoggedIn && enPantallaPrivada) setPantallaActiva('inicio');
        setIsLoggedIn(!isLoggedIn);
    };

    const visibles = (secciones) => secciones.filter((s) => isLoggedIn || !s.requiereSesion);

    return (
        <>
            <Navbar
                isLoggedIn={isLoggedIn}
                usuario={USUARIO}
                setSidebarColapsada={setSidebarColapsada}
                onAlternarSesion={alternarSesion}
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
                    isLoggedIn={isLoggedIn}
                    playlists={PLAYLISTS_USUARIO}
                />

                <main>
                    <section id="inicio" className={`pantalla ${pantallaActiva === 'inicio' ? 'seleccionada' : ''}`}>
                        <FeaturedSection
                            data={isLoggedIn ? VOLVER_A_ESCUCHAR : { ...VOLVER_A_ESCUCHAR, titulo: 'Descubre música' }}
                            moods={MOODS}
                            personalizada={isLoggedIn}
                            usuario={USUARIO}
                            onReproducir={player.reproducirCancion}
                        />
                        {visibles(SECCIONES_INICIO).map((s) => (
                            <CardSection key={s.id} titulo={s.titulo} items={s.items} onSeleccionar={player.reproducirCancion} />
                        ))}
                    </section>

                    <section id="explorar" className={`pantalla ${pantallaActiva === 'explorar' ? 'seleccionada' : ''}`}>
                        {visibles(SECCIONES_EXPLORAR).map((s) => (
                            <CardSection key={s.id} titulo={s.titulo} items={s.items} onSeleccionar={player.reproducirCancion} />
                        ))}
                    </section>

                    <section id="biblioteca" className={`pantalla ${pantallaActiva === 'biblioteca' ? 'seleccionada' : ''}`}>
                        <h1>Biblioteca</h1>
                        {visibles(BIBLIOTECA).length > 0 ? (
                            visibles(BIBLIOTECA).map((s) => (
                                <CardSection key={s.id} titulo={s.titulo} items={s.items} onSeleccionar={player.reproducirCancion} />
                            ))
                        ) : (
                            <h1>Biblioteca</h1>
                        )}
                    </section>

                    <section id="historial" className={`pantalla ${pantallaActiva === 'historial' ? 'seleccionada' : ''}`}>
                        {player.historial.length > 0 ? (
                            <CardSection
                                titulo="Escuchado recientemente"
                                items={player.historial}
                                onSeleccionar={player.reproducirCancion}
                            />
                        ) : (
                            <h1>Historial vacío</h1>
                        )}
                    </section>

                    <section id="playlists" className={`pantalla ${pantallaActiva === 'playlists' ? 'seleccionada' : ''}`}>
                        <h1>Playlists</h1>
                    </section>
                </main>
            </div>

            <Player
                cancion={player.cancionActual}
                reproduciendo={player.reproduciendo}
                tiempoActual={player.tiempoActual}
                duracion={player.duracion}
                volumen={player.volumen}
                audioProps={player.audioProps}
                onAlternar={player.alternarPlay}
                onAnterior={player.reiniciar}
                onProgreso={player.cambiarProgreso}
                onVolumen={player.cambiarVolumen}
            />
        </>
    );
}