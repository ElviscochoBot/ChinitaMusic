export default function Sidebar({ opciones, pantallaActiva, onCambiarPantalla }) {
    return (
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

            {opciones.map((opcion) => (
                <div key={opcion.id}>
                    <button
                        className={pantallaActiva === opcion.id ? 'seleccionada' : ''}
                        onClick={() => onCambiarPantalla(opcion.id)}
                    >
                        {opcion.label}
                    </button>
                </div>
            ))}
        </div>
    );
}