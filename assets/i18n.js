/* =========================================================
   JEAA — i18n runtime
   Approach: English is the source. IT and DE are keyed by
   the exact English text node. A single MutationObserver +
   initial pass walks the DOM and replaces text nodes.

   Role titles (Head of …, President, Treasury) intentionally
   stay in English per brand decision.

   Usage:
     <script src="assets/i18n.js" defer></script>
     Call: JEAA_I18N.setLang('it' | 'de' | 'en')
     Listens to: .lang-opt[data-lang] clicks in the navbar
     Persists:   localStorage.jeaaLang
   ========================================================= */
(function () {
  'use strict';

  // -------------------- DICTIONARIES --------------------
  // Keys are the EXACT English strings (after HTML entity decoding + trim).
  // Use the same form in both IT and DE. Unknown keys pass through untouched.
  const DICT = {
    it: {
      "JEAA is a non-profit student association based in Bolzano, officially registered as a junior enterprise within the European network. We work with companies, public institutions and startups in South Tyrol, offering consulting services that translate academic knowledge into practical value.": "JEAA è un'associazione studentesca no-profit con sede a Bolzano, ufficialmente registrata come junior enterprise nel network europeo. Lavoriamo con aziende, istituzioni pubbliche e startup dell'Alto Adige, offrendo consulenza che traduce il sapere accademico in valore concreto.",
      "Not every project fits a menu. If you have a brief, a hunch or a problem you can't quite name, tell us about it. We'll explore it with you and suggest a team and a way to work. If we're not the right fit, we'll say so.": "Non tutti i progetti stanno in un menù. Se hai un brief, un'intuizione o un problema che non sai ancora definire, raccontacelo. Lo analizziamo insieme e proponiamo un team e un modo di lavorare. Se non siamo la scelta giusta, te lo diremo.",
      "We're students learning together through late night revisions in the university library, shared wins and mistakes we can learn from without blame. JEAA is a place where your work matters, and so do you.": "Siamo studenti che imparano insieme tra revisioni serali in biblioteca, vittorie condivise ed errori da cui imparare senza colpevolizzare nessuno. In JEAA il tuo lavoro conta, e conti anche tu.",
      "Junior Enterprises Italy is the Italian association of Junior Enterprises. Founded in 1992, it connects 37 Italian universities and ensures the continuous growth of Italian Junior Entrepreneurs.": "Junior Enterprises Italy è l'associazione italiana delle Junior Enterprises. Fondata nel 1992, collega 37 università italiane e garantisce la crescita continua dei Junior Entrepreneurs italiani.",
      "JEAA isn't an internship, a club or another line on a CV. It's thirty-two students from every faculty of unibz building a consulting firm together and helping each other grow.": "JEAA non è uno stage, un club o un'altra riga sul CV. Sono trentadue studenti di tutte le facoltà di unibz che costruiscono insieme uno studio di consulenza e crescono gli uni con gli altri.",
      "We use essential cookies to run this site. With your consent, we also use analytics and marketing cookies to understand how the site is used and improve it. You can change your choice anytime.": "Usiamo cookie essenziali per far funzionare questo sito. Con il tuo consenso usiamo anche cookie di analisi e marketing per capire come viene usato e migliorarlo. Puoi cambiare la tua scelta in qualsiasi momento.",
      "Thirty-two students across Economics, Design, Engineering and Computer Science who have your back. Weekend retreats, shared dinners and inside jokes that last long after graduation.": "Trentadue studenti tra Economia, Design, Ingegneria e Informatica che si sostengono davvero. Ritiri nel weekend, cene insieme e battute che restano anche dopo la laurea.",
      "The operating system your team has been missing: Notion workspaces, dashboards and internal tools that actually get used, because we design them with the people who'll use them.": "Il sistema operativo che mancava al tuo team, workspace Notion, dashboard e strumenti interni che vengono davvero usati, perché li progettiamo con chi li userà.",
      "Custom autonomous agents handle repeatable tasks such as lead qualification, inbox triage and document processing. We connect them to the tools you already use.": "Agenti autonomi su misura gestiscono attività ripetitive come qualificazione dei lead, gestione della posta e analisi dei documenti. Li integriamo con gli strumenti che usi già.",
      "To bridge academic learning and real business practice, our students deliver consulting projects for the companies that shape our region, supervised by mentors who care.": "Collegare studio accademico e pratica professionale, studenti che realizzano progetti di consulenza per le aziende che fanno muovere il nostro territorio, seguiti da mentor esperti.",
      "200+ alumni across Milan, London, Zurich, Berlin. Part of JE Italy (37 JEs, 1700+ students) and JE Europe. The people you meet in JEAA become your professional family.": "200+ alumni tra Milano, Londra, Zurigo, Berlino. Parte di JE Italia (37 JE, 1700+ studenti) e JE Europa. Le persone che incontri in JEAA diventano la tua famiglia professionale.",
      "Real clients, real deliverables, real stakes. You'll pitch to partners like EY and Loacker, lead projects, and walk out of JEAA with skills no lecture can teach you.": "Clienti veri, deliverable veri, posta in gioco vera. Farai pitch a partner come EY e Loacker, guiderai progetti, e uscirai da JEAA con competenze che nessuna lezione può insegnare.",
      "The application is a short form about you, why you want to join and what you'd bring to the team. No cover letter or GPA. Just you, in your own words.": "Il modulo di candidatura è breve: ci racconti chi sei, perché vuoi unirti e cosa porteresti al team. Niente lettera di presentazione né media voti. Solo tu, con parole tue.",
      "Defensible, field-grounded reads on your market: sizing, segments, competitors and customer truth, paired with qualitative insight from South Tyrol and beyond.": "Letture solide e verificate sul campo del tuo mercato, dimensionamento, segmenti, competitor e voce del cliente, unite a insight qualitativi dall'Alto Adige e oltre.",
      "A consulting studio run by Unibz students, delivering business, IT and design projects for companies, startups and public institutions across South Tyrol.": "Uno studio di consulenza gestito dagli studenti Unibz, progetti di business, IT e design realizzati per aziende, startup e istituzioni pubbliche in Alto Adige.",
      "Fast, clean websites that fit your brand, from landing pages and portfolios to complete marketing sites. Designed by our studio students and built by our engineers.": "Siti veloci e puliti, coerenti con il tuo brand: dalle landing page ai portfolio fino ai siti marketing completi. Progettati dai nostri studenti di design e sviluppati dai nostri ingegneri.",
      "Presence without the agency premium. Strategy, creative, production and community, run in-house by our design and communication students.": "Presenza online senza il premio delle agenzie. Strategia, creatività, produzione e community, gestite in-house dai nostri studenti di design e comunicazione.",
      "Trilingual by default, European by network. As part of JE Italy and JE Europe, we think across borders because our region already does.": "Trilingui per natura, europei per rete. Parte di JE Italia e JE Europa, pensiamo oltre i confini perché la nostra regione lo fa già.",
      "We set a high bar for ourselves, our clients and the work a student led firm can deliver. Comfortable is not interesting.": "Alziamo l'asticella per noi, per i clienti e per quello che uno studio gestito da studenti può realizzare. La comfort zone non ci interessa.",
      "We question the obvious answer. We use new tools, methods and perspectives whenever they help a project move forward.": "Mettiamo in discussione la risposta ovvia. Usiamo strumenti, metodi e prospettive nuove quando aiutano un progetto a progredire.",
      ", whether you're starting out, finishing your degree or studying for a master's. We care more about how you show up than your CV.": ", che tu sia al primo anno, alla fine del percorso o alla magistrale. Per noi conta più come ti presenti che quello che c'è sul CV.",
      "Our students deliver real projects for partners ranging from leading South Tyrolean companies to global firms.": "I nostri studenti realizzano progetti concreti per partner che vanno dalle principali aziende altoatesine a realtà globali.",
      "Web, data, product engineering. Build real tools for real clients, from prototypes to production systems.": "Web, dati, product engineering. Costruisci strumenti veri per clienti veri, dai prototipi ai sistemi in produzione.",
      "Creating a bond between unibz students and local businesses to make a meaningful contribution to society.": "Creare un legame tra gli studenti unibz e le realtà del territorio per dare un contributo concreto alla società.",
      "Identity, product, editorial, communication. You'll shape how JEAA and its partners show up in the world.": "Identità, prodotto, editoriale, comunicazione. Darai forma al modo in cui JEAA e i suoi partner si presentano al mondo.",
      "Tell us in one paragraph. We reply within 48 hours with an initial response and an invitation to talk. No forms or bots.": "Raccontacelo in un paragrafo. Rispondiamo entro 48 ore con un primo riscontro e un invito a parlarne. Niente moduli o bot.",
      "Junior Enterprise Alto Adige / Südtirol. A nonprofit student association based at the Free University of Bolzano.": "Junior Enterprise Alto Adige / Südtirol. Associazione studentesca senza scopo di lucro con sede presso la Libera Università di Bolzano.",
      "Five practice areas, delivered by Unibz students, supervised by mentors, priced for ambitious teams.": "Cinque aree di pratica, realizzate da studenti Unibz, seguite da mentor, con prezzi pensati per team ambiziosi.",
      "Business strategy, finance, marketing and operations. Lead client engagements from scoping to delivery.": "Strategia, finanza, marketing, operations, guida progetti cliente dallo scoping al delivery.",
      "Project drops, recruitment windows, partner announcements &amp; behind-the-scenes from Bolzano.": "Lanci di progetti, finestre di recruitment, annunci dei partner e dietro le quinte da Bolzano.",
      "Project drops, recruitment windows, partner announcements & behind-the-scenes from Bolzano.": "Lanci di progetti, finestre di recruitment, annunci dei partner e dietro le quinte da Bolzano.",
      "Industrial, food, energy and logistics. Bring technical rigor to strategy work that needs it.": "Industriale, food, energia, logistica, porta rigore tecnico dove la strategia lo richiede.",
      "A final report, prototype, agent or campaign presented in a live walkthrough.": "Un report, prototipo, agent o campagna presentati in una sessione dal vivo.",
      "A kickoff call, followed by a written brief and scoping document signed within 5 days.": "Una chiamata iniziale, poi un brief scritto e un documento di scoping firmati entro 5 giorni.",
      "You’re kind, reliable, and curious about people who aren’t like you": "Sei gentile, affidabile e curioso verso persone diverse da te",
      "Documentation, 30-day support window and a satisfaction guarantee.": "Documentazione, finestra di supporto di 30 giorni e garanzia di soddisfazione.",
      "Desk + field work. Weekly updates, lightweight, no bloated decks.": "Lavoro desk + campo. Aggiornamenti settimanali leggeri, niente deck gonfi.",
      "Integrations: Slack, Notion, HubSpot, Zapier, custom APIs": "Integrazioni: Slack, Notion, HubSpot, Zapier, API personalizzate",
      "© 2026 JEAA · Alto Adige · Südtirol · VAT IT 03279910214": "© 2026 JEAA · Alto Adige · Südtirol · P.IVA IT 03279910214",
      "Tell us about your brief. The first scoping call is free.": "Raccontaci il tuo brief, una prima call di scoping è gratuita.",
      "You want to learn by building things that actually ship": "Vuoi imparare costruendo cose che vengono davvero consegnate",
      "Active unibz student, any degree programme, any year": "Studente unibz attivo, qualunque corso di laurea, qualunque anno",
      "You’re comfortable in English (our working language)": "Te la cavi in inglese (la nostra lingua di lavoro)",
      "Used to personalize content and measure campaigns.": "Usati per personalizzare i contenuti e misurare le campagne.",
      "LLM orchestration (OpenAI, Anthropic, open-source)": "Orchestrazione LLM (OpenAI, Anthropic, open-source)",
      "Required for the site to function. Always active.": "Necessari al funzionamento del sito. Sempre attivi.",
      "Anonymous usage data to help us improve the site.": "Dati d'uso anonimi per aiutarci a migliorare il sito.",
      "“I joined to build something. I stayed for the": "«Mi sono unito per costruire qualcosa. Sono rimasto per le",
      "CRM, OKRs &amp; project tracking dashboards": "Dashboard CRM, OKR e project tracking",
      "Content strategy &amp; editorial calendars": "Strategia dei contenuti e piani editoriali",
      "Scoping sessions with founders &amp; teams": "Sessioni di scoping con founder e team",
      "Hybrid engagements mixing any of the above": "Progetti ibridi che mescolano gli ambiti qui sopra",
      "Deployment, monitoring &amp; handoff docs": "Deploy, monitoraggio e documentazione di handoff",
      "Survey design &amp; trilingual interviews": "Disegno di survey e interviste trilingue",
      "Fixed-fee or time &amp; materials pricing": "Prezzo a forfait o time & materials",
      "Webflow, Framer, Next.js or custom stack": "Webflow, Framer, Next.js o stack custom",
      "Custom visual identity or applied brand": "Identità visiva custom o applicazione del brand",
      "CRM, OKRs & project tracking dashboards": "Dashboard CRM, OKR e project tracking",
      "Automations (Make, Zapier, native APIs)": "Automazioni (Make, Zapier, API native)",
      "Content strategy & editorial calendars": "Strategia dei contenuti e piani editoriali",
      "Scoping sessions with founders & teams": "Sessioni di scoping con founder e team",
      "Deployment, monitoring & handoff docs": "Deploy, monitoraggio e documentazione di handoff",
      "Competitive &amp; industry landscapes": "Analisi competitiva e di settore",
      "Survey design & trilingual interviews": "Disegno di survey e interviste trilingue",
      "Interdisciplinary squads across unibz": "Team interdisciplinari da tutto unibz",
      "Fixed-fee or time & materials pricing": "Prezzo a forfait o time & materials",
      "Business IT Design Consulting Agency": "Agenzia di consulenza Business, IT e Design",
      "Photo, video &amp; motion production": "Produzione foto, video e motion",
      "students from every faculty of unibz": "studenti da ogni facoltà di unibz",
      "To reduce the gap between theory and practice": "Per colmare il divario tra teoria e pratica",
      "To reduce the theory - practice gap": "Per colmare il divario tra teoria e pratica",
      "© 2026 JEAA · Alto Adige · Südtirol": "© 2026 JEAA · Alto Adige · Südtirol",
      "Workflow mapping &amp; agent design": "Mappatura dei workflow e design degli agent",
      "Community management (IT / DE / EN)": "Community management (IT / DE / EN)",
      "Team onboarding &amp; written SOPs": "Onboarding del team e SOP scritte",
      "SEO, analytics &amp; CMS handover": "SEO, analytics e passaggio del CMS",
      "Competitive & industry landscapes": "Analisi competitiva e di settore",
      "Segment &amp; persona definition": "Definizione di segmenti e persona",
      "Photo, video & motion production": "Produzione foto, video e motion",
      "Workflow mapping & agent design": "Mappatura dei workflow e design degli agent",
      "Eight leads steering a team of": "Otto responsabili alla guida di un team di",
      "Team onboarding & written SOPs": "Onboarding del team e SOP scritte",
      "across the Junior Enterprise.": "all'interno della Junior Enterprise.",
      "UX &amp; content architecture": "UX e architettura dei contenuti",
      "SEO, analytics & CMS handover": "SEO, analytics e passaggio del CMS",
      "Notion workspace architecture": "Architettura del workspace Notion",
      "Monthly performance reporting": "Report mensili sulle performance",
      "Curious what we actually do?": "Curioso di sapere cosa facciamo davvero?",
      "Segment & persona definition": "Definizione di segmenti e persona",
      "JOIN JEAA · RECRUITMENT 2026": "UNISCITI A JEAA · RECRUITMENT 2026",
      "Projects delivered annually": "Progetti consegnati all'anno",
      "We use cookies to make JEAA": "Usiamo i cookie per rendere JEAA",
      "Run only by Unibz Students": "Gestita interamente da studenti Unibz",
      "Notion · Airtable · Linear": "Notion · Airtable · Linear",
      "UX & content architecture": "UX e architettura dei contenuti",
      "39100 Bozen (BZ), Italy": "39100 Bolzano (BZ), Italia",
      "Got a brief, a problem,": "Hai un brief, un problema,",
      "Deadline · 18 October 2026": "Scadenza candidature · 18 ottobre 2026",
      "· 23:59 (Rome time)": "· 23:59 (ora italiana)",
      "Application deadline": "Scadenza candidature",
      "October 2026": "Ottobre 2026",
      "23:59 (Rome time)": "23:59 (ora italiana)",
      "JEAA Member, III year": "Membro JEAA, III anno",
      "Different environments": "Settori diversi",
      "TAM / SAM / SOM sizing": "Stima TAM / SAM / SOM",
      "Start a conversation →": "Inizia una conversazione →",
      "Alto Adige · Südtirol": "Alto Adige · Südtirol",
      "Let's build something": "Costruiamo qualcosa di",
      "All faculties welcome": "Tutte le facoltà sono benvenute",
      "Applications close in": "Le candidature chiudono tra",
      "doing the real thing.": "facendo sul serio.",
      "WHO WE'RE LOOKING FOR": "CHI STIAMO CERCANDO",
      "Open application form": "Apri il form di candidatura",
      "Trusted by ambitious": "Scelti da team",
      "Explore our services": "Esplora i nostri servizi",
      "Vision &amp; mission": "Visione e missione",
      "Junior Entrepreneurs": "Junior Entrepreneurs",
      "Partners & Projects": "Partner e Progetti",
      "Languages worked in": "Lingue di lavoro",
      "Vision &amp; Values": "Visione e valori",
      "Piazza Università 1": "Piazza Università 1",
      "Python · TypeScript": "Python · TypeScript",
      "Retainer or project": "Retainer o progetto",
      "who built with me.”": "che hanno costruito con me.»",
      "Projects delivered": "Progetti realizzati",
      "Innovative Mindset": "Mentalità Innovativa",
      "Junior Enterprises": "Junior Enterprises",
      "Tell us about your": "Raccontaci il tuo",
      "Tax Code &amp; VAT": "C.F. e P.IVA",
      "Bozen, 46.4983° N": "Bolzano, 46.4983° N",
      "39100 Bolzano · BZ": "39100 Bolzano · BZ",
      "Strictly necessary": "Strettamente necessari",
      "Services that turn": "Servizi che trasformano",
      "No brief too weird": "Nessun brief troppo strano",
      "RECRUITMENT · 2026": "RECRUITMENT · 2026",
      "Applications close": "Le candidature chiudono",
      "Junior Enterprise": "Junior Enterprise",
      "Applications open": "Candidature aperte",
      "· recruitment 2026": "· selezioni 2026",
      "APPLICATIONS OPEN": "CANDIDATURE APERTE",
      "Find your place at JEAA.": "Trova il tuo posto in JEAA.",
      "Open": "Aperte",
      "Recruitment 2026": "Selezioni 2026",
      "Applications are open to students from every faculty.": "Le candidature sono aperte agli studenti di tutte le facoltà.",
      "Applications closed": "Candidature chiuse",
      "· next window to be announced": "· prossima apertura da annunciare",
      "Get in touch": "Scrivici",
      "APPLICATIONS CLOSED": "CANDIDATURE CHIUSE",
      "Missed the window?": "Hai perso la scadenza?",
      "If you feel strongly about joining JEAA, write to us directly. We read every message and reply personally.": "Se ci tieni a entrare in JEAA, scrivici direttamente. Leggiamo ogni messaggio e rispondiamo personalmente.",
      "Email info@jeaa.it": "Scrivi a info@jeaa.it",
      "Next recruitment · to be announced": "Prossime selezioni · da annunciare",
      "Applications are": "Le candidature sono",
      "closed.": "chiuse.",
      "The application form is currently closed. If you would still like to join JEAA, write to us directly.": "Il modulo di candidatura è chiuso. Se vuoi comunque entrare in JEAA, scrivici direttamente.",
      "Back to home": "Torna alla home",
      "Closed": "Chiuse",
      "Write to us if you would still like to join.": "Scrivici se vuoi comunque unirti a JEAA.",
      "More than a team.": "Più di un team.",
      "We're looking for": "Cerchiamo",
      "Engineering &amp;": "Ingegneria e",
      "Friday, 23:59 CET": "Venerdì, 23:59 CET",
      "Vision & mission": "Visione e missione",
      "A bridge between": "Un ponte tra",
      "Internationalism": "Internazionalismo",
      "STAY IN THE LOOP": "RESTA AGGIORNATO",
      "for years after.": "for years after.",
      "Start a project": "Avvia un progetto",
      "Vision, mission": "Visione, missione",
      "JEAA is part of": "JEAA fa parte di",
      "Vision & Values": "Visione e valori",
      "Cookie settings": "Impostazioni cookie",
      "business value.": "valore aziendale.",
      "A family across": "Una famiglia in",
      "Economics &amp;": "Economia e",
      "What drives us": "Cosa ci guida",
      "Tax Code & VAT": "C.F. e P.IVA",
      "Privacy Policy": "Privacy Policy",
      "academic rigor": "il rigore accademico",
      "Practice areas": "Aree di pratica",
      "01 · Community": "01 · Community",
      "every faculty.": "ogni facoltà.",
      "Every faculty.": "Ogni facoltà.",
      "Ask a question": "Fai una domanda",
      "What we offer": "Cosa offriamo",
      "Join the team": "Unisciti al team",
      "Of experience": "Di esperienza",
      "Legal address": "Sede legale",
      "Cookie Policy": "Cookie Policy",
      "No surprises.": "Nessuna sorpresa.",
      "Engineering &": "Ingegneria e",
      "Five minutes.": "Cinque minuti.",
      "What’s JEAA?": "Cos'è JEAA?",
      "What's JEAA?": "Cos'è JEAA?",
      "teams across": "ambiziosi in tutta",
      "Save choices": "Salva scelte",
      "Intelligence": "Intelligence",
      "Design + Dev": "Design + Dev",
      "Productivity": "Produttività",
      "Quant + Qual": "Quant + Qual",
      "Social Media": "Social Media",
      "Tell us your": "Dicci la tua",
      "03 · Network": "03 · Network",
      "Design &amp;": "Design e",
      "executives.": "responsabili.",
      "42 students": "42 studenti",
      "Engagements": "Progetti",
      "Management.": "Management.",
      "How we work": "Come lavoriamo",
      "Four steps.": "Quattro step.",
      "A place you": "Un posto a cui",
      "02 · Growth": "02 · Crescita",
      "Economics &": "Economia e",
      "Contact us": "Contattaci",
      "Alto Adige": "Alto Adige",
      "university": "università",
      "territory.": "territorio.",
      "Visit page": "Visita la pagina",
      "Accept all": "Accetta tutti",
      "Reject all": "Rifiuta tutti",
      "Operations": "Operations",
      "Open brief": "Brief aperto",
      "Your first": "Il tuo primo",
      "Doors open": "Porte aperte",
      "Management": "Management",
      "May · 2026": "maggio · 2026",
      "Join JEAA": "Unisciti a JEAA",
      "JE Italy.": "JE Italia.",
      "Customize": "Personalizza",
      "Analytics": "Analisi",
      "Marketing": "Marketing",
      "Languages": "Lingue",
      "Research.": "Ricerca.",
      "Discovery": "Discovery",
      "or a wild": "o un'idea",
      "Apply now": "Candidati ora",
      "attitude.": "attitudine.",
      "mission.": "missione.",
      "Mission.": "Missione.",
      "Ambition": "Ambizione",
      "The team": "Il team",
      "Meet our": "Incontra i nostri",
      "project.": "progetto.",
      "Projects": "Progetti",
      "Builder.": "Builder.",
      "Insights": "Insight",
      "3 to 10 weeks": "Da 3 a 10 settimane",
      "Research": "Ricerca",
      "Why join": "Perché unirsi",
      "WHY JOIN": "PERCHÉ UNIRSI",
      "Learn by": "Impara",
      "Design &": "Design e",
      "Computer": "Informatica",
      "Sciences": "Scienze",
      "vision,": "visione,",
      "values.": "valori.",
      "Vision.": "Visione.",
      "Contact": "Contatti",
      "Cookies": "Cookie",
      "Agents.": "Agenti.",
      "2 to 8 weeks": "Da 2 a 8 settimane",
      "Product": "Prodotto",
      "Website": "Sito Web",
      "3 to 8 weeks": "Da 3 a 8 settimane",
      "2 to 6 weeks": "Da 2 a 6 settimane",
      "Ongoing": "Continuativo",
      "Deliver": "Delivery",
      "Handoff": "Passaggio di consegne",
      "belong.": "appartenere.",
      "Science": "",
      "Minutes": "Minuti",
      "Scroll": "Scorri",
      "Italy.": "Italia.",
      "Values": "Valori",
      "Alumni": "Alumni",
      "Follow": "Segui",
      "Studio": "Studio",
      "better": "migliore",
      "Setup.": "Setup.",
      "Market": "Mercato",
      "people": "persone",
      "READY?": "PRONTO?",
      "About": "Chi siamo",
      "Apply": "Candidati",
      "Legal": "Informazioni legali",
      "Brand": "Brand",
      "idea.": "idea.",
      "real.": "reale.",
      "team.": "team.",
      "hours": "ore",
      "form.": "form.",
      "Hours": "Ore",
      "Home": "Home",
      "Team": "Team",
      "Your": "La tua",
      "What": "Cosa",
      "Work": "Attività",
      "into": "in",
      "days": "giorni",
      "Days": "Giorni",
      "our": "la nostra",
      "Who": "Chi",
      "Why": "Perché",
      "and": "e",
      "yrs": "anni",
      "/yr": "/anno",
      "24+": "24+",
      "min": "min",
      "sec": "sec",
      "One": "Un'unica",
      "Art": "Arte",
      "AI": "IA",
      "Four practice areas, delivered by Unibz students, supervised by mentors, priced for ambitious teams.": "Quattro aree di pratica, realizzate da studenti Unibz, seguite da mentor, con prezzi pensati per team ambiziosi.",
      "Business & Sales": "Business & Sales",
      "Business": "Business",
      "& Sales.": "& Sales.",
      "Numbers you can defend and a sales engine that runs. From market sizing and financial plans to pricing, funding applications and the playbook your team sells with.": "Numeri solidi e un motore commerciale che funziona. Dal dimensionamento del mercato e dal piano economico-finanziario a pricing, bandi e al playbook con cui vende il tuo team.",
      "Market research": "Market research",
      "Business plan & financial plan": "Business plan e piano economico-finanziario",
      "Support with grants & public funding": "Supporto a bandi e contributi",
      "Trilingual market research & customer surveys": "Ricerca di mercato e customer survey trilingue",
      "Pricing, margin analysis & revenue management": "Pricing, analisi dei margini e revenue management",
      "Sales playbook, CRM setup & sales training": "Sales playbook, setup CRM e training di vendita",
      "Strategy · Finance": "Strategia · Finanza",
      "06 services": "06 servizi",
      "05 services": "05 servizi",
      "Marketing & Design": "Marketing & Design",
      "& Design.": "& Design.",
      "A brand people recognise in three languages. Strategy, identity and content, produced in-house by our design and communication students.": "Un brand riconoscibile in tre lingue. Strategia, identità e contenuti, prodotti in-house dai nostri studenti di design e comunicazione.",
      "Social media management & content production": "Social Media Management e produzione contenuti",
      "Marketing & communication plan": "Piano marketing e comunicazione",
      "Brand identity & rebranding": "Brand identity e rebranding",
      "Professional IT / DE / EN localization": "Localizzazione professionale IT / DE / EN",
      "Employer branding content": "Contenuti employer branding",
      "Brand · Content": "Brand · Contenuti",
      "IT & AI": "IT & IA",
      "IT": "IT",
      "& AI.": "& IA.",
      "Tools your team actually uses. Websites, dashboards, knowledge bases and AI agents, built by our engineers and connected to the systems you already have.": "Strumenti che il tuo team usa davvero. Siti web, dashboard, knowledge base e agenti IA, sviluppati dai nostri ingegneri e collegati ai sistemi che hai già.",
      "Website builder": "Website builder",
      "Business intelligence & reporting dashboards": "Business intelligence e dashboard di reporting",
      "Company knowledge base": "Knowledge base aziendale",
      "Trilingual AI chatbot": "Chatbot IA trilingue",
      "AI agents & automations": "Agenti IA e automazioni",
      "HR & Audit": "HR & Audit",
      "HR": "HR",
      "& Audit.": "& Audit.",
      "Attract the right people and see your company the way others do. Recruiting, engagement and customer experience, measured with care.": "Attira le persone giuste e guarda la tua azienda con gli occhi degli altri. Recruiting, engagement e customer experience, misurati con cura.",
      "Employer branding & university recruiting (incl. employer value proposition training)": "Employer branding e recruiting universitario (formazione generale, es. employer value proposition)",
      "Business games & university events": "Business game ed eventi in università",
      "Job descriptions & selection process design": "Job description e progettazione del processo di selezione",
      "Workplace climate & engagement survey": "Indagine clima ed engagement",
      "Mystery shopping & customer experience audit": "Mystery shopping e audit della customer experience",
      "People · CX": "Persone · CX",
      "Custom": "Progetti",
      "projects.": "su misura.",
      "rd": ""
    },

    de: {
      "JEAA is a non-profit student association based in Bolzano, officially registered as a junior enterprise within the European network. We work with companies, public institutions and startups in South Tyrol, offering consulting services that translate academic knowledge into practical value.": "JEAA ist ein gemeinnütziger Studierendenverein mit Sitz in Bozen, offiziell eingetragen als Junior Enterprise im europäischen Netzwerk. Wir arbeiten mit Unternehmen, öffentlichen Einrichtungen und Startups in Südtirol, und bieten Beratungsleistungen, die akademisches Wissen in konkreten Mehrwert übersetzen.",
      "Not every project fits a menu. If you have a brief, a hunch or a problem you can't quite name, tell us about it. We'll explore it with you and suggest a team and a way to work. If we're not the right fit, we'll say so.": "Nicht jedes Projekt passt in ein Menü. Wenn Sie ein Briefing, eine Idee oder ein Problem haben, das Sie noch nicht genau benennen können, erzählen Sie uns davon. Wir schauen es uns gemeinsam an und schlagen ein Team und eine passende Arbeitsweise vor. Wenn wir nicht die Richtigen sind, sagen wir es offen.",
      "We're students learning together through late night revisions in the university library, shared wins and mistakes we can learn from without blame. JEAA is a place where your work matters, and so do you.": "Wir lernen gemeinsam: bei langen Abenden in der Universitätsbibliothek, gemeinsamen Erfolgen und Fehlern, aus denen wir ohne Schuldzuweisungen lernen. Bei JEAA zählt deine Arbeit, und du zählst auch.",
      "Junior Enterprises Italy is the Italian association of Junior Enterprises. Founded in 1992, it connects 37 Italian universities and ensures the continuous growth of Italian Junior Entrepreneurs.": "Junior Enterprises Italia ist der italienische Dachverband der Junior Enterprises. 1992 gegründet, verbindet er 37 italienische Universitäten und sichert das kontinuierliche Wachstum der italienischen Junior Entrepreneurs.",
      "JEAA isn't an internship, a club or another line on a CV. It's thirty-two students from every faculty of unibz building a consulting firm together and helping each other grow.": "JEAA ist kein Praktikum, kein Club und keine weitere Zeile im Lebenslauf. Es sind zweiunddreißig Studierende aus allen Fakultäten der unibz, die gemeinsam eine Beratungsagentur aufbauen und miteinander wachsen.",
      "We use essential cookies to run this site. With your consent, we also use analytics and marketing cookies to understand how the site is used and improve it. You can change your choice anytime.": "Wir verwenden notwendige Cookies, damit diese Website funktioniert. Mit Ihrer Zustimmung nutzen wir auch Analyse- und Marketing-Cookies, um die Nutzung zu verstehen und die Website zu verbessern. Sie können Ihre Auswahl jederzeit ändern.",
      "Thirty-two students across Economics, Design, Engineering and Computer Science who have your back. Weekend retreats, shared dinners and inside jokes that last long after graduation.": "Zweiunddreißig Studierende aus Wirtschaft, Design, Ingenieurwesen und Informatik, die sich gegenseitig unterstützen. Gemeinsame Wochenenden, Abendessen und Witze, die lange nach dem Abschluss bleiben.",
      "The operating system your team has been missing: Notion workspaces, dashboards and internal tools that actually get used, because we design them with the people who'll use them.": "Das Betriebssystem, das Ihrem Team gefehlt hat, Notion-Workspaces, Dashboards und interne Tools, die tatsächlich genutzt werden, weil wir sie mit den Menschen gestalten, die sie einsetzen.",
      "200+ alumni across Milan, London, Zurich, Berlin. Part of JE Italy (37 JEs, 1700+ students) and JE Europe. Die Menschen, die du in JEAA triffst, werden deine berufliche Familie.": "200+ Alumni in Mailand, London, Zürich, Berlin. Teil von JE Italia (37 JEs, 1700+ Studierende) und JE Europa. Die Menschen, die du in JEAA triffst, werden deine berufliche Familie.",
      "Custom autonomous agents handle repeatable tasks such as lead qualification, inbox triage and document processing. We connect them to the tools you already use.": "Maßgeschneiderte autonome Agents übernehmen wiederkehrende Aufgaben wie Leadqualifizierung, Posteingang und Dokumentenverarbeitung. Wir verbinden sie mit den Tools, die Sie bereits nutzen.",
      "To bridge academic learning and real business practice, our students deliver consulting projects for the companies that shape our region, supervised by mentors who care.": "Akademisches Lernen und reale Unternehmenspraxis verbinden, Studierende liefern Beratungsprojekte für die Unternehmen, die unsere Region prägen, begleitet von engagierten Mentor:innen.",
      "Real clients, real deliverables, real stakes. You'll pitch to partners like EY and Loacker, lead projects, and walk out of JEAA with skills no lecture can teach you.": "Echte Kunden, echte Deliverables, echter Einsatz. Du pitcht bei Partnern wie EY und Loacker, leitest Projekte und verlässt JEAA mit Fähigkeiten, die keine Vorlesung vermitteln kann.",
      "The application is a short form about you, why you want to join and what you'd bring to the team. No cover letter or GPA. Just you, in your own words.": "Das Bewerbungsformular ist kurz: Wer du bist, warum du mitmachen willst und was du ins Team einbringst. Kein Anschreiben und keine Durchschnittsnote. Nur du, in deinen eigenen Worten.",
      "Defensible, field-grounded reads on your market: sizing, segments, competitors and customer truth, paired with qualitative insight from South Tyrol and beyond.": "Belastbare, feldgeprüfte Einsichten zu Ihrem Markt, Sizing, Segmente, Wettbewerber und Kundenwahrheit, ergänzt durch qualitative Insights aus Südtirol und darüber hinaus.",
      "A consulting studio run by Unibz students, delivering business, IT and design projects for companies, startups and public institutions across South Tyrol.": "Ein Beratungsstudio, geführt von Unibz-Studierenden, Business-, IT- und Design-Projekte für Unternehmen, Startups und öffentliche Institutionen in Südtirol.",
      "Fast, clean websites that fit your brand, from landing pages and portfolios to complete marketing sites. Designed by our studio students and built by our engineers.": "Schnelle, klare Websites, die zu Ihrer Marke passen: von Landing Pages und Portfolios bis zu vollständigen Marketingseiten. Gestaltet von unseren Designstudierenden und umgesetzt von unseren Entwickler:innen.",
      "Presence without the agency premium. Strategy, creative, production and community, run in-house by our design and communication students.": "Präsenz ohne Agenturaufschlag. Strategie, Kreation, Produktion und Community, in-house von unseren Design- und Kommunikations-Studierenden.",
      "Trilingual by default, European by network. As part of JE Italy and JE Europe, we think across borders because our region already does.": "Dreisprachig von Haus aus, europäisch im Netzwerk. Teil von JE Italia und JE Europa, wir denken über Grenzen hinweg, weil unsere Region es bereits tut.",
      "We set a high bar for ourselves, our clients and the work a student led firm can deliver. Comfortable is not interesting.": "Wir setzen hohe Maßstäbe für uns, unsere Kunden und die Arbeit, die ein von Studierenden geführtes Unternehmen leisten kann. Bequem ist uninteressant.",
      "We question the obvious answer. We use new tools, methods and perspectives whenever they help a project move forward.": "Wir hinterfragen die offensichtliche Antwort. Wir nutzen neue Tools, Methoden und Perspektiven, wenn sie ein Projekt voranbringen.",
      ", whether you're starting out, finishing your degree or studying for a master's. We care more about how you show up than your CV.": ", egal ob du gerade anfängst, kurz vor dem Abschluss stehst oder im Master studierst. Uns ist wichtiger, wie du dich einbringst, als dein Lebenslauf.",
      "Our students deliver real projects for partners ranging from leading South Tyrolean companies to global firms.": "Unsere Studierenden setzen reale Projekte für Partner um, von führenden Südtiroler Unternehmen bis zu globalen Firmen.",
      "Web, data, product engineering. Build real tools for real clients, from prototypes to production systems.": "Web, Daten, Product Engineering. Baue echte Tools für echte Kunden, vom Prototyp zum Produktivsystem.",
      "Creating a bond between unibz students and local businesses to make a meaningful contribution to society.": "Eine Verbindung zwischen Unibz-Studierenden and lokalen Unternehmen schaffen, um einen spürbaren Beitrag zur Gesellschaft zu leisten.",
      "Identity, product, editorial, communication. You'll shape how JEAA and its partners show up in the world.": "Identität, Produkt, Redaktion, Kommunikation. Du prägst, wie JEAA und seine Partner in der Welt auftreten.",
      "Tell us in one paragraph. We reply within 48 hours with an initial response and an invitation to talk. No forms or bots.": "Erzählen Sie es uns in einem Absatz. Wir antworten innerhalb von 48 Stunden mit einer ersten Einschätzung und einer Einladung zum Gespräch. Keine Formulare oder Bots.",
      "Junior Enterprise Alto Adige / Südtirol. A nonprofit student association based at the Free University of Bolzano.": "Junior Enterprise Alto Adige / Südtirol. Gemeinnütziger Studierendenverein mit Sitz an der Freien Universität Bozen.",
      "Five practice areas, delivered by Unibz students, supervised by mentors, priced for ambitious teams.": "Fünf Praxisfelder, umgesetzt von Unibz-Studierenden, begleitet von Mentor:innen, bepreist für ambitionierte Teams.",
      "Business strategy, finance, marketing and operations. Lead client engagements from scoping to delivery.": "Business-Strategie, Finanzen, Marketing, Operations, leite Kundenprojekte vom Scoping bis zur Übergabe.",
      "Project drops, recruitment windows, partner announcements &amp; behind-the-scenes from Bolzano.": "Projekt-Launches, Recruiting-Phasen, Partner-News und Einblicke aus Bozen.",
      "Project drops, recruitment windows, partner announcements & behind-the-scenes from Bolzano.": "Projekt-Launches, Recruiting-Phasen, Partner-News und Einblicke aus Bozen.",
      "Industrial, food, energy and logistics. Bring technical rigor to strategy work that needs it.": "Industrie, Food, Energie, Logistik, bring technische Strenge in Strategiearbeit, die das braucht.",
      "A final report, prototype, agent or campaign presented in a live walkthrough.": "Ein abschließender Bericht, Prototyp, Agent oder eine Kampagne, vorgestellt in einer Livepräsentation.",
      "A kickoff call, followed by a written brief and scoping document signed within 5 days.": "Ein Auftaktgespräch, gefolgt von einem schriftlichen Briefing und einem Scopingdokument, das innerhalb von 5 Tagen unterzeichnet wird.",
      "You’re kind, reliable, and curious about people who aren’t like you": "Du bist freundlich, verlässlich und neugierig auf Menschen, die anders sind als du",
      "Documentation, 30-day support window and a satisfaction guarantee.": "Dokumentation, 30 Tage Support-Fenster und Zufriedenheitsgarantie.",
      "Desk + field work. Weekly updates, lightweight, no bloated decks.": "Desk- und Feldarbeit. Wöchentliche, knappe Updates, keine aufgeblähten Decks.",
      "Integrations: Slack, Notion, HubSpot, Zapier, custom APIs": "Integrationen: Slack, Notion, HubSpot, Zapier, individuelle APIs",
      "© 2026 JEAA · Alto Adige · Südtirol · VAT IT 03279910214": "© 2026 JEAA · Alto Adige · Südtirol · USt-IdNr. IT 03279910214",
      "Tell us about your brief. The first scoping call is free.": "Erzählen Sie uns von Ihrem Briefing, ein erstes Scoping-Gespräch ist kostenfrei.",
      "You want to learn by building things that actually ship": "Du willst lernen, indem du Dinge baust, die wirklich live gehen",
      "Active unibz student, any degree programme, any year": "Aktive:r Unibz-Studierende:r, beliebiger Studiengang, beliebiges Jahr",
      "You’re comfortable in English (our working language)": "Du kommst gut mit Englisch zurecht (unsere Arbeitssprache)",
      "Used to personalize content and measure campaigns.": "Für personalisierte Inhalte und Kampagnen-Messung.",
      "LLM orchestration (OpenAI, Anthropic, open-source)": "LLM-Orchestrierung (OpenAI, Anthropic, Open-Source)",
      "Required for the site to function. Always active.": "Erforderlich für den Betrieb der Seite. Immer aktiv.",
      "Anonymous usage data to help us improve the site.": "Anonyme Nutzungsdaten, um die Seite zu verbessern.",
      "“I joined to build something. I stayed for the": "„Ich kam, um etwas zu bauen. Ich blieb wegen der",
      "CRM, OKRs &amp; project tracking dashboards": "CRM-, OKR- und Projekt-Tracking-Dashboards",
      "Content strategy &amp; editorial calendars": "Content-Strategie und Redaktionsplan",
      "Scoping sessions with founders &amp; teams": "Scoping-Sessions mit Gründer:innen und Teams",
      "Hybrid engagements mixing any of the above": "Hybride Projekte, die die obigen Felder kombinieren",
      "Deployment, monitoring &amp; handoff docs": "Deployment, Monitoring und Übergabedokumentation",
      "Survey design &amp; trilingual interviews": "Survey-Design und dreisprachige Interviews",
      "Fixed-fee or time &amp; materials pricing": "Festpreis oder Time & Materials",
      "Webflow, Framer, Next.js or custom stack": "Webflow, Framer, Next.js oder individueller Stack",
      "Custom visual identity or applied brand": "Individuelle Visual Identity oder Anwendung des Brands",
      "CRM, OKRs & project tracking dashboards": "CRM-, OKR- und Projekt-Tracking-Dashboards",
      "Automations (Make, Zapier, native APIs)": "Automationen (Make, Zapier, native APIs)",
      "Content strategy & editorial calendars": "Content-Strategie und Redaktionsplan",
      "Scoping sessions with founders & teams": "Scoping-Sessions mit Gründer:innen und Teams",
      "Deployment, monitoring & handoff docs": "Deployment, Monitoring und Übergabedokumentation",
      "Competitive &amp; industry landscapes": "Wettbewerbs- und Branchenanalysen",
      "Survey design & trilingual interviews": "Survey-Design und dreisprachige Interviews",
      "Interdisciplinary squads across unibz": "Interdisziplinäre Squads aus ganz Unibz",
      "Fixed-fee or time & materials pricing": "Festpreis oder Time & Materials",
      "Business IT Design Consulting Agency": "Business-, IT- und Design-Beratungsagentur",
      "Photo, video &amp; motion production": "Foto-, Video- und Motion-Produktion",
      "students from every faculty of unibz": "Studierende aus allen Fakultäten der Unibz",
      "To reduce the gap between theory and practice": "Um die Lücke zwischen Theorie und Praxis zu schließen",
      "To reduce the theory - practice gap": "Um die Lücke zwischen Theorie und Praxis zu schließen",
      "© 2026 JEAA · Alto Adige · Südtirol": "© 2026 JEAA · Alto Adige · Südtirol",
      "Workflow mapping &amp; agent design": "Workflow-Mapping und Agent-Design",
      "Community management (IT / DE / EN)": "Community-Management (IT / DE / EN)",
      "Team onboarding &amp; written SOPs": "Team-Onboarding und schriftliche SOPs",
      "SEO, analytics &amp; CMS handover": "SEO, Analytics und CMS-Übergabe",
      "Competitive & industry landscapes": "Wettbewerbs- und Branchenanalysen",
      "Segment &amp; persona definition": "Segment- und Persona-Definition",
      "Photo, video & motion production": "Foto-, Video- und Motion-Produktion",
      "Workflow mapping & agent design": "Workflow-Mapping und Agent-Design",
      "Eight leads steering a team of": "Acht Leads steuern ein Team aus",
      "Team onboarding & written SOPs": "Team-Onboarding und schriftliche SOPs",
      "across the Junior Enterprise.": "innerhalb der Junior Enterprise.",
      "UX &amp; content architecture": "UX und Content-Architektur",
      "SEO, analytics & CMS handover": "SEO, Analytics und CMS-Übergabe",
      "Notion workspace architecture": "Architektur des Notion-Workspaces",
      "Monthly performance reporting": "Monatliche Performance-Reports",
      "Curious what we actually do?": "Neugierig, was wir genau machen?",
      "Segment & persona definition": "Segment- und Persona-Definition",
      "JOIN JEAA · RECRUITMENT 2026": "JEAA BEITRETEN · RECRUITMENT 2026",
      "Projects delivered annually": "Projekte pro Jahr",
      "We use cookies to make JEAA": "Wir verwenden Cookies, um JEAA",
      "Run only by Unibz Students": "Ausschließlich geführt von Unibz-Studierenden",
      "Notion · Airtable · Linear": "Notion · Airtable · Linear",
      "UX & content architecture": "UX und Content-Architektur",
      "39100 Bozen (BZ), Italy": "39100 Bozen (BZ), Italien",
      "Got a brief, a problem,": "Hast du ein Briefing, ein Problem",
      "Deadline · 18 October 2026": "Bewerbungsschluss · 18. Oktober 2026",
      "· 23:59 (Rome time)": "· 23:59 Uhr (Ortszeit Rom)",
      "Application deadline": "Bewerbungsschluss",
      "October 2026": "Oktober 2026",
      "23:59 (Rome time)": "23:59 Uhr (Ortszeit Rom)",
      "JEAA Member, III year": "JEAA-Mitglied, 3. Studienjahr",
      "Different environments": "Verschiedene Branchen",
      "TAM / SAM / SOM sizing": "TAM-/SAM-/SOM-Sizing",
      "Start a conversation →": "Ein Gespräch beginnen →",
      "Alto Adige · Südtirol": "Alto Adige · Südtirol",
      "Let's build something": "Lass uns etwas",
      "All faculties welcome": "Alle Fakultäten willkommen",
      "Applications close in": "Bewerbungsschluss in",
      "doing the real thing.": "echte Erfahrungen.",
      "WHO WE'RE LOOKING FOR": "WEN WIR SUCHEN",
      "Open application form": "Bewerbungsformular öffnen",
      "Trusted by ambitious": "Das Vertrauen ehrgeiziger",
      "Explore our services": "Unsere Leistungen entdecken",
      "Vision &amp; mission": "Vision und Mission",
      "Junior Entrepreneurs": "Junior Entrepreneurs",
      "Partners & Projects": "Partner und Projekte",
      "Languages worked in": "Arbeitssprachen",
      "Vision &amp; Values": "Vision und Werte",
      "Piazza Università 1": "Universitätsplatz 1",
      "Python · TypeScript": "Python · TypeScript",
      "Retainer or project": "Retainer oder Projekt",
      "who built with me.”": "die es mit mir aufgebaut haben.“",
      "Projects delivered": "Abgeschlossene Projekte",
      "Innovative Mindset": "Innovative Denkweise",
      "Junior Enterprises": "Junior Enterprises",
      "Tell us about your": "Erzähle uns von deinem",
      "Tax Code &amp; VAT": "Steuernr. und USt-IdNr.",
      "Bozen, 46.4983° N": "Bozen, 46.4983° N",
      "39100 Bolzano · BZ": "39100 Bolzano · BZ",
      "Strictly necessary": "Technisch notwendig",
      "Services that turn": "Leistungen, die",
      "No brief too weird": "Kein Briefing zu ungewöhnlich",
      "RECRUITMENT · 2026": "RECRUITMENT · 2026",
      "Applications close": "Bewerbungsschluss",
      "Junior Enterprise": "Junior Enterprise",
      "Applications open": "Bewerbungen offen",
      "· recruitment 2026": "· Bewerbungsrunde 2026",
      "APPLICATIONS OPEN": "BEWERBUNGEN OFFEN",
      "Find your place at JEAA.": "Finde deinen Platz bei JEAA.",
      "Open": "Offen",
      "Recruitment 2026": "Bewerbungsrunde 2026",
      "Applications are open to students from every faculty.": "Bewerbungen sind für Studierende aller Fakultäten offen.",
      "Applications closed": "Bewerbungen geschlossen",
      "· next window to be announced": "· nächste Runde wird angekündigt",
      "Get in touch": "Kontaktiere uns",
      "APPLICATIONS CLOSED": "BEWERBUNGEN GESCHLOSSEN",
      "Missed the window?": "Frist verpasst?",
      "If you feel strongly about joining JEAA, write to us directly. We read every message and reply personally.": "Wenn du unbedingt bei JEAA mitmachen möchtest, schreib uns direkt. Wir lesen jede Nachricht und antworten persönlich.",
      "Email info@jeaa.it": "Schreib an info@jeaa.it",
      "Next recruitment · to be announced": "Nächste Bewerbungsrunde · wird angekündigt",
      "Applications are": "Bewerbungen sind",
      "closed.": "geschlossen.",
      "The application form is currently closed. If you would still like to join JEAA, write to us directly.": "Das Bewerbungsformular ist derzeit geschlossen. Wenn du trotzdem bei JEAA mitmachen möchtest, schreib uns direkt.",
      "Back to home": "Zur Startseite",
      "Closed": "Geschlossen",
      "Write to us if you would still like to join.": "Schreib uns, wenn du trotzdem mitmachen möchtest.",
      "More than a team.": "Mehr als ein Team.",
      "We're looking for": "Wir suchen",
      "Engineering &amp;": "Ingenieurwesen und",
      "Friday, 23:59 CET": "Freitag, 23:59 MEZ",
      "Vision & mission": "Vision und Mission",
      "A bridge between": "Eine Brücke zwischen",
      "Internationalism": "Internationalität",
      "STAY IN THE LOOP": "AUF DEM LAUFENDEN BLEIBEN",
      "for years after.": "für Jahre danach.",
      "Start a project": "Projekt starten",
      "Vision, mission": "Vision, Mission",
      "JEAA is part of": "JEAA ist Teil von",
      "Vision & Values": "Vision und Werte",
      "Cookie settings": "Cookie-Einstellungen",
      "business value.": "geschäftlichen Mehrwert verwandeln.",
      "A family across": "Eine Familie über",
      "Economics &amp;": "Wirtschaft und",
      "What drives us": "Was uns antreibt",
      "Tax Code & VAT": "Steuernr. und USt-IdNr.",
      "Privacy Policy": "Datenschutz",
      "academic rigor": "akademischen Anspruch",
      "Practice areas": "Praxisfelder",
      "01 · Community": "01 · Community",
      "every faculty.": "alle Fakultäten hinweg.",
      "Every faculty.": "Alle Fakultäten.",
      "Ask a question": "Eine Frage stellen",
      "What we offer": "Leistungen",
      "Join the team": "Ins Team kommen",
      "Of experience": "Erfahrung",
      "Legal address": "Rechtlicher Sitz",
      "Cookie Policy": "Cookie-Richtlinie",
      "No surprises.": "Keine Überraschungen.",
      "Engineering &": "Ingenieurwesen und",
      "Five minutes.": "Fünf Minuten.",
      "What’s JEAA?": "Was ist JEAA?",
      "What's JEAA?": "Was ist JEAA?",
      "teams across": "Teams in ganz",
      "Save choices": "Auswahl speichern",
      "Intelligence": "Intelligence",
      "Design + Dev": "Design + Dev",
      "Productivity": "Produktivität",
      "Quant + Qual": "Quant + Qual",
      "Social Media": "Social Media",
      "Tell us your": "Teile uns deine",
      "03 · Network": "03 · Netzwerk",
      "Design &amp;": "Design und",
      "executives.": "Vorstände kennen.",
      "42 students": "42 Studierenden",
      "Engagements": "Projekte",
      "Management.": "Management.",
      "How we work": "Wie wir arbeiten",
      "Four steps.": "Vier Schritte.",
      "A place you": "Ein Ort, an den du",
      "02 · Growth": "02 · Wachstum",
      "Economics &": "Wirtschaft und",
      "Contact us": "Kontakt",
      "Alto Adige": "Alto Adige",
      "university": "Universität",
      "territory.": "Region.",
      "Visit page": "Seite besuchen",
      "Accept all": "Alle akzeptieren",
      "Reject all": "Alle ablehnen",
      "Operations": "Operations",
      "Open brief": "Offenes Briefing",
      "Your first": "Dein erstes",
      "Doors open": "Türen öffnen sich",
      "Management": "Management",
      "May · 2026": "Mai · 2026",
      "Join JEAA": "JEAA beitreten",
      "JE Italy.": "JE Italy.",
      "Customize": "Anpassen",
      "Analytics": "Analyse",
      "Marketing": "Marketing",
      "Languages": "Sprachen",
      "Research.": "Forschung.",
      "Discovery": "Discovery",
      "or a wild": "oder eine wilde",
      "Apply now": "Jetzt bewerben",
      "attitude.": "Einstellung.",
      "mission.": "Mission.",
      "Mission.": "Mission.",
      "Ambition": "Ambition",
      "The team": "Das Team",
      "Meet our": "Lerne unsere",
      "project.": "Projekt.",
      "Projects": "Projekte",
      "Builder.": "Builder.",
      "Insights": "Insights",
      "3 to 10 weeks": "3 bis 10 Wochen",
      "Research": "Research",
      "Why join": "Warum mitmachen",
      "WHY JOIN": "WARUM MITMACHEN",
      "Learn by": "Lernen durch",
      "Design &": "Design und",
      "Computer": "Informatik",
      "Sciences": "Naturwissenschaften",
      "vision,": "Vision,",
      "values.": "Werte.",
      "Vision.": "Vision.",
      "Contact": "Kontakt",
      "Cookies": "Cookies",
      "Agents.": "Agents.",
      "2 to 8 weeks": "2 bis 8 Wochen",
      "Product": "Produkt",
      "Website": "Website",
      "3 to 8 weeks": "3 bis 8 Wochen",
      "2 to 6 weeks": "2 bis 6 Wochen",
      "Ongoing": "Laufend",
      "Deliver": "Deliver",
      "Handoff": "Handoff",
      "belong.": "gehörst.",
      "Science": "",
      "Minutes": "Minuten",
      "Scroll": "Scrollen",
      "Italy.": "Italien.",
      "Values": "Werte",
      "Alumni": "Alumni",
      "Follow": "Folge",
      "Studio": "Studio",
      "better": "besser zu machen",
      "Setup.": "Setup.",
      "Market": "Markt",
      "people": "Menschen",
      "READY?": "BEREIT?",
      "About": "Über uns",
      "Apply": "Bewerben",
      "Legal": "Impressum",
      "Brand": "Marke",
      "idea.": "Idee mit.",
      "real.": "Echtes bauen.",
      "team.": "Team.",
      "hours": "Std.",
      "form.": "Formular.",
      "Hours": "Stunden",
      "Home": "Home",
      "Team": "Team",
      "Your": "Deine",
      "What": "Was",
      "Work": "Projekte",
      "into": "in",
      "real": "echtes",
      "days": "Tagen",
      "Days": "Tage",
      "our": "unsere",
      "Who": "Wer",
      "Why": "Warum",
      "and": "und",
      "yrs": "J.",
      "/yr": "/J.",
      "24+": "24+",
      "min": "Min.",
      "sec": "Sek.",
      "One": "Eine",
      "Art": "Kunst",
      "AI": "KI",
      "Four practice areas, delivered by Unibz students, supervised by mentors, priced for ambitious teams.": "Vier Praxisfelder, umgesetzt von Unibz-Studierenden, begleitet von Mentor:innen, bepreist für ambitionierte Teams.",
      "Business & Sales": "Business & Sales",
      "Business": "Business",
      "& Sales.": "& Sales.",
      "Numbers you can defend and a sales engine that runs. From market sizing and financial plans to pricing, funding applications and the playbook your team sells with.": "Zahlen, die überzeugen, und ein Vertrieb, der läuft. Von Marktgröße und Finanzplan über Pricing und Förderanträge bis zum Playbook, mit dem dein Team verkauft.",
      "Market research": "Marktforschung",
      "Business plan & financial plan": "Businessplan & Finanzplan",
      "Support with grants & public funding": "Unterstützung bei Ausschreibungen & Förderungen",
      "Trilingual market research & customer surveys": "Dreisprachige Marktforschung & Kundenumfragen",
      "Pricing, margin analysis & revenue management": "Pricing, Margenanalyse & Revenue Management",
      "Sales playbook, CRM setup & sales training": "Sales Playbook, CRM-Setup & Vertriebstraining",
      "Strategy · Finance": "Strategie · Finanzen",
      "06 services": "06 Leistungen",
      "05 services": "05 Leistungen",
      "Marketing & Design": "Marketing & Design",
      "& Design.": "& Design.",
      "A brand people recognise in three languages. Strategy, identity and content, produced in-house by our design and communication students.": "Eine Marke, die man in drei Sprachen erkennt. Strategie, Identität und Content, intern produziert von unseren Design- und Kommunikationsstudierenden.",
      "Social media management & content production": "Social Media Management & Content-Produktion",
      "Marketing & communication plan": "Marketing- & Kommunikationsplan",
      "Brand identity & rebranding": "Brand Identity & Rebranding",
      "Professional IT / DE / EN localization": "Professionelle Lokalisierung IT / DE / EN",
      "Employer branding content": "Employer-Branding-Content",
      "Brand · Content": "Marke · Content",
      "IT & AI": "IT & KI",
      "IT": "IT",
      "& AI.": "& KI.",
      "Tools your team actually uses. Websites, dashboards, knowledge bases and AI agents, built by our engineers and connected to the systems you already have.": "Tools, die dein Team wirklich nutzt. Websites, Dashboards, Wissensdatenbanken und KI-Agenten, gebaut von unseren Engineers und verbunden mit deinen bestehenden Systemen.",
      "Website builder": "Website Builder",
      "Business intelligence & reporting dashboards": "Business Intelligence & Reporting-Dashboards",
      "Company knowledge base": "Unternehmens-Wissensdatenbank",
      "Trilingual AI chatbot": "Dreisprachiger KI-Chatbot",
      "AI agents & automations": "KI-Agenten & Automatisierungen",
      "HR & Audit": "HR & Audit",
      "HR": "HR",
      "& Audit.": "& Audit.",
      "Attract the right people and see your company the way others do. Recruiting, engagement and customer experience, measured with care.": "Gewinne die richtigen Menschen und sieh dein Unternehmen mit den Augen anderer. Recruiting, Engagement und Customer Experience, sorgfältig gemessen.",
      "Employer branding & university recruiting (incl. employer value proposition training)": "Employer Branding & Hochschulrecruiting (inkl. Schulung zur Employer Value Proposition)",
      "Business games & university events": "Business Games & Events an der Universität",
      "Job descriptions & selection process design": "Stellenbeschreibungen & Gestaltung des Auswahlprozesses",
      "Workplace climate & engagement survey": "Betriebsklima- & Engagement-Umfrage",
      "Mystery shopping & customer experience audit": "Mystery Shopping & Customer-Experience-Audit",
      "People · CX": "Menschen · CX",
      "Custom": "Individuelle",
      "projects.": "Projekte.",
      "rd": ""
    }
  };

  // -------------------- CORE --------------------
  const STORAGE_KEY = 'jeaaLang';
  const SUPPORTED = ['en', 'it', 'de'];
  const ORIG = new WeakMap(); // textNode -> original English text
  let currentLang = 'en';

  function getSavedLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v && SUPPORTED.includes(v)) return v;
    } catch (e) {}
    return 'en';
  }

  function saveLang(l) {
    try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {}
  }

  // Skip certain parents entirely (script/style/code/etc.)
  const SKIP_TAGS = new Set([
    'SCRIPT','STYLE','NOSCRIPT','CODE','PRE','TEXTAREA','SVG'
  ]);

  // Mark some nodes to NEVER translate (emails, URLs, pure-numeric countdown fields, etc.)
  function shouldSkipNode(node) {
    let p = node.parentElement;
    while (p) {
      if (SKIP_TAGS.has(p.tagName)) return true;
      if (p.hasAttribute && p.hasAttribute('data-i18n-skip')) return true;
      p = p.parentElement;
    }
    return false;
  }

  function translateText(original, lang) {
    if (lang === 'en') return original;
    const dict = DICT[lang];
    if (!dict) return original;
    const key = original.trim();
    if (!key) return original;

    if (key in dict) {
      const translated = dict[key];
      // Preserve leading/trailing whitespace of the original
      const lead = original.match(/^\s*/)[0];
      const trail = original.match(/\s*$/)[0];
      return lead + translated + trail;
    }
    return original;
  }

  function walkAndTranslate(root, lang) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (shouldSkipNode(n)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(node => {
      // First time we see this node, capture its EN original
      if (!ORIG.has(node)) ORIG.set(node, node.nodeValue);
      const original = ORIG.get(node);
      const translated = translateText(original, lang);
      if (node.nodeValue !== translated) node.nodeValue = translated;
    });
  }

  function translateAttributes(root, lang) {
    // Translate placeholder, title, aria-label, alt, content (for meta description)
    const attrs = ['placeholder', 'title', 'aria-label', 'alt'];
    root.querySelectorAll('*').forEach(el => {
      if (SKIP_TAGS.has(el.tagName)) return;
      attrs.forEach(a => {
        if (!el.hasAttribute(a)) return;
        const key = '__i18n_attr_' + a;
        if (el[key] === undefined) el[key] = el.getAttribute(a);
        const original = el[key];
        const translated = translateText(original, lang);
        if (el.getAttribute(a) !== translated) el.setAttribute(a, translated);
      });
    });

    // <title>
    if (document.title) {
      if (!document.__i18n_title) document.__i18n_title = document.title;
      const t = translateText(document.__i18n_title, lang);
      if (document.title !== t) document.title = t;
    }

    // <meta name="description">
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (!metaDesc.__i18n_content) metaDesc.__i18n_content = metaDesc.getAttribute('content') || '';
      const v = translateText(metaDesc.__i18n_content, lang);
      if (metaDesc.getAttribute('content') !== v) metaDesc.setAttribute('content', v);
    }
  }

  function updateLangSwitch(lang) {
    document.querySelectorAll('.lang-opt').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    walkAndTranslate(document.body, lang);
    translateAttributes(document.body, lang);
    updateLangSwitch(lang);
    saveLang(lang);
    window.dispatchEvent(new CustomEvent('jeaa:langchange', { detail: { lang } }));
  }

  // Re-run translation after dynamic DOM changes (countdown ticks are numbers,
  // but some components rebuild subtrees). Debounced.
  let pending = false;
  function scheduleRetranslate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      walkAndTranslate(document.body, currentLang);
    });
  }

  function wireLangSwitch() {
    document.querySelectorAll('.lang-opt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.dataset.lang;
        if (lang) setLang(lang);
      });
    });
  }

  function init() {
    const saved = getSavedLang();
    wireLangSwitch();
    // Always walk once (captures originals in WeakMap), then switch to saved lang
    walkAndTranslate(document.body, 'en'); // no-op translation, just snapshot originals
    if (saved !== 'en') setLang(saved);
    else { currentLang = 'en'; updateLangSwitch('en'); document.documentElement.setAttribute('lang','en'); }

    // Observe DOM changes (countdown fields, carousels, modal openings)
    const mo = new MutationObserver(muts => {
      let relevant = false;
      for (const m of muts) {
        if (m.type === 'childList' && m.addedNodes.length) { relevant = true; break; }
        if (m.type === 'characterData') { relevant = true; break; }
      }
      if (relevant) scheduleRetranslate();
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API
  window.JEAA_I18N = {
    setLang,
    getLang: () => currentLang,
    DICT
  };
})();
