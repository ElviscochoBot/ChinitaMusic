import {
    SkipBack, SkipForward, ThumbsUp, ThumbsDown, EllipsisVertical,
    Volume2, Repeat, Shuffle, ChevronUp,
} from 'lucide-react';
import PlayButton from '../atoms/PlayButton.jsx';
import IconButton from '../atoms/IconButton.jsx';
import ExplicitBadge from '../atoms/ExplicitBadge.jsx';
import formatearTiempo from '../../utils/formatearTiempo.js';

export default function Player({
    cancion, reproduciendo, tiempoActual, duracion, volumen,
    audioProps, onAlternar, onAnterior, onProgreso, onVolumen,
}) {
    const porcentaje = duracion ? (tiempoActual / duracion) * 100 : 0;

    return (
        <footer className="player">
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
                <IconButton icon={SkipForward} label="Siguiente" size={22} />
                <span className="player-tiempo">
                    {formatearTiempo(tiempoActual)} / {formatearTiempo(duracion)}
                </span>
            </div>

            <div className="cancion-actual">
                <img src={cancion ? cancion.imagen : '/ytmusic_logo.png'} alt="Carátula" />
                <div className="cancion-info">
                    <h4>{cancion ? cancion.titulo : 'Elige una canción'}</h4>
                    <p>
                        {cancion?.explicito && <ExplicitBadge />}
                        {cancion ? cancion.subtitulo : '---'}
                    </p>
                </div>
                <div className="player-acciones">
                    <IconButton icon={ThumbsDown} label="No me gusta" />
                    <IconButton icon={ThumbsUp} label="Me gusta" />
                    <IconButton icon={EllipsisVertical} label="Más opciones" />
                </div>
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
                <IconButton icon={Repeat} label="Repetir" />
                <IconButton icon={Shuffle} label="Aleatorio" />
                <IconButton icon={ChevronUp} label="Expandir" />
            </div>

            <audio {...audioProps} />
        </footer>
    );
}