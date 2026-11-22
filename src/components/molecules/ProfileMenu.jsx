import { useState, useRef, useEffect } from 'react';
import { CircleUserRound, LogIn, LogOut } from 'lucide-react';

export default function ProfileMenu({ isLoggedIn, usuario, onAlternarSesion }) {
    const [abierto, setAbierto] = useState(false);
    const contenedorRef = useRef(null);

    useEffect(() => {
        if (!abierto) return;

        const cerrarAlClicFuera = (e) => {
            if (!contenedorRef.current?.contains(e.target)) setAbierto(false);
        };
        const cerrarConEscape = (e) => {
            if (e.key === 'Escape') setAbierto(false);
        };

        document.addEventListener('mousedown', cerrarAlClicFuera);
        document.addEventListener('keydown', cerrarConEscape);
        return () => {
            document.removeEventListener('mousedown', cerrarAlClicFuera);
            document.removeEventListener('keydown', cerrarConEscape);
        };
    }, [abierto]);

    const alternarSesion = () => {
        setAbierto(false);
        onAlternarSesion();
    };

    return (
        <div className="profile-menu" ref={contenedorRef}>
            <button
                type="button"
                className="btn-profile"
                onClick={() => setAbierto((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={abierto}
                aria-label="Menú de perfil"
            >
                {isLoggedIn ? (
                    <img className="usuario-pfp" src={usuario.avatar} alt="" />
                ) : (
                    <CircleUserRound size={36} />
                )}
            </button>

            {abierto && (
                <div className="profile-dropdown" role="menu">
                    {isLoggedIn && (
                        <div className="profile-cabecera">
                            <img className="profile-cabecera-img" src={usuario.avatar} alt="" />
                            <span className="profile-cabecera-nombre">{usuario.nombre}</span>
                        </div>
                    )}

                    <button type="button" role="menuitem" className="profile-opcion" onClick={alternarSesion}>
                        {isLoggedIn ? <LogOut size={18} /> : <LogIn size={18} />}
                        <span>{isLoggedIn ? 'Cerrar sesión' : 'Iniciar sesión'}</span>
                    </button>
                </div>
            )}
        </div>
    );
}