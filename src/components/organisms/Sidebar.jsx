import { Home, Compass, Library, History, Plus, ListMusic } from 'lucide-react';

const OPCIONES = [
    { id: 'inicio',     label: 'Principal', icono: Home, requiereSesion: false },
    { id: 'explorar',   label: 'Explorar',   icono: Compass, requiereSesion: false },
    { id: 'biblioteca', label: 'Biblioteca', icono: Library, requiereSesion: true },
    { id: 'historial',  label: 'Historial',  icono: History, requiereSesion: true },
];

export default function Sidebar({ colapsada, pantallaActiva, onCambiarPantalla, isLoggedIn, playlists }) {

    const opcionesVisibles = OPCIONES.filter((o) => isLoggedIn || !o.requiereSesion);

    return (
        <aside className={`sidebar-menu ${colapsada ? 'colapsada' : ''}`}>

            <nav>
                {opcionesVisibles.map((opcion) => {
                    const Icono = opcion.icono;
                    return(
                        <div key={opcion.id}>
                            <button
                                className={pantallaActiva === opcion.id ? 'seleccionada' : ''}
                                onClick={() => onCambiarPantalla(opcion.id)}
                            >
                                <Icono size={20}/>
                                <span>{opcion.label}</span>
                            </button>
                        </div>
                    );
                })}
            </nav>

            <hr className="sidebar-separador" />

            {isLoggedIn && (
                
                <div className="sidebar-personalized">

                    {() => onCambiarPantalla('inicio')}

                    <button className="btn-nueva-playlist">
                        <Plus size={20} />
                        <span>Nueva playlist</span>
                    </button>

                    {playlists.map((playlist) => (
                        <button key={playlist.id} className="item-playlist">
                            <ListMusic size={18} />
                            <span>{playlist.titulo}</span>
                        </button>
                    ))}
                </div>
            )}
        </aside>
    );
}