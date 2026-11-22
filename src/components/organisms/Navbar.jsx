import { Menu, CircleUserRound } from 'lucide-react';
import Searchbar from '../molecules/SearchBar';

export default function Navbar({ isLoggedIn, setSidebarColapsada, setIsLoggedIn }) {
    return (
        <header className="topbar">
            <button className="btn-sidebar" onClick={() => setSidebarColapsada(v => !v)}>
                <Menu size={20} />
            </button>
            <picture className="style-scope ytmusic-logo">
                <img className="logo" alt="logo" src="/on_platform_logo_dark.svg"/>
            </picture>

            <Searchbar />

            <div className="perfil-grupo">
                {isLoggedIn && <span className="perfil-nombre">Claudia Cortes</span>}

                <button
                    className="btn-profile"
                    onClick={() => setIsLoggedIn(v => !v)}
                    aria-label={isLoggedIn ? 'Cerrar sesión' : 'Iniciar sesión'}
                >
                    {isLoggedIn ? (
                        <img className="usuario-pfp" src="/HOTARU-CHAN.png" alt="Foto de perfil" />
                    ) : (
                        <CircleUserRound size={36} />
                    )}
                </button>
            </div>
        </header>
    );
}
