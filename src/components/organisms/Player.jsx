import { ChevronDown, ChevronUp, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import PlayButton from '../atoms/Playbutton.jsx';
import IconButton from '../atoms/IconButton.jsx';
import formatearTiempo from '../../utils/formatearTiempo.js';
import '../../styles/video.css';

export default function Player({
    contenedorRef, cancion, reproduciendo, tiempoActual, duracion, volumen,
    onAlternar, onAnterior, videoVisible, onAlternarVideo, onSiguiente, onProgreso, onVolumen,
}) {
    const porcentaje = duracion ? (tiempoActual / duracion) * 100 : 0;

    return (
        <footer className="player">
            {/* YouTube exige que el video se vea (mínimo 200 x 200) */}
            <div className={`video-panel ${videoVisible ? '' : 'video-panel--oculto'}`}>
                {cancion?.recuerdo && <p className="video-recuerdo">{cancion.recuerdo}</p>}
                <div className="video-marco" ref={contenedorRef} />
            </div>

            <input
                type="range"
                className="barra-progreso"
                min="0"
                max="100"
                step="0.1"
                value={porcentaje}
                style={{ '--progreso': `${porcentaje}%` }}
                onChange={onProgreso}
                aria-label="Progreso"
            />

            <div className="player-izq">
                <IconButton icon={SkipBack} label="Reiniciar canción" onClick={onAnterior} size={22} />
                <PlayButton
                    className="play-button--plain"
                    reproduciendo={reproduciendo}
                    onClick={onAlternar}
                />
                <IconButton icon={SkipForward} label="Siguiente" onClick={onSiguiente} size={22} />
                <span className="player-tiempo">
                    {formatearTiempo(tiempoActual)} / {formatearTiempo(duracion)}
                </span>
            </div>

            <div className="cancion-actual">
                {cancion && <img src={cancion.imagen} alt="Carátula" />}
                <div className="cancion-info">
                    <h4>{cancion ? cancion.titulo : 'Elige una canción'}</h4>
                    <p>{cancion ? cancion.subtitulo : '---'}</p>
                </div>
                {cancion && (
                    <IconButton
                        className="boton-video"
                        icon={videoVisible ? ChevronDown : ChevronUp}
                        label={videoVisible ? 'Ocultar video y pausar' : 'Mostrar video'}
                        onClick={onAlternarVideo}
                        size={24}
                    />
                )}
            </div>

            <div className="player-der">
                <div className="control-volumen">
                    <Volume2 size={20} />
                    <input
                        type="range"
                        className="barra-volumen"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volumen}
                        onChange={onVolumen}
                        aria-label="Volumen"
                    />
                </div>
            </div>
        </footer>
    );
}
