function RecipeModal({ otwarty, potrawa, przepis, onClose }) {
    if (!otwarty) {
        return null;
    }

    return (
        <div className="recipe-modal">
            <div className="recipe-modal-content">
                <button
                    className="close-modal"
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