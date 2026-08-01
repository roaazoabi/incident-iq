import "../styles/card.css";

function SectionCard({ title, children }) {
    return (
        <section className="section-card">
            <h3>{title}</h3>

            {children}
        </section>
    );
}

export default SectionCard;