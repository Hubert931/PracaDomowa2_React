
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import CityCard from "./components/CityCard";
import AttractionCard from "./components/AttractionCard";
import FoodCard from "./components/FoodCard";
import Quiz from "./components/Quiz";
import Footer from "./components/Footer";

function App() {
    const miasta = [
        {
            nazwa: "Barcelona",
            opis: "Miasto słynące z niezwykłej architektury Antoniego Gaudiego.",
            zdjecie: "barcelona.jpg"
        },
        {
            nazwa: "Madryt",
            opis: "Stolica Hiszpanii, pełna muzeów, zabytków i pięknych placów.",
            zdjecie: "madryt.jpg"
        },
        {
            nazwa: "Sewilla",
            opis: "Miasto flamenco, pięknych pałaców i andaluzyjskiej kultury.",
            zdjecie: "sewilla.jpg"
        },
        {
            nazwa: "Walencja",
            opis: "Miasto znane z paelli i nowoczesnej architektury.",
            zdjecie: "walencja.jpg"
        },
        {
            nazwa: "Grenada",
            opis: "Miasto, w którym znajduje się słynny kompleks Alhambra.",
            zdjecie: "grenada.jpg"
        },
        {
            nazwa: "Malaga",
            opis: "Nadmorskie miasto z pięknymi plażami i zabytkami.",
            zdjecie: "malaga.jpg"
        }
    ];

    const atrakcje = [
        {
            nazwa: "Sagrada Familia",
            opis: "Niezwykła bazylika zaprojektowana przez Antoniego Gaudiego.",
            zdjecie: "sagrada-familia.jpg"
        },
        {
            nazwa: "Camp Nou",
            opis: "Słynny stadion piłkarski w Barcelonie.",
            zdjecie: "camp-nou.jpg"
        },
        {
            nazwa: "Alhambra",
            opis: "Zachwycający kompleks pałacowy w Grenadzie.",
            zdjecie: "alhambra.jpg"
        },
        {
            nazwa: "Plaza de España",
            opis: "Jeden z najbardziej rozpoznawalnych placów w Sewilli.",
            zdjecie: "plaza-de-espana.jpg"
        },
        {
            nazwa: "Miasto Sztuki i Nauki",
            opis: "Nowoczesny kompleks architektoniczny w Walencji.",
            zdjecie: "miasto-sztuki.jpg"
        },
        {
            nazwa: "Pałac Królewski",
            opis: "Reprezentacyjna rezydencja królewska w Madrycie.",
            zdjecie: "palac-madryt.jpg"
        }
    ];

    const potrawy = [
        {
            nazwa: "Paella",
            opis: "Tradycyjne danie ryżowe z dodatkami, pochodzące z Walencji.",
            zdjecie: "paella.jpg"
        },
        {
            nazwa: "Tortilla española",
            opis: "Hiszpański omlet z ziemniakami i jajkami.",
            zdjecie: "tortilla.jpg"
        },
        {
            nazwa: "Churros",
            opis: "Smażone ciasto podawane często z gorącą czekoladą.",
            zdjecie: "churros.jpg"
        },
        {
            nazwa: "Patatas bravas",
            opis: "Smażone ziemniaki podawane z pikantnym sosem.",
            zdjecie: "patatas.jpg"
        },
        {
            nazwa: "Gazpacho",
            opis: "Orzeźwiająca, chłodna zupa pomidorowa.",
            zdjecie: "gazpacho.jpg"
        },
        {
            nazwa: "Pulpo a la gallega",
            opis: "Ośmiornica przygotowywana po galicyjsku.",
            zdjecie: "pulpo.jpg"
        }
    ];

    return (
        <>
            <Header />
            <Navigation />

            <main>
                <section id="o-hiszpanii">
                    <h2>O Hiszpanii</h2>
                    <p>
                        Hiszpania to kraj położony w południowo-zachodniej Europie.
                        Zachwyca kulturą, historią, architekturą i pięknymi
                        krajobrazami.
                    </p>
                </section>

                <section id="miasta">
                    <h2>Najpiękniejsze miasta Hiszpanii</h2>
                    <div className="cards-container">
                        {miasta.map((miasto) => (
                            <CityCard key={miasto.nazwa} {...miasto} />
                        ))}
                    </div>
                    <Quiz />
                </section>

                <section id="atrakcje">
                    <h2>Największe atrakcje</h2>
                    <div className="cards-container">
                        {atrakcje.map((atrakcja) => (
                            <AttractionCard
                                key={atrakcja.nazwa}
                                {...atrakcja}
                            />
                        ))}
                    </div>
                </section>

                <section id="kuchnia">
                    <h2>Hiszpańska kuchnia</h2>
                    <div className="cards-container">
                        {potrawy.map((potrawa) => (
                            <FoodCard key={potrawa.nazwa} {...potrawa} />
                        ))}
                    </div>
                </section>

                <section id="ciekawostki">
                    <h2>Ciekawostki o Hiszpanii</h2>
                    <ul>
                        <li>Hiszpania słynie z tradycji flamenco.</li>
                        <li>W Hiszpanii znajduje się wiele pięknych plaż.</li>
                        <li>Paella pochodzi z regionu Walencji.</li>
                    </ul>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default App;
