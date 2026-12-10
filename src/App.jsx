
import { useState } from "react";
import RecipeModal from "./components/RecipeModal";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import CityCard from "./components/CityCard";
import AttractionCard from "./components/AttractionCard";
import FoodCard from "./components/FoodCard";
import Quiz from "./components/Quiz";
import Footer from "./components/Footer";
import "./App.css";
import TravelCalculator from "./components/TravelCalculator";

function App() {
    const [wybranaPotrawa, setWybranaPotrawa] = useState(null);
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
            zdjecie: "paella.jpg",
            przepis: "Ugotuj ryż z szafranem, dodaj warzywa, owoce morza lub kurczaka. Duś całość do miękkości."
        },
        {
            nazwa: "Tortilla española",
            opis: "Hiszpański omlet z ziemniakami i jajkami.",
            zdjecie: "tortilla.jpg",
            przepis: "Obierz ziemniaki i pokrój je w cienkie plasterki. Podsmaż je z cebulą na oliwie, aż zmiękną. Roztrzep jajka, dodaj ziemniaki i cebulę, a następnie wymieszaj. Wlej całość na patelnię i smaż na małym ogniu. Gdy spód się zetnie, ostrożnie przewróć tortillę i usmaż z drugiej strony."

        },
        {
            nazwa: "Churros",
            opis: "Smażone ciasto podawane często z gorącą czekoladą.",
            zdjecie: "churros.jpg",
            przepis: "Zagotuj wodę z masłem i solą. Zdejmij garnek z ognia, wsyp mąkę i energicznie wymieszaj. Po lekkim ostudzeniu dodaj jajka i wymieszaj na gładkie ciasto. Przełóż je do rękawa cukierniczego z gwiazdkową końcówką. Wyciskaj paski ciasta na rozgrzany olej i smaż na złoty kolor. Na koniec posyp cukrem z cynamonem."

        },
        {
            nazwa: "Patatas bravas",
            opis: "Smażone ziemniaki podawane z pikantnym sosem.",
            zdjecie: "patatas.jpg",
            przepis: "Obierz ziemniaki i pokrój je w kostkę. Wymieszaj z oliwą, solą i pieprzem, a następnie piecz w temperaturze 200°C przez około 30–40 minut, aż będą złociste. W międzyczasie podsmaż czosnek, dodaj paprykę i passatę pomidorową. Gotuj kilka minut, aż sos zgęstnieje. Podawaj ziemniaki polane pikantnym sosem."
        },
        {
            nazwa: "Gazpacho",
            opis: "Orzeźwiająca, chłodna zupa pomidorowa.",
            zdjecie: "gazpacho.jpg",
            przepis: "Umyj pomidory, ogórka i paprykę. Pokrój warzywa na mniejsze kawałki. Dodaj cebulę, czosnek, oliwę, ocet, sól i pieprz. Zmiksuj wszystkie składniki na gładką masę. Wstaw zupę do lodówki na kilka godzin. Podawaj schłodzoną."
        },
        {
            nazwa: "Pulpo a la gallega",
            opis: "Ośmiornica przygotowywana po galicyjsku.",
            zdjecie: "pulpo.jpg",
            przepis: "Ugotuj ośmiornicę w osolonej wodzie z liściem laurowym, aż będzie miękka. Ugotuj ziemniaki w osobnym garnku. Pokrój ośmiornicę na kawałki, a ziemniaki w plastry. Ułóż je na talerzu, skrop oliwą z oliwek, posyp słodką papryką i gruboziarnistą solą. Podawaj na ciepło."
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
                        <FoodCard
                          key={potrawa.nazwa}
                          {...potrawa}
                          onShowRecipe={() => setWybranaPotrawa(potrawa)}
                        />
                      ))}
                    </div>
                </section>

                <RecipeModal
                  otwarty={wybranaPotrawa !== null}
                  potrawa={wybranaPotrawa?.nazwa}
                  przepis={wybranaPotrawa?.przepis}
                  onClose={() => setWybranaPotrawa(null)}
                />

                
                <section id="ciekawostki">
                    <h2>Ciekawostki o Hiszpanii</h2>

                    <p className="wstep-sekcji">
                        Hiszpania to kraj pełen niezwykłych tradycji, różnorodnych
                        krajobrazów i interesujących faktów.
                    </p>

                    <article className="ciekawostka">
                        <h3>Różnorodność językowa</h3>
                        <p>
                            Oprócz hiszpańskiego, w wybranych regionach używa się
                            także języków takich jak kataloński, galicyjski
                            i baskijski.
                        </p>
                    </article>

                    <article className="ciekawostka">
                        <h3>Pomysł na nowy rok</h3>
                        <p>
                            W sylwestra wiele osób w Hiszpanii zjada 12 winogron
                            wraz z kolejnymi uderzeniami zegara o północy.
                            Każde winogrono symbolizuje szczęście w jednym
                            z nadchodzących miesięcy.
                        </p>
                    </article>

                    <article className="ciekawostka">
                        <h3>Ojczyzna flamenco</h3>
                        <p>
                            Flamenco jest silnie związane z Andaluzją.
                            Łączy śpiew, taniec, rytmiczne klaskanie
                            i grę na gitarze.
                        </p>
                    </article>

                    <article className="ciekawostka">
                        <h3>Wyjątkowe wyspy</h3>
                        <p>
                            Do Hiszpanii należą między innymi Baleary na Morzu
                            Śródziemnym oraz Wyspy Kanaryjskie na Oceanie Atlantyckim.
                            Każdy z tych archipelagów ma inny krajobraz i klimat.
                        </p>
                    </article>

                    <article className="ciekawostka">
                        <h3>La Tomatina</h3>
                        <p>
                            W miejscowości Buñol organizowany jest festiwal
                            La Tomatina, podczas którego uczestnicy biorą udział
                            w słynnej zabawie polegającej na obrzucaniu się
                            pomidorami.
                        </p>
                    </article>

                    <article className="ciekawostka">
                        <h3>Hiszpańska sjesta</h3>
                        <p>
                            Sjesta to tradycyjna przerwa w ciągu dnia, kojarzona
                            z odpoczynkiem po południu. Jej popularność jest
                            jednak różna w zależności od regionu i stylu życia.
                        </p>
                    </article>
                </section>

                <TravelCalculator />
            </main>

            <Footer />
        </>
    );
}

export default App;
