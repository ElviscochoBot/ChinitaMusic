import { ChevronLeft, Volume2 } from 'lucide-react';
import PlayButton from '../atoms/PlayButton.jsx';
import formatearTiempo from '../../utils/formatearTiempo.js';

export default function Player({
    cancion, reproduciendo, tiempoActual, duracion, volumen,
    audioProps, onAlternar, onAnterior, onProgreso, onVolumen,
}) {
    return (
        <footer className="player">
            <div className="player-botones">
                <button type="button" id="btn-anterior" onClick={onAnterior} aria-label="Reiniciar canción">
                    <ChevronLeft size={25} />
                </button>
                <PlayButton reproduciendo={reproduciendo} onClick={onAlternar} />
            </div>

            <div className="cancion-actual">
                <img src={cancion ? cancion.imagen : '/ytmusic_logo.png'} alt="Carátula" />
                <div>
                    <h4>{cancion ? cancion.titulo : 'Elige una canción'}</h4>
                    <p>{cancion ? cancion.subtitulo : '---'}</p>
                </div>
            </div>

            <div className="controles-player">
                <span>{formatearTiempo(tiempoActual)}</span>
                <input
                    type="range"
                    id="barra-progreso"
                    min="0"
                    max="100"
                    value={duracion ? (tiempoActual / duracion) * 100 : 0}
                    onChange={onProgreso}
                    aria-label="Progreso"
                />
                <span>{formatearTiempo(duracion)}</span>
            </div>

            <div className="control-volumen">
                <Volume2 size={18} />
                <input
                    type="range"
                    id="barra-volumen"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volumen}
                    onChange={onVolumen}
                    aria-label="Volumen"
                />
            </div>

            <audio {...audioProps} />
        </footer>
    );
}