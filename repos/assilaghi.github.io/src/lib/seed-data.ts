import type { SiteSettings, WeekHours } from "./types";

export const gavirateHours: WeekHours = {
  "1": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "2": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "3": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "4": [],
  "5": [{ start: "08:30", end: "16:00" }],
  "6": [],
  "7": [],
};

export const luinoHours: WeekHours = {
  "1": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "2": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "3": [],
  "4": [
    { start: "08:30", end: "12:30" },
    { start: "14:30", end: "18:00" },
  ],
  "5": [{ start: "08:30", end: "16:00" }],
  "6": [],
  "7": [],
};

export const defaultSettings: SiteSettings = {
  legalName: "Assilaghi di Torre Luca ed Eleonora e C. s.a.s.",
  shortName: "Assilaghi",
  legalAddress: "Via Vittor Pisani 13, 20124 Milano (MI)",
  vat: "02636790129",
  vatEu: "IT02636790129",
  taxCode: "02636790129",
  cciaa: "Milano Monza Brianza Lodi",
  rea: "MI - 2666295",
  ruiSection: "A (Agenti)",
  ruiNumber: "A000187149",
  ruiDate: "25/05/2007",
  ruiUrl: "https://servizi.ivass.it/RuirPubblica/",
  preventivassUrl: "https://www.preventivass.it",
  responsibleName: "Luca Torre",
  responsibleRole: "Responsabile dell'attività di intermediazione",
  responsibleSection: "A",
  responsibleRui: "A000158690",
  responsibleRuiDate: "16/04/2007",
  partnerName: "Eleonora Torre",
  partnerRole: "Socia accomandataria",
  pec: "assilaghi@pec.it",
  email: "assilaghi@gmail.com",
  website: "https://www.assilaghi.it",
  companies: [
    "Helvetia Compagnia Svizzera d'Assicurazioni S.A.",
    "Helvetia Vita Compagnia Italo-Svizzera di Assicurazioni sulla Vita S.p.A.",
    "Global Assistance Compagnia di Assicurazioni e Riassicurazioni S.p.A.",
    "Bene Assicurazioni S.p.A. Società Benefit",
  ],
  homeEyebrow: "Agenzia assicurativa · Gavirate, Luino e Lago Maggiore",
  homeTitle: "Consulenza assicurativa indipendente, dal 2007 sul territorio.",
  homeLead:
    "Assilaghi accompagna famiglie, professionisti e imprese con un ascolto diretto, due sedi sul Lago Maggiore e un supporto concreto anche quando serve aprire un sinistro.",
  aboutTitle: "Una presenza stabile tra Gavirate e Luino",
  aboutLead:
    "Dal 2007 Assilaghi è l'agenzia di riferimento per chi cerca un interlocutore assicurativo vicino, chiaro e raggiungibile.",
  aboutStory:
    "Assilaghi di Torre Luca ed Eleonora e C. s.a.s. opera dal 2007 come agenzia iscritta nella sezione A del Registro Unico degli Intermediari. La società è iscritta al RUI con il numero A000187149 dal 25 maggio 2007 ed è soggetta alla vigilanza dell'IVASS.\n\nLuca Torre è il responsabile dell'attività di intermediazione, iscritto nella sezione A del RUI con il numero A000158690 dal 16 aprile 2007. Eleonora Torre è socia accomandataria e partecipa alla vita dell'agenzia insieme a lui.\n\nIl lavoro quotidiano è fatto di incontri in sede, telefonate, messaggi e pratiche seguite fino in fondo. Non promettiamo soluzioni uguali per tutti: ascoltiamo la situazione, spieghiamo le coperture con parole semplici e restiamo il riferimento anche dopo la firma.",
  aboutTerritory:
    "Le sedi operative sono a Gavirate, in Via IV Novembre 25, e a Luino, in Via Vittorio Veneto 19. Da qui seguiamo clienti del territorio di Varese e del Lago Maggiore, con orari distinti per ciascuna sede e un contatto WhatsApp dedicato.",
  team: [
    {
      name: "Luca Torre",
      role: "Responsabile dell'attività di intermediazione · RUI A000158690",
      bio: "Guida l'attività di intermediazione dell'agenzia e segue la relazione con clienti e compagnie mandatarie.",
    },
    {
      name: "Eleonora Torre",
      role: "Socia accomandataria",
      bio: "Socia accomandataria di Assilaghi, presente nella gestione dell'agenzia e nel rapporto con il territorio.",
    },
  ],
  why: [
    {
      title: "Consulenza su misura",
      text: "Ogni proposta parte dalla situazione reale della persona, della famiglia o dell'impresa, non da un pacchetto preconfezionato.",
    },
    {
      title: "Due sedi sul territorio",
      text: "Gavirate e Luino sono punti di riferimento fisici, con orari chiari e persone che si possono incontrare.",
    },
    {
      title: "Supporto anche sui sinistri",
      text: "Dopo la polizza restiamo il contatto diretto: aiutiamo a capire i passaggi e a seguire la pratica con la compagnia.",
    },
  ],
  claimsAddress: "Via IV Novembre 25, 21026 Gavirate (VA)",
  analyticsId: "",
};

