// La app principal, algunos comentarios fueron asistidos por AI

// Dependencias de React, tokens de diseño y datos simulados
import { useState } from 'react';
import './styles/tokens.css';
import {
    SECCIONES_INICIO, SECCIONES_EXPLORAR, PLAYLISTS_USUARIO,
    VOLVER_A_ESCUCHAR, MOODS, USUARIO, BIBLIOTECA,
} from './data/mockData.js';

// Hook del reproductor, componentes de la interfaz y hoja de estilos principal
import useAudioPlayer from './hooks/useAudioPlayer.js';
import Sidebar from './components/organisms/Sidebar.jsx';
import Navbar from './components/organisms/Navbar.jsx';
import FeaturedSection from './components/organisms/FeaturedSection.jsx';
import CardSection from './components/organisms/CardSection.jsx';
import Player from './components/organisms/Player.jsx';
import './stylesheet.css';

// Componente raíz de la aplicación
export default function App() {
    // Controla si la barra lateral está colapsada (inicia colapsada en móviles)
    const [sidebarColapsada, setSidebarColapsada] = useState(
        () => window.matchMedia('(max-width: 768px)').matches
    );

    // Controla el estado de sesión y la vista activa actual
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [pantallaActiva, setPantallaActiva] = useState('inicio');

    // Inicializa la lógica y estado del reproductor de audio
    const player = useAudioPlayer();

    // Alterna el inicio de sesión y redirige a inicio al salir desde pantallas privadas
    const alternarSesion = () => {
        const enPantallaPrivada = pantallaActiva === 'biblioteca' || pantallaActiva === 'historial';
        if (isLoggedIn && enPantallaPrivada) setPantallaActiva('inicio');
        setIsLoggedIn(!isLoggedIn);
    };

    // Filtra las secciones disponibles según si el usuario tiene sesión activa
    const visibles = (secciones) => secciones.filter((s) => isLoggedIn || !s.requiereSesion);

    return (
        <>
            {/* Barra de navegación superior */}
            <Navbar
                isLoggedIn={isLoggedIn}
                usuario={USUARIO}
                setSidebarColapsada={setSidebarColapsada}
                onAlternarSesion={alternarSesion}
            />

            {/* Contenedor principal con barra lateral y contenido */}
            <div className="layout">
                {/* Fondo decorativo con gradiente */}
                <div className="fondo-gradiente"></div>

                {/* Capa superpuesta para cerrar la barra lateral al hacer clic fuera */}
                {!sidebarColapsada && (
                    <div className="sidebar-overlay" onClick={() => setSidebarColapsada(true)} />
                )}

                {/* Menú lateral de navegación y playlists del usuario */}
                <Sidebar
                    colapsada={sidebarColapsada}
                    pantallaActiva={pantallaActiva}
                    onCambiarPantalla={setPantallaActiva}
                    isLoggedIn={isLoggedIn}
                    playlists={PLAYLISTS_USUARIO}
                />

                {/* Área principal que alterna entre las distintas pantallas */}
                <main>
                    {/* Pantalla de inicio con sección destacada y recomendaciones */}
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

                    {/* Pantalla para explorar nuevo contenido */}
                    <section id="explorar" className={`pantalla ${pantallaActiva === 'explorar' ? 'seleccionada' : ''}`}>
                        {visibles(SECCIONES_EXPLORAR).map((s) => (
                            <CardSection key={s.id} titulo={s.titulo} items={s.items} onSeleccionar={player.reproducirCancion} />
                        ))}
                    </section>

                    {/* Pantalla con la biblioteca guardada del usuario */}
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

                    {/* Pantalla con el historial de canciones reproducidas */}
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

                    {/* Pantalla dedicada a las playlists */}
                    <section id="playlists" className={`pantalla ${pantallaActiva === 'playlists' ? 'seleccionada' : ''}`}>
                        <h1>Playlists</h1>
                    </section>
                </main>
            </div>

            {/* Barra inferior con controles de reproducción */}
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