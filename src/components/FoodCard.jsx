
function FoodCard({ nazwa, opis, zdjecie, onShowRecipe }) {
    return (
        <article className="card">
            <img
                src={import.meta.env.BASE_URL + "images/" + zdjecie}
                alt={nazwa}
            />
            <div className="card-content">
                <h3>{nazwa}</h3>
                <p>{opis}</p>
                <button type="button" onClick={onShowRecipe}>
                    Zobacz przepis
                </button>
            </div>
        </article>
    );
}

export default FoodCard;
