import Card from '../molecules/Card.jsx';

export default function CardSection({ titulo, items, onSeleccionar }) {
    return (
        <section className="card-section">
            <h2 className="row-title">{titulo}</h2>
            <div className="card-row">
                {items.map((item) => (
                    <Card key={item.id} item={item} onClick={onSeleccionar} />
                ))}
            </div>
        </section>
    );
}