import { useEffect, useState } from 'react';
import { cargarPlaylist } from '../services/youtube.js';

const API_KEY = import.meta.env.VITE_YT_API_KEY;

export default function usePlaylist(playlistId, recuerdos = {}) {
    const [estado, setEstado] = useState({
        canciones: [],
        cargando: Boolean(API_KEY),
        error: API_KEY ? '' : 'Falta VITE_YT_API_KEY en el archivo .env.local',
    });

    useEffect(() => {
        if (!API_KEY) return;
        cargarPlaylist(playlistId, API_KEY)
            .then((lista) => setEstado({
                canciones: lista.map((c) => ({ ...c, recuerdo: recuerdos[c.videoId] })),
                cargando: false,
                error: '',
            }))
            .catch((e) => setEstado({ canciones: [], cargando: false, error: e.message }));
    }, [playlistId, recuerdos]);

    return estado;
}
