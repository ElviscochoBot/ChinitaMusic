export default function Card({ item, onClick }) {
    return (
        <div className="card" onClick={() => onClick?.(item)}>
            <img src={item.imagen} alt={item.titulo} />
            <h3 title={item.titulo}>{item.titulo}</h3>
            <p>{item.tipo} • {item.subtitulo}</p>
        </div>
    );
}