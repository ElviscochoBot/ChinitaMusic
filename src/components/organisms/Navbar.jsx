import { Menu } from 'lucide-react';
import SearchBar from '../molecules/SearchBar.jsx';
import ProfileMenu from '../molecules/ProfileMenu.jsx';

export default function Navbar({ isLoggedIn, usuario, setSidebarColapsada, onAlternarSesion }) {
    return (
        <header className="topbar">
            <button
                type="button"
                className="btn-sidebar"
                onClick={() => setSidebarColapsada((v) => !v)}
                aria-label="Mostrar u ocultar menú"
            >
                <Menu size={20} />
            </button>

            <picture>
                <img className="logo" alt="YouTube Music" src="/on_platform_logo_dark.svg" />
            </picture>

            <SearchBar />

            <div className="perfil-grupo">
                {isLoggedIn && <span className="perfil-nombre">{usuario.nombre}</span>}
                <ProfileMenu
                    isLoggedIn={isLoggedIn}
                    usuario={usuario}
                    onAlternarSesion={onAlternarSesion}
                />
            </div>
        </header>
    );
}