
import { useState } from "react";

function TravelCalculator() {
    const [liczbaOsob, setLiczbaOsob] = useState(2);
    const [liczbaDni, setLiczbaDni] = useState(7);
    const [transport, setTransport] = useState(800);
    const [nocleg, setNocleg] = useState(150);
    const [jedzenie, setJedzenie] = useState(100);
    const [atrakcje, setAtrakcje] = useState(250);
    function resetujKalkulator() {
    setLiczbaOsob(2);
    setLiczbaDni(7);
    setTransport(800);
    setNocleg(150);
    setJedzenie(100);
    setAtrakcje(250);
}

    const kosztNoclegu = nocleg * liczbaDni * liczbaOsob;
    const kosztJedzenia = jedzenie * liczbaDni * liczbaOsob;
    const kosztAtrakcji = atrakcje * liczbaOsob;

    const calkowityKoszt =
        transport +
        kosztNoclegu +
        kosztJedzenia +
        kosztAtrakcji;

    const kosztNaOsobe = calkowityKoszt / liczbaOsob;

    return (
        <section id="kalkulator">
            <h2>Kalkulator kosztów podróży</h2>

            <p>
                Zaplanuj budżet swojej wycieczki do Hiszpanii!
            </p>

            <div className="calculator-layout">
                <div className="calculator-form">
                    <label>
                        Liczba osób:
                        <input
                            type="number"
                            min="1"
                            value={liczbaOsob}
                            onChange={(e) => setLiczbaOsob(Math.max(1, Number(e.target.value)))}
                        />
                    </label>

                    <label>
                        Liczba dni:
                        <input
                            type="number"
                            min="1"
                            value={liczbaDni}
                            onChange={(e) => setLiczbaDni(Math.max(1, Number(e.target.value)))}
                        />
                    </label>

                    <label>
                        Koszt transportu dla wszystkich osób (zł):
                        <input
                            type="number"
                            min="0"
                            value={transport}
                            onChange={(e) => setTransport(Math.max(0, Number(e.target.value)))}
                        />
                    </label>

                    <label>
                        Koszt noclegu za osobę za jedną noc (zł):
                        <input
                            type="number"
                            min="0"
                            value={nocleg}
                            onChange={(e) => setNocleg(Math.max(0, Number(e.target.value)))}
                        />
                    </label>

                    <label>
                        Dzienny koszt jedzenia na osobę (zł):
                        <input
                            type="number"
                            min="0"
                            value={jedzenie}
                            onChange={(e) => setJedzenie(Math.max(0, Number(e.target.value)))}
                        />
                    </label>

                    <label>
                        Koszt atrakcji na osobę (zł):
                        <input
                            type="number"
                            min="0"
                            value={atrakcje}
                            onChange={(e) => setAtrakcje(Math.max(0, Number(e.target.value)))}
                        />
                    </label>
                </div>
                
                <div className="calculator-results">
                    <h3>Podsumowanie kosztów podróży</h3>

                    <p>
                        Transport: <strong>{transport.toFixed(2)} zł</strong>
                    </p>

                    <p>
                        Noclegi: <strong>{kosztNoclegu.toFixed(2)} zł</strong>
                    </p>

                    <p>
                        Wyżywienie: <strong>{kosztJedzenia.toFixed(2)} zł</strong>
                    </p>

                    <p>
                        Atrakcje: <strong>{kosztAtrakcji.toFixed(2)} zł</strong>
                    </p>

                    <div className="calculator-total">
                        <h3>Łączny koszt:</h3>
                        <p>{calkowityKoszt.toFixed(2)} zł</p>

                        <h3>Koszt na jedną osobę:</h3>
                        <p>{kosztNaOsobe.toFixed(2)} zł</p>
                    </div>
                    <button
                        type="button"
                        className="calculator-reset"
                        onClick={resetujKalkulator}
                    >
                        Przywróć wartości początkowe
                    </button>
                </div>
            </div>

        </section>
    );
}

export default TravelCalculator;
