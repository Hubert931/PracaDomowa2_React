
import { useState } from "react";

function Navigation() {
    const [menuOtwarte, setMenuOtwarte] = useState(false);

    const linki = [
        { nazwa: "O Hiszpanii", adres: "#o-hiszpanii" },
        { nazwa: "Miasta", adres: "#miasta" },
        { nazwa: "Atrakcje", adres: "#atrakcje" },
        { nazwa: "Kuchnia", adres: "#kuchnia" },
        { nazwa: "Ciekawostki", adres: "#ciekawostki" },
        { nazwa: "Kalkulator", adres: "#kalkulator" }
    ];

    return (
        <nav className="main-nav">
            <button
                className="menu-hamburger"
                type="button"
                aria-label={menuOtwarte ? "Zamknij menu" : "Otwórz menu"}
                aria-expanded={menuOtwarte}
                onClick={() => setMenuOtwarte(!menuOtwarte)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={menuOtwarte ? "menu-otwarte" : ""}>
                {linki.map((link) => (
                    <li key={link.adres}>
                        <a
                            href={link.adres}
                            onClick={() => setMenuOtwarte(false)}
                        >
                            {link.nazwa}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navigation;
