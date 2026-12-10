
function FoodCard({ nazwa, opis, zdjecie, onShowRecipe }) {
    return (
        <article className="card">
            <img
                src={import.meta.env.BASE_URL + "images/" + zdjecie}
                alt={nazwa}
            />
            <h3>{nazwa}</h3>
            <p>{opis}</p>
            <button type="button" onClick={onShowRecipe}>
                Zobacz przepis
            </button>
        </article>
    );
}

export default FoodCard;
