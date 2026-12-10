
function AttractionCard({ nazwa, opis, zdjecie }) {
    return (
        <article className="card">
            <img
                src={import.meta.env.BASE_URL + "images/" + zdjecie}
                alt={nazwa}
            />
            <div className="card-content">
                <h3>{nazwa}</h3>
                <p>{opis}</p>
            </div>
        </article>
    );
}

export default AttractionCard;
