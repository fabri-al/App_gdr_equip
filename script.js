const pulsante = document.getElementById("aggiungi-riga");
const corpoTabella = document.querySelector("tbody");
const cellaTotale = document.getElementById("totale-peso");

// Categorie del menu "Tipo": per aggiungerne una, scriverla qui
const tipi = ["arma", "armatura", "pozione"];

// Nome con cui i dati vengono salvati nel browser
const CHIAVE = "equipaggiamento";

function creaSelect() {
    const select = document.createElement("select");

    // L'opzione vuota fa partire ogni riga senza categoria scelta
    const vuota = document.createElement("option");
    vuota.value = "";
    select.appendChild(vuota);

    tipi.forEach(tipo => {
        const opzione = document.createElement("option");
        opzione.value = tipo;
        opzione.textContent = tipo;
        select.appendChild(opzione);
    });

    return select;
}

function creaInput(tipo) {
    const input = document.createElement("input");
    input.type = tipo;
    return input;
}

function creaTextArea() {
    const area = document.createElement("textarea");
    area.rows = 1; // parte con altezza di base di una riga, poi cresce con il testo
    return area;
}

function creaCella(elemento) {
    const cella = document.createElement("td");
    cella.appendChild(elemento);
    return cella;
}

// Crea un bottone con testo, classe e suggerimento (usato per ▲, ▼ e -)
function creaBottone(testo, classe, suggerimento) {
    const bottone = document.createElement("button");
    bottone.textContent = testo;
    bottone.className = classe;
    bottone.title = suggerimento;
    return bottone;
}

// Crea una riga con i 6 campi (tipo, quantità, nome, descrizione, note, peso)
function creaRiga() {
    const riga = document.createElement("tr");
    riga.appendChild(creaCella(creaSelect()));

    const quantita = creaInput("number");
    quantita.min = 0;
    quantita.value = 1;
    riga.appendChild(creaCella(quantita));

    // nome, descrizione e note: tre campi di testo
    for (let i = 0; i < 3; i++) {
        riga.appendChild(creaCella(creaTextArea()));
    }

    const peso = creaInput("number");
    peso.min = 0;
    peso.step = "0.05";
    peso.value = 0.05;
    riga.appendChild(creaCella(peso));

    return riga;
}

// Aggiunge una riga con i bottoni ▲, ▼, - e + e la restituisce.
// ▲, ▼ e - sono nuovi in ogni riga; il + è un solo elemento e, aggiungendolo
// alla nuova riga, si sposta lì (un elemento può stare in un solo posto)
function aggiungiRiga() {
    const nuovaRiga = creaRiga();
    const cellaBottone = document.createElement("td");

    cellaBottone.appendChild(creaBottone("▲", "su", "Sposta su"));
    cellaBottone.appendChild(creaBottone("▼", "giu", "Sposta giù"));
    cellaBottone.appendChild(creaBottone("-", "elimina", "Elimina riga"));
    cellaBottone.appendChild(pulsante);

    nuovaRiga.appendChild(cellaBottone);
    corpoTabella.appendChild(nuovaRiga);

    return nuovaRiga;
}

// Il + deve stare nell'ultima riga: va rimesso dopo ogni eliminazione o spostamento
function rimettiPulsante() {
    const ultimaRiga = corpoTabella.lastElementChild;

    if (ultimaRiga) {
        ultimaRiga.lastElementChild.appendChild(pulsante);
    } else {
        // non è rimasta nessuna riga: ne crea una vuota
        aggiungiRiga();
    }
}

// Adatta l'altezza della textarea in base al testo che contiene
function adattaAltezza(area) {
    area.style.height = "auto";
    area.style.height = area.scrollHeight + "px";
}

// Somma quantità × peso di ogni riga e scrive il totale nella cella in fondo
function totalePeso() {
    let totale = 0;

    corpoTabella.querySelectorAll("tr").forEach(riga => {
        // nella riga i campi numerici sono due: prima quantità, poi peso
        const numeri = riga.querySelectorAll("input[type='number']");
        const quantita = Number(numeri[0].value);
        const pesoUnitario = Number(numeri[1].value);

        totale += quantita * pesoUnitario;
    });

    // arrotonda il numero a due cifre dopo il punto
    cellaTotale.textContent = totale.toFixed(2) + " Kg";
}

// Legge tutti i campi della tabella e li salva nel browser
function salva() {
    const dati = [];

    // le righe vengono lette nell'ordine in cui sono nella pagina, quindi si salva anche l'ordine
    corpoTabella.querySelectorAll("tr").forEach(riga => {
        const valori = [];

        // i bottoni non sono né select né input né textarea, quindi vengono saltati
        riga.querySelectorAll("select, input, textarea").forEach(campo => {
            valori.push(campo.value);
        });
        dati.push(valori);
    });

    localStorage.setItem(CHIAVE, JSON.stringify(dati));

    // ogni volta che i dati cambiano, aggiorna anche il totale
    totalePeso();
}


// Ricrea le righe salvate e se non c'è nulla parte con una riga vuota
function ripristina() {
    let dati = [];

    try {
        dati = JSON.parse(localStorage.getItem(CHIAVE)) || [];
    } catch (errore) {
        // se il testo salvato è corrotto si riparte da una tabella vuota
        dati = [];
    }

    if (!Array.isArray(dati) || dati.length === 0) {
        aggiungiRiga();
        return;
    }

    dati.forEach(valori => {
        const riga = aggiungiRiga();
        const campi = riga.querySelectorAll("select, input, textarea");

        valori.forEach((valore, i) => {
            if (campi[i]) {
                campi[i].value = valore;

                // adatta l'altezza delle textarea al testo ripristinato
                if (campi[i].tagName === "TEXTAREA") {
                    adattaAltezza(campi[i]);
                }
            }
        });

    });
}

// Un solo listener sul tbody (copre anche le righe create dopo):
// gestisce i bottoni - (elimina), ▲ (su) e ▼ (giù) di ogni riga
corpoTabella.addEventListener("click", evento => {
    const riga = evento.target.closest("tr");

    if (evento.target.closest(".elimina")) {
        // chiede la conferma per eliminare la riga: se si preme Annulla, non viene eliminata
        if (!confirm("Eliminare la riga?")) return;

        riga.remove();
    } else if (evento.target.closest(".su")) {
        // la riga passa davanti alla precedente; se è la prima, non fa nulla
        const precedente = riga.previousElementSibling;
        if (!precedente) return;

        corpoTabella.insertBefore(riga, precedente);
    } else if (evento.target.closest(".giu")) {
        // la riga successiva passa davanti a questa; se è l'ultima, non fa nulla
        const successiva = riga.nextElementSibling;
        if (!successiva) return;

        corpoTabella.insertBefore(successiva, riga);
    } else {
        return; // clic su altro: non fare nulla
    }

    rimettiPulsante();
    salva();
});

// Il + aggiunge una riga e salva
pulsante.addEventListener("click", () => {
    aggiungiRiga();
    salva();
});

// Un solo listener sul tbody: salva ogni volta che si modifica un campo
corpoTabella.addEventListener("input", evento => {
    if (evento.target.tagName === "TEXTAREA") {
        adattaAltezza(evento.target);
    }
    salva();
});

// All'apertura ricostruisce la tabella dai dati salvati e calcola il totale
ripristina();
totalePeso();