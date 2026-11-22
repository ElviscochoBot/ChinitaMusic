import { Play, Pause } from 'lucide-react';

export default function PlayButton({ reproduciendo = false, onClick, size = 'md', className = '', label }) {
    return (
        <button
            type="button"
            className={`play-button play-button--${size} ${className}`}
            onClick={onClick}
            aria-label={label ?? (reproduciendo ? 'Pausar' : 'Reproducir')}
        >
            {reproduciendo ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
        </button>
    );
}