import { useState, useRef, useEffect } from 'react';

export default function useAudioPlayer() {
    const audioRef = useRef(null);
    const [cancionActual, setCancionActual] = useState(null);
    const [reproduciendo, setReproduciendo] = useState(false);
    const [tiempoActual, setTiempoActual] = useState(0);
    const [duracion, setDuracion] = useState(0);
    const [volumen, setVolumen] = useState(0.5);
    const [historial, setHistorial] = useState([]);

    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volumen;
    }, [volumen]);

    useEffect(() => {
        if (cancionActual) document.title = `YouTube Music - ${cancionActual.titulo}`;
    }, [cancionActual]);

    const intentarPlay = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (!audio.getAttribute('src')) {  
            audio.pause();
            return;
        }
        audio.play().catch(() => {});
    };

    const reproducirCancion = (cancion) => {
        setCancionActual(cancion);
        setHistorial((prev) => [cancion, ...prev.filter((i) => i.id !== cancion.id)]);
        setTimeout(intentarPlay, 0); 
    };

    const alternarPlay = () => {
        const audio = audioRef.current;
        if (!cancionActual || !audio) return;
        if (audio.paused) intentarPlay();
        else audio.pause();
    };

    const reiniciar = () => {
        if (audioRef.current) audioRef.current.currentTime = 0;
    };

    const cambiarProgreso = (e) => {
        if (audioRef.current && duracion) {
            audioRef.current.currentTime = (e.target.value / 100) * duracion;
        }
    };

    const cambiarVolumen = (e) => setVolumen(parseFloat(e.target.value));

    const audioProps = {
        ref: audioRef,
        src: cancionActual?.audio,
        onPlay: () => setReproduciendo(true),
        onPause: () => setReproduciendo(false),
        onEnded: () => setReproduciendo(false),
        onTimeUpdate: (e) => setTiempoActual(e.target.currentTime),
        onLoadedMetadata: (e) => setDuracion(e.target.duration),
    };

    return {
        cancionActual, reproduciendo, tiempoActual, duracion, volumen, historial,
        audioProps, reproducirCancion, alternarPlay, reiniciar, cambiarProgreso, cambiarVolumen,
    };
}