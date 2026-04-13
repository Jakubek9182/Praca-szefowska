const gry = [
    ["Minecraft", "Gra survivalowa w otwartym świecie."],
    ["Cyberpunk 2077", "RPG w klimacie sci-fi."],
    ["The Witcher 3", "Gra RPG o wiedźminie."],
    ["FIFA 23", "Gra piłkarska."],
    ["GTA V", "Gra akcji w otwartym świecie."]
];

const ciekawostki = [
    "Ośmiornice mają trzy serca.",
    "Najwyższa góra świata to Mount Everest.",
    "Ludzkie ciało ma ponad 600 mięśni.",
    "Największym oceanem jest Ocean Spokojny.",
    "Pszczoły potrafią rozpoznawać twarze."
];

// ciekawoskti
function nowaCiekawostka() {
    const losowa = ciekawostki[Math.floor(Math.random() * ciekawostki.length)];
    document.getElementById("ciekawostka").innerText = losowa;
}

// Wysietlanie gierek
function wyswietl(lista) {
    const div = document.getElementById("lista");
    div.innerHTML = "";

    lista.forEach(function(gra) {
        const karta = document.createElement("div");
        karta.className = "karta";

        karta.innerHTML =
            "<h3>" + gra[0] + "</h3>" +
            "<p>" + gra[1] + "</p>";

        div.appendChild(karta);
    });
}

// Filtrowanie s
function filtruj() {
    let tekst = document.getElementById("search").value.toLowerCase();

    let wynik = gry.filter(function(gra) {
        return gra[0].toLowerCase().includes(tekst);
    });

    wyswietl(wynik);
}

// logowanie do stronki
function zaloguj() {
    const login = document.getElementById("loginInput").value;

    if (login === "") {
        alert("Wpisz login!");
    } else {
        document.getElementById("powitanie").innerText =
            "Witaj " + login + "!";
    }
}

// startt
nowaCiekawostka();
wyswietl(gry);