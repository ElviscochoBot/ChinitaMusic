import { Home, Compass, Library, History, Plus, ListMusic } from 'lucide-react';

export const OPCIONES = [
    { id: 'inicio',     label: 'Inicio',     icono: Home,    requiereSesion: false },
    { id: 'explorar',   label: 'Explorar',   icono: Compass, requiereSesion: false },
    { id: 'biblioteca', label: 'Biblioteca', icono: Library, requiereSesion: true },
    { id: 'historial',  label: 'Historial',  icono: History, requiereSesion: true },
];