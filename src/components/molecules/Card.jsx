import PlayButton from '../atoms/PlayButton.jsx';
import ExplicitBadge from '../atoms/ExplicitBadge.jsx';

export default function Card({ item, onClick }) {
    const formato = item.formato ?? 'cuadrada';

    return (
        <article className={`card card--${formato}`} onClick={() => onClick?.(item)}>
            <div className="card-portada">
                {formato === 'playlist' ? (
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

            <div className="card-info">
                <h3 title={item.titulo}>{item.titulo}</h3>
                <p>
                    {item.explicito && <ExplicitBadge />}
                    {formato === 'cuadrada' && `${item.tipo} • `}
                    {item.subtitulo}
                </p>
            </div>
        </article>
    );
}