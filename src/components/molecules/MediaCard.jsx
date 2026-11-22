import PlayButton from '../atoms/PlayButton.jsx';
import ExplicitBadge from '../atoms/ExplicitBadge.jsx';

export default function MediaCard({ item, onPlay }) {
    const esPlaylist = item.formato === 'playlist';

    return (
        <article className={`media-card media-card--${item.formato}`}>
            <div className="media-portada" onClick={() => onPlay?.(item)}>
                {esPlaylist ? (
                    <div className="collage">
                        {item.imagenes.slice(0, 4).map((src, i) => (
                            <img key={i} src={src} alt="" />
                        ))}
                    </div>
                ) : (
                    <>
                        <img src={item.imagen} alt={item.titulo} />
                        <PlayButton className="play-button--overlay" label={`Reproducir ${item.titulo}`} />
                    </>
                )}
            </div>

            <div className="media-info">
                <h3 title={item.titulo}>{item.titulo}</h3>
                <p>
                    {item.explicito && <ExplicitBadge />}
                    {item.formato === 'cuadrada' ? `${item.tipo} • ` : ''}
                    {item.subtitulo}
                </p>
            </div>
        </article>
    );
}