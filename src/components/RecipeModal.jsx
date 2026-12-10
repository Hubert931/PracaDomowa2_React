function RecipeModal({ otwarty, potrawa, przepis, onClose }) {
    if (!otwarty) {
        return null;
    }

    return (
        <div className="okno-przepisu" onClick={onClose}>
            <div
                className="zawartosc-przepisu"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    id="zamknij-przepis"
                    type="button"
                    onClick={onClose}
                    aria-label="Zamknij przepis"
                >
                    &times;
                </button>

                <h2>{potrawa}</h2>
                <p>{przepis}</p>
            </div>
        </div>
    );
}

export default RecipeModal;