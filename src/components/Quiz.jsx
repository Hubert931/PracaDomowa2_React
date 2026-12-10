
import { useState } from "react";

const pytania = [
    {
        pytanie: "Jak nazywa się stolica Hiszpanii?",
        odpowiedzi: ["Barcelona", "Madryt", "Sewilla"],
        poprawna: "Madryt"
    },
    {
        pytanie: "Który znany architekt zaprojektował Sagradę Familię?",
        odpowiedzi: ["Antoni Gaudí", "Pablo Picasso", "Salvador Dalí"],
        poprawna: "Antoni Gaudí"
    },
    {
        pytanie: "Z którego regionu Hiszpanii pochodzi paella?",
        odpowiedzi: ["Andaluzja", "Katalonia", "Walencja"],
        poprawna: "Walencja"
    },
    {
        pytanie: "Jak nazywa się słynny pałac w Granadzie?",
        odpowiedzi: ["Alhambra", "Escorial", "Alcázar"],
        poprawna: "Alhambra"
    },
    {
        pytanie: "Jak nazywa się tradycyjny hiszpański taniec?",
        odpowiedzi: ["Tango", "Flamenco", "Samba"],
        poprawna: "Flamenco"
    }
];

function Quiz() {
    const [numerPytania, setNumerPytania] = useState(0);
    const [odpowiedz, setOdpowiedz] = useState("");
    const [punkty, setPunkty] = useState(0);
    const [sprawdzono, setSprawdzono] = useState(false);
    const [zakonczono, setZakonczono] = useState(false);

    const aktualnePytanie = pytania[numerPytania];

    function sprawdzOdpowiedz() {
        if (odpowiedz === "") return;

        if (odpowiedz === aktualnePytanie.poprawna) {
            setPunkty(punkty + 1);
        }

        setSprawdzono(true);
    }

    function nastepnePytanie() {
        if (numerPytania + 1 < pytania.length) {
            setNumerPytania(numerPytania + 1);
            setOdpowiedz("");
            setSprawdzono(false);
        } else {
            setZakonczono(true);
        }
    }

    function rozpocznijPonownie() {
        setNumerPytania(0);
        setOdpowiedz("");
        setPunkty(0);
        setSprawdzono(false);
        setZakonczono(false);
    }

    return (
        <section className="quiz">
            <h2>Sprawdź swoją wiedzę o Hiszpanii!</h2>

            {zakonczono ? (
                <div className="quiz-wynik">
                    <h3>Quiz zakończony!</h3>
                    <p>
                        Twój wynik: <strong>{punkty} / {pytania.length}</strong>
                    </p>
                    <button type="button" onClick={rozpocznijPonownie}>
                        Zagraj ponownie
                    </button>
                </div>
            ) : (
                <>
                    <p className="quiz-postep">
                        Pytanie {numerPytania + 1} z {pytania.length}
                    </p>

                    <h3>{aktualnePytanie.pytanie}</h3>

                    <div className="quiz-odpowiedzi">
                        {aktualnePytanie.odpowiedzi.map((miasto) => (
                            <label key={miasto}>
                                <input
                                    type="radio"
                                    name="odpowiedz"
                                    value={miasto}
                                    checked={odpowiedz === miasto}
                                    disabled={sprawdzono}
                                    onChange={(e) => setOdpowiedz(e.target.value)}
                                />
                                {miasto}
                            </label>
                        ))}
                    </div>

                    {sprawdzono && (
                        <p className="quiz-informacja">
                            {odpowiedz === aktualnePytanie.poprawna
                                ? "Brawo! To poprawna odpowiedź!"
                                : `Niestety! Poprawna odpowiedź to: ${aktualnePytanie.poprawna}.`}
                        </p>
                    )}

                    {!sprawdzono ? (
                        <button type="button" onClick={sprawdzOdpowiedz}>
                            Sprawdź odpowiedź
                        </button>
                    ) : (
                        <button type="button" onClick={nastepnePytanie}>
                            {numerPytania + 1 === pytania.length
                                ? "Zobacz wynik"
                                : "Następne pytanie"}
                        </button>
                    )}
                </>
            )}
        </section>
    );
}

export default Quiz;
