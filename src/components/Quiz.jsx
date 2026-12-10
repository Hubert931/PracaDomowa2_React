import { useState } from "react";

function Quiz() {
    const [odpowiedz, setOdpowiedz] = useState("");
    const [sprawdzono, setSprawdzono] = useState(false);

    const poprawnaOdpowiedz = "Madryt";

    function sprawdzOdpowiedz() {
        if (odpowiedz !== "") {
            setSprawdzono(true);
        }
    }

    return (
        <section className="quiz">
            <h2>Sprawdź swoją wiedzę o Hiszpanii!</h2>

            <p>Jak nazywa się stolica Hiszpanii?</p>

            {["Barcelona", "Madryt", "Sewilla"].map((miasto) => (
                <label key={miasto}>
                    <input
                        type="radio"
                        name="stolica"
                        value={miasto}
                        checked={odpowiedz === miasto}
                        onChange={(e) => {
                            setOdpowiedz(e.target.value);
                            setSprawdzono(false);
                        }}
                    />
                    {miasto}
                </label>
            ))}

            <button type="button" onClick={sprawdzOdpowiedz}>
                Sprawdź odpowiedź
            </button>

            {sprawdzono && (
                <p>
                    {odpowiedz === poprawnaOdpowiedz
                        ? "Brawo! To poprawna odpowiedź!"
                        : "Niestety, spróbuj ponownie!"}
                </p>
            )}
        </section>
    );
}

export default Quiz;