import { useState, useRef, useEffect } from 'react';

let apiYouTube;
function cargarApiYouTube() {
    apiYouTube ??= new Promise((resolve) => {
        if (window.YT?.Player) return resolve(window.YT);
        window.onYouTubeIframeAPIReady = () => resolve(window.YT);
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(script);
    });
    return apiYouTube;
}

export default function useAudioPlayer(cola) {
    const contenedorRef = useRef(null);
    const ytRef = useRef(null);
    const colaRef = useRef(cola);
    const actualRef = useRef(null);
    const erroresRef = useRef(0);

    const [listo, setListo] = useState(false);
    const [cancionActual, setCancionActual] = useState(null);
    const [reproduciendo, setReproduciendo] = useState(false);
    const [tiempoActual, setTiempoActual] = useState(0);
    const [duracion, setDuracion] = useState(0);
    const [volumen, setVolumen] = useState(0.5);
    const [historial, setHistorial] = useState([]);

    useEffect(() => {
        colaRef.current = cola;
    }, [cola]);

    const reproducirCancion = (cancion) => {
        actualRef.current = cancion;
        setCancionActual(cancion);
        setTiempoActual(0);
        setDuracion(0);
        setHistorial((prev) => [cancion, ...prev.filter((i) => i.id !== cancion.id)]);
        ytRef.current?.loadVideoById(cancion.videoId);
        document.title = `${cancion.titulo} · Nuestra música`;
    };

    const siguiente = () => {
        const lista = colaRef.current;
        if (!lista.length) return;
        const i = lista.findIndex((c) => c.id === actualRef.current?.id);
        reproducirCancion(lista[(i + 1) % lista.length]);
    };

    // Los eventos de YouTube necesitan la versión más reciente de "siguiente"
    const siguienteRef = useRef(siguiente);
    useEffect(() => {
        siguienteRef.current = siguiente;
    });

    useEffect(() => {
        let cancelado = false;
        let player;
        const contenedor = contenedorRef.current;

        cargarApiYouTube().then((YT) => {
            if (cancelado) return;
            const hueco = document.createElement('div');
            contenedor.appendChild(hueco);
            player = new YT.Player(hueco, {
                width: '100%',
                height: '100%',
                playerVars: { playsinline: 1, rel: 0 },
                events: {
                    onReady: () => {
                        ytRef.current = player;
                        setListo(true);
                    },
                    onStateChange: ({ data }) => {
                        setReproduciendo(data === YT.PlayerState.PLAYING);
                        if (data === YT.PlayerState.PLAYING) erroresRef.current = 0;
                        if (data === YT.PlayerState.ENDED) siguienteRef.current();
                    },
                    // Si un video no permite insertarse, salta al siguiente
                    onError: () => {
                        erroresRef.current += 1;
                        if (erroresRef.current < 5) siguienteRef.current();
                    },
                },
            });
        });

        return () => {
            cancelado = true;
            ytRef.current = null;
            player?.destroy();
            contenedor.replaceChildren();
        };
    }, []);

    useEffect(() => {
        if (listo) ytRef.current?.setVolume(volumen * 100);
    }, [volumen, listo]);

    useEffect(() => {
        const id = setInterval(() => {
            const yt = ytRef.current;
            if (!yt || !actualRef.current) return;
            setTiempoActual(yt.getCurrentTime() || 0);
            setDuracion(yt.getDuration() || 0);
        }, 500);
        return () => clearInterval(id);
    }, []);

    const alternarPlay = () => {
        if (!cancionActual) return;
        if (reproduciendo) ytRef.current?.pauseVideo();
        else ytRef.current?.playVideo();
    };

    const reiniciar = () => ytRef.current?.seekTo(0, true);

    const cambiarProgreso = (e) => {
        if (duracion) ytRef.current?.seekTo((e.target.value / 100) * duracion, true);
    };

    const cambiarVolumen = (e) => setVolumen(parseFloat(e.target.value));

    return {
        contenedorRef, listo, cancionActual, reproduciendo, tiempoActual, duracion, volumen,
        historial, reproducirCancion, siguiente, alternarPlay, reiniciar, cambiarProgreso,
        cambiarVolumen,
    };
}
