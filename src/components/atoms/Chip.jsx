export default function Chip({ children, onClick }) {
    return (
        <button type="button" className="chip" onClick={onClick}>
            {children}
        </button>
    );
}