export const defaultServices = [
  {
    slug: "auto-e-moto",
    title: "Auto e Moto",
    audience: "Privati",
    summary: "RC Auto e moto, garanzie accessorie e assistenza nella scelta della copertura più adatta al veicolo e all'uso quotidiano.",
    body: "La polizza auto o moto protegge la responsabilità verso gli altri e, se lo si desidera, anche il veicolo e chi lo guida. In agenzia valutiamo insieme uso del mezzo, chilometraggio, conducenti abituali e garanzie utili, come furto, incendio, eventi naturali, cristalli, assistenza stradale e tutela legale.\n\nPrima della sottoscrizione consegniamo la documentazione precontrattuale prevista, compreso il Modulo Unico Precontrattuale. Per un confronto pubblico sui preventivi RC Auto è disponibile il preventivatore IVASS Preventivass.\n\nSe hai già una polizza in scadenza, portaci il contratto: ti aiutiamo a leggere massimali, franchigie e condizioni, e a capire se la copertura è ancora coerente con le tue esigenze.",
    sort_order: 1,
  },
  {
    slug: "casa-e-famiglia",
    title: "Casa e Famiglia",
    audience: "Privati",
    summary: "Protezione dell'abitazione, della responsabilità familiare e dei beni di tutti i giorni, con una lettura chiara di cosa è coperto.",
    body: "La casa è il luogo in cui si concentrano beni, abitudini e responsabilità. Una copertura adeguata può riguardare incendio, scoppio, danni da acqua, furto, eventi atmosferici e responsabilità civile verso terzi, anche nella vita privata e familiare.\n\nIn sede ricostruiamo la situazione: abitazione di proprietà o in affitto, presenza di dependance, oggetti di valore, animali domestici, attività svolte in casa. Poi spieghiamo limiti, esclusioni e franchigie, così la scelta resta consapevole.\n\nL'obiettivo è una protezione proporzionata, aggiornabile quando cambia la famiglia o l'immobile.",
    sort_order: 2,
  },
  {
    slug: "salute-e-vita",
    title: "Salute e Vita",
    audience: "Privati",
    summary: "Soluzioni per la tutela della salute, gli infortuni e la protezione delle persone care, con attenzione alle condizioni contrattuali.",
    body: "Le coperture salute e vita riguardano momenti delicati: una malattia, un infortunio, la necessità di proteggere il reddito o le persone che dipendono da noi. Per questo la consulenza deve essere chiara sui tempi di carenza, sulle esclusioni e sulle prestazioni effettivamente previste.\n\nTra le compagnie mandatarie figura Helvetia Vita, per le soluzioni vita. Valutiamo insieme se ha senso una copertura sanitaria integrativa, una polizza infortuni o una protezione vita temporanea o a vita intera, sempre in base alla situazione personale e familiare.\n\nNon sostituiamo il parere medico né quello fiscale: aiutiamo a capire il contratto e a scegliere con informazioni complete.",
    sort_order: 3,
  },
  {
    slug: "aziende-e-imprese",
    title: "Aziende e Imprese",
    audience: "Imprese",
    summary: "Coperture per attività produttive, commerciali e professionali: responsabilità, patrimonio, persone e continuità del lavoro.",
    body: "Un'impresa ha rischi diversi da quelli di una famiglia: danni ai locali, interruzione dell'attività, responsabilità verso clienti e terzi, tutela dei collaboratori, veicoli aziendali. La consulenza parte dall'attività svolta, dai contratti in essere e dagli obblighi che possono derivare da capitolati o rapporti con committenti.\n\nLavoriamo con artigiani, negozi, studi professionali e piccole imprese del territorio. Spieghiamo massimali e scoperti, e indichiamo quando è utile un sopralluogo o un approfondimento con la compagnia.\n\nRestiamo il riferimento anche in caso di sinistro, per raccogliere la documentazione e seguire la pratica.",
    sort_order: 4,
  },
  {
    slug: "viaggi-e-tempo-libero",
    title: "Viaggi e Tempo Libero",
    audience: "Privati",
    summary: "Assistenza e coperture per viaggi, sport e tempo libero, utili quando un imprevisto avviene lontano da casa.",
    body: "Un viaggio o un'attività nel tempo libero possono richiedere assistenza sanitaria, rimborso di spese mediche, tutela del bagaglio o supporto in caso di annullamento, secondo le condizioni della polizza scelta.\n\nTra le compagnie mandatarie figura Global Assistance, attiva nell'assistenza. Prima della partenza verifichiamo destinazione, durata, attività previste e presenza di eventuali coperture già incluse in altri contratti.\n\nTi consegniamo i riferimenti utili e ti spieghiamo cosa fare se l'imprevisto accade durante il viaggio.",
    sort_order: 5,
  },
  {
    slug: "previdenza-e-risparmio",
    title: "Previdenza e Risparmio",
    audience: "Privati e imprese",
    summary: "Percorsi di previdenza complementare e soluzioni di risparmio assicurativo, con la documentazione precontrattuale prevista per gli IBIP.",
    body: "La previdenza complementare e alcune forme di risparmio assicurativo richiedono tempo e chiarezza: orizzonte temporale, bisogni di protezione, costi, rischi e liquidabilità. Non sono prodotti da scegliere in fretta.\n\nPer i prodotti di investimento assicurativo consegniamo il Modulo Unico Precontrattuale previsto dall'Allegato 4 al Regolamento IVASS 40/2018, insieme alla documentazione informativa della compagnia. Il MUP ha sostituito i precedenti allegati 3, 4, 4-bis e 4-ter.\n\nIn agenzia ricostruiamo gli obiettivi e spieghiamo le caratteristiche del contratto, lasciando a te la decisione finale.",
    sort_order: 6,
  },
];

