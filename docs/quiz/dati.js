/* Dati del quiz /quiz: domande, punteggio e casi studio.
   Si possono modificare qui senza toccare la grafica (index.html).
   - categoria di ogni risposta: "ufficio", "scoraggiata", "gia", "travel"
   - peso: punti che dà la risposta; vince la categoria col punteggio più alto, a parità quella scelta alla domanda 1
   - parolaChiave: parte del titolo da evidenziare (deve comparire identica nel titolo)
   - numeri: con "valore" il numero conta da 0 quando entra in vista; con "testo" resta fisso */
window.QUIZ = {

  /* Pulsante "Richiedi maggiori informazioni": stesso WhatsApp di /corso (WA_NUMBER), messaggio sul quiz.
     Testo: "Ciao! Ho appena fatto il quiz di UGC Level Up e vorrei saperne di più sul percorso e sulla call gratuita." */
  linkInfo: "https://wa.me/393287276998?text=Ciao%21%20Ho%20appena%20fatto%20il%20quiz%20di%20UGC%20Level%20Up%20e%20vorrei%20saperne%20di%20pi%C3%B9%20sul%20percorso%20e%20sulla%20call%20gratuita.",

  /* Libreria Bunny Stream dei video delle testimonianze */
  bunnyLibrary: "763554",

  domande: [
    {
      titolo: "Dove sei oggi?",
      sottotitolo: "Scegli la frase che ti somiglia di più.",
      peso: 2,
      risposte: [
        ["Ho un lavoro d'ufficio con orari fissi", "ufficio"],
        ["Ho provato con l'UGC, ma ho perso fiducia", "scoraggiata"],
        ["Faccio già collaborazioni, ma poche o poco pagate", "gia"],
        ["Mi piace viaggiare e creare contenuti per luoghi e strutture", "travel"]
      ]
    },
    {
      titolo: "Cosa vorresti ottenere?",
      sottotitolo: "Il risultato che ti farebbe dire: ce l'ho fatta.",
      peso: 1,
      risposte: [
        ["Più libertà e orari miei", "ufficio"],
        ["Ritrovare fiducia e ripartire", "scoraggiata"],
        ["Guadagnare di più con la mia creatività", "gia"],
        ["Lavorare con brand e strutture importanti", "travel"]
      ]
    },
    {
      titolo: "Cosa ti frena di più?",
      sottotitolo: "Sii sincera: è qui che si capisce da dove partire.",
      peso: 1,
      risposte: [
        ["Non so se posso lasciare la sicurezza del mio lavoro", "ufficio"],
        ["Penso che il mercato sia ormai saturo", "scoraggiata"],
        ["Non so come farmi pagare di più", "gia"],
        ["Non so come arrivare ai brand giusti", "travel"]
      ]
    }
  ],

  casi: {
    ufficio: {
      categoria: "Lavoro d'ufficio, voglio più libertà",
      nome: "Claudia",
      ruolo: "Ex impiegata amministrativa · oggi UGC creator e social media manager",
      videoId: "96cf9488-dc7f-43b0-850b-e4a356e31e94",
      titolo: "Anche lei timbrava il cartellino, 9–18.",
      parolaChiave: "9–18",
      apertura: "Conosceva l'UGC da circa due anni, ma le collaborazioni erano quasi tutte in cambio prodotto. Voleva farne il suo lavoro. Ecco come è andata.",
      prima: [
        "Lavorava in amministrazione, con orari d'ufficio 9–18",
        "Conosceva l'UGC da circa due anni, ma quasi tutte le collaborazioni erano gifted",
        "Il mondo dei contenuti la appassionava, ma i risultati non arrivavano"
      ],
      oggi: [
        "Vive di UGC e gestione social per i clienti",
        "Sceglie dove lavorare, quando e con chi",
        "Ha tempo per la famiglia, con un bambino in arrivo"
      ],
      timeline: [
        ["Prima del corso", "La passione c'è, i risultati no", "Collaborazioni in cambio prodotto e nessuna idea su come farsi pagare."],
        ["Primo mese", "Le prime collaborazioni retribuite", "Applica subito i consigli di Carlotta e inizia a chiedere un compenso."],
        ["Dopo 4 mesi", "Apre la partita IVA", "I guadagni crescono e chiude con brand come Kia, Gillette Venus, Pantene e Coop."],
        ["Dopo 9 mesi", "Da full time a part time", "Lascia gli orari 9–18 che la stavano esaurendo."],
        ["Luglio 2025", "Aggiunge la gestione social", "Segue anche il percorso di Martina e chiude il suo primo cliente."],
        ["Gennaio 2026", "Lascia il lavoro in ufficio", "Oggi vive di contenuti e social media management."]
      ],
      numeri: [
        { testo: "1° mese", etichetta: "prime collaborazioni retribuite" },
        { testo: "4 mesi", etichetta: "e apre la partita IVA" },
        { testo: "9 mesi", etichetta: "da full time a part time" },
        { testo: "Gen 2026", etichetta: "lascia del tutto l'ufficio" }
      ],
      aiuto: [
        ["Consigli da applicare subito", "Mette in pratica fin dall'inizio le indicazioni di Carlotta."],
        ["Da gifted a retribuite", "Impara a chiedere collaborazioni pagate già dal primo mese."],
        ["Brand di primo piano", "Arriva a collaborare con marchi che non si sarebbe mai aspettata."]
      ],
      chiusura: "Se lei è partita da un ufficio 9–18 e oggi sceglie i suoi orari, anche tu puoi costruire lo stesso cambiamento."
    },

    scoraggiata: {
      categoria: "Ho perso fiducia nell'UGC",
      nome: "Alessia",
      ruolo: "Studentessa di UGC Level Up",
      videoId: "2e54a246-aca3-4b0c-853b-7e18172320b1",
      titolo: "Aveva smesso di crederci. Poi è ripartita.",
      parolaChiave: "smesso di crederci",
      apertura: "Pensava che il mercato fosse saturo e che i brand italiani non lo prendessero sul serio. Il primo risultato importante è arrivato dopo pochi giorni.",
      prima: [
        "Aveva completamente smesso di credere nel lavoro dell'UGC creator",
        "Pensava che il mercato fosse saturo",
        "Credeva che i brand italiani non prendessero sul serio l'UGC e usassero budget non adatti"
      ],
      oggi: [
        "Vede risultati ogni giorno più grandi",
        "Ha ritrovato fiducia in questo lavoro",
        "Nei momenti down si rimette in sesto con quello che ha imparato"
      ],
      timeline: [
        ["Prima", "Non ci credeva più", "Il mercato le sembrava saturo e senza prospettive."],
        ["Dicembre", "Entra in UGC Level Up", "Decide di rimettersi in gioco con il corso di Carlotta."],
        ["Dopo 2–3 giorni", "Il primo risultato importante", "Applica subito quello che vede nelle lezioni."],
        ["Marzo", "Risultati sempre più grandi", "Un percorso fatto di tanta pratica, con Carlotta accanto."]
      ],
      numeri: [
        { testo: "2–3 giorni", etichetta: "per il primo risultato importante" },
        { testo: "Dic → Mar", etichetta: "risultati sempre più grandi" }
      ],
      aiuto: [
        ["Tanta pratica", "Ogni lezione viene applicata subito, senza aspettare."],
        ["Fiducia ritrovata", "Il supporto di Carlotta le ha fatto cambiare idea sul mercato."],
        ["Una guida nei momenti down", "Quando si butta giù, ripensa a quello che ha imparato e riparte."]
      ],
      chiusura: "Se lei era convinta che non ci fosse più spazio e oggi vede risultati sempre più grandi, anche tu puoi ripartire da qui."
    },

    gia: {
      categoria: "Faccio già UGC, voglio guadagnare di più",
      nome: "Margherita",
      ruolo: "Attrice · oggi vive di UGC",
      videoId: "1046ec64-5776-46d0-a317-130d68abc447",
      titolo: "Faceva UGC da sola. 1.800 € nel primo mese.",
      parolaChiave: "1.800 €",
      apertura: "Aveva già iniziato da sola, ma sentiva di sbagliare qualcosa. Con una guida ha trasformato la creatività in un lavoro.",
      prima: [
        "Faceva UGC da sola, con le collaborazioni di gavetta che si trovano online",
        "Capiva di stare sbagliando qualcosa, senza sapere cosa",
        "Da attrice, tra un progetto e l'altro, rischiava di dover cercare lavori tradizionali"
      ],
      oggi: [
        "Nel 2025 ha vissuto solo di creatività",
        "Ha superato i 5.000 € in un mese",
        "Ha una collaborazione continuativa con ristoranti e strutture"
      ],
      timeline: [
        ["Prima", "UGC da sola", "Collaborazioni di gavetta e la sensazione che ci fosse un universo da scoprire."],
        ["Inizio marzo 2025", "Entra in UGC Level Up", "Capisce cosa stava sbagliando e ha finalmente qualcuno a cui rivolgersi."],
        ["Primo mese", "1.800 €", "Le basi c'erano: con una struttura chiara decolla subito."],
        ["Dopo 1–2 mesi", "Aggiunge il travel", "Segue anche il percorso di Martina per unire brand e strutture."],
        ["Novembre 2025", "Oltre 5.000 € in un mese", "Il suo primo grande record, solo con contenuti UGC."]
      ],
      numeri: [
        { valore: 1800, suffisso: " €", etichetta: "nel primo mese con il corso" },
        { valore: 5000, prefisso: "oltre ", suffisso: " €", etichetta: "in un solo mese, a novembre 2025" },
        { testo: "400–1.500 €", etichetta: "al mese da una collaborazione continuativa" }
      ],
      aiuto: [
        ["Capire cosa non funzionava", "Vede in che cosa sbagliava e corregge la rotta."],
        ["Una persona di riferimento", "Può chiedere aiuto per qualsiasi problema, senza fermarsi."],
        ["Creatività come lavoro", "Può lavorare nella creatività senza abbandonare chi è."]
      ],
      altraVoce: {
        titolo: "Un'altra voce",
        testo: "«Mi ha insegnato la negoziazione: come alzare la fee e trasformare un gift in una collaborazione pagata. E soprattutto ad essere sicura di me.» Oggi collabora con brand come Fileni e Balocco.",
        videoId: "8a77056f-0afe-401f-95fd-23b4eb1a5be9"
      },
      chiusura: "Se lei è partita da collaborazioni di gavetta e oggi vive di creatività, anche tu puoi alzare il livello."
    },

    travel: {
      categoria: "Amo viaggiare e creare per le strutture",
      nome: "Eleonora Franzè",
      ruolo: "UGC creator · contenuti per brand e strutture",
      videoId: "86a48442-e506-4092-92ae-efd36bcd8c75",
      titolo: "Dal primo scambio merce ai brand internazionali.",
      parolaChiave: "scambio merce",
      apertura: "È partita dal travel, creando contenuti per una struttura ricettiva. Poi ha aggiunto l'UGC brand e ha fatto un salto di livello.",
      prima: [
        "Ha iniziato nel travel, senza esperienza da professionista",
        "Prima collaborazione in scambio merce con una struttura a Roma",
        "Non aveva ancora lavorato con i brand"
      ],
      oggi: [
        "Crea contenuti per brand, strutture e clienti fissi",
        "Ha collaborato con realtà grandi e internazionali",
        "Gestisce anche i social dei suoi clienti"
      ],
      timeline: [
        ["Giugno 2024", "Il contest e il primo set", "Vince un contest di Martina e passa tre giorni a creare contenuti per una struttura ricettiva."],
        ["Luglio 2024", "Prima collaborazione", "Sette contenuti in scambio merce: la struttura va sold out fino a fine agosto."],
        ["Dopo il sold out", "Arrivano i pagamenti", "Il cliente la richiama, questa volta pagata, e le affida i social. Chiude anche la prima collaborazione pagata con un brand."],
        ["Settembre 2024", "Inizia l'UGC brand con Carlotta", "Un glow up come creator: arrivano collaborazioni con realtà internazionali."],
        ["Oggi", "Contenuti e gestione social", "Lavora per brand, strutture e clienti fissi."]
      ],
      numeri: [
        { valore: 7, etichetta: "contenuti creati per la prima struttura" },
        { testo: "Sold out", etichetta: "fino a fine agosto 2024" },
        { testo: "Sett. 2024", etichetta: "inizia il percorso UGC con Carlotta" }
      ],
      aiuto: [
        ["Unire travel e brand", "Capisce il valore di mettere insieme i due settori."],
        ["Imparare a distinguersi", "Carlotta le insegna come posizionarsi e crescere come professionista."],
        ["Seguita a 360 gradi", "Con Carlotta e Martina ha accelerato il percorso, dalla A alla Z."]
      ],
      chiusura: "Se lei è partita da un singolo scambio merce e oggi lavora con grandi realtà, anche tu puoi arrivare più lontano."
    }
  }
};
