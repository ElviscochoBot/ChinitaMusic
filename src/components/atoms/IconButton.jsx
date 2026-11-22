export default function IconButton({ icon: Icono, label, onClick, size = 20, className = '' }) {
    return (
        <button
            type="button"
            className={`icon-button ${className}`}
            onClick={onClick}
            aria-label={label}
        >
            <Icono size={size} />
        </button>
    );
}