export const defaultOffices = [
  {
    slug: "gavirate",
    name: "Gavirate",
    address: "Via IV Novembre 25",
    city: "Gavirate",
    cap: "21026",
    province: "VA",
    phone: "0332 744083",
    whatsapp: "388 950 4804",
    hours: gavirateHours,
    maps_query: "Via IV Novembre 25, 21026 Gavirate VA",
    sort_order: 1,
  },
  {
    slug: "luino",
    name: "Luino",
    address: "Via Vittorio Veneto 19",
    city: "Luino",
    cap: "21016",
    province: "VA",
    phone: "0332 510460",
    whatsapp: "351 550 5653",
    hours: luinoHours,
    maps_query: "Via Vittorio Veneto 19, 21016 Luino VA",
    sort_order: 2,
  },
];

export const defaultNews = [
  {
    slug: "arbitro-assicurativo-operativo",
    title: "Arbitro Assicurativo operativo dal 15 gennaio 2026",
    excerpt:
      "Dal 15 gennaio 2026 è possibile presentare ricorso all'Arbitro Assicurativo, dopo un reclamo rimasto senza risposta entro 45 giorni o con esito insoddisfacente.",
    body: "L'Arbitro Assicurativo (AAS) è operativo dal 15 gennaio 2026. È un sistema di risoluzione stragiudiziale delle controversie assicurative, utilizzabile senza l'assistenza di un avvocato.\n\nPrima del ricorso occorre aver presentato reclamo alla compagnia o all'intermediario. Se non arriva risposta entro 45 giorni, oppure se la risposta non è soddisfacente, si può ricorrere all'AAS sul sito https://www.arbitroassicurativo.org.\n\nIl contributo è di 20 euro, rimborsato se il ricorso è accolto. La decisione arriva entro 180 giorni, prorogabili di ulteriori 90 nei casi particolarmente complessi.\n\nNella pagina Reclami del sito trovi le modalità per scrivere ad Assilaghi e i riferimenti utili.",
    published_on: "2026-01-15",
  },
  {
    slug: "modulo-unico-precontrattuale",
    title: "Documenti precontrattuali: il Modulo Unico Precontrattuale",
    excerpt:
      "Il MUP sostituisce gli ex allegati 3, 4, 4-bis e 4-ter. Nella sezione Trasparenza IVASS sono disponibili i documenti aggiornabili dall'agenzia.",
    body: "Con il Provvedimento IVASS n. 147 del 20 giugno 2024 il Modulo Unico Precontrattuale (MUP) ha sostituito i precedenti allegati 3, 4, 4-bis e 4-ter del Regolamento IVASS 40/2018.\n\nL'Allegato 3 riguarda i prodotti assicurativi. L'Allegato 4 riguarda i prodotti di investimento assicurativo (IBIP).\n\nI documenti aggiornati sono consultabili e scaricabili nella pagina Trasparenza IVASS. In sede li consegniamo prima della sottoscrizione di una proposta o del contratto.",
    published_on: "2026-02-02",
  },
  {
    slug: "orari-gavirate-e-luino",
    title: "Orari delle sedi di Gavirate e Luino",
    excerpt:
      "Le due sedi hanno giorni di chiusura diversi. In home e nella pagina Sedi lo stato aperto o chiuso è aggiornato in tempo reale.",
    body: "La sede di Gavirate è aperta dal lunedì al mercoledì dalle 8:30 alle 12:30 e dalle 14:30 alle 18:00, il venerdì dalle 8:30 alle 16:00. Giovedì, sabato e domenica è chiusa.\n\nLa sede di Luino è aperta il lunedì, il martedì e il giovedì dalle 8:30 alle 12:30 e dalle 14:30 alle 18:00, il venerdì dalle 8:30 alle 16:00. Mercoledì, sabato e domenica è chiusa.\n\nPer un appuntamento puoi chiamare, scrivere su WhatsApp o inviare una richiesta dalla pagina Contatti.",
    published_on: "2026-03-10",
  },
];

export const defaultDocs = [
  {
    slug: "mup-allegato-3",
    title: "MUP Allegato 3 — Prodotti assicurativi",
    description:
      "Modulo Unico Precontrattuale per i prodotti assicurativi. Sostituisce gli ex allegati 3, 4, 4-bis e 4-ter abrogati dal Provvedimento IVASS 147/2024.",
  },
  {
    slug: "mup-allegato-4",
    title: "MUP Allegato 4 — Prodotti di investimento assicurativo (IBIP)",
    description:
      "Modulo Unico Precontrattuale per i prodotti d'investimento assicurativi. Da consegnare prima della sottoscrizione di un IBIP.",
  },
];
