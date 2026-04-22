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
      // ---- NAV / CHROME ----
      "Alto Adige · Südtirol": "Alto Adige · Südtirol",
      "Home": "Home",
      "What we offer": "Cosa offriamo",
      "Team": "Team",
      "Join JEAA": "Unisciti a JEAA",
      "Contact us": "Contattaci",

      // ---- HERO (Home) — motto intentionally untranslated (brand signature) ----
      "Your": "Your",
      "vision,": "vision,",
      "our": "our",
      "mission.": "mission.",
      "A consulting studio run by Unibz students — business, IT and design projects delivered for companies, startups and public institutions across South Tyrol.":
        "Uno studio di consulenza gestito da dagli studenti Unibz — progetti di business, IT e design realizzati per aziende, startup e istituzioni pubbliche in Alto Adige.",
      "Start a project": "Avvia un progetto",
      "Join the team": "Unisciti al team",
      "Scroll": "Scorri",

      // ---- WHAT'S JEAA? ----
      "What’s JEAA?": "What’s JEAA?",
      "What's JEAA?": "What's JEAA?",
      "What": "What",
      "Business IT Design Consulting Agency": "Agenzia di consulenza Business, IT e Design",
      "Who": "Who",
      "Run only by Unibz Students": "Gestita interamente da studenti Unibz",
      "Why": "Why",
      "To reduce the theory – practice gap": "Per colmare il divario tra teoria e pratica",
      "To reduce the theory - practice gap": "Per colmare il divario tra teoria e pratica",

      // ---- JE ALTO ADIGE block ----
      "Junior Enterprise": "Junior Enterprise",
      "Alto Adige": "Alto Adige",
      "JEAA is a non-profit student association based in Bolzano, officially registered as a junior enterprise within the European network. We work with companies, public institutions and startups in South Tyrol — offering consulting services that translate academic knowledge into practical value.":
        "JEAA è un'associazione studentesca no-profit con sede a Bolzano, ufficialmente registrata come junior enterprise nel network europeo. Lavoriamo con aziende, istituzioni pubbliche e startup dell'Alto Adige, offrendo consulenza che traduce il sapere accademico in valore concreto.",

      // ---- PARTNERS & PROJECTS ----
      "Partners & Projects": "Partner e Progetti",
      "Trusted by ambitious": "Trusted by ambitious",
      "teams across": "teams across",
      "Italy.": "Italy.",
      "Real projects, real partners — from leading South Tyrolean names to global firms, all delivered by Unibz students.":
        "Progetti veri, partner veri — dai nomi più importanti dell'Alto Adige a realtà globali, tutto realizzato dagli studenti Unibz.",
      "Projects delivered": "Progetti realizzati",
      "Different environments": "Ambienti diversi",
      "Languages worked in": "Lingue di lavoro",
      "Curious what we actually do?": "Curioso di sapere cosa facciamo davvero?",
      "Explore our services": "Esplora i nostri servizi",

      // ---- VISION / MISSION / VALUES ----
      "What drives us": "Cosa ci guida",
      "Vision, mission": "Vision, mission",
      "values.": "values.",
      "Vision & mission": "Visione e missione",
      "Vision &amp; mission": "Visione e missione",
      "A bridge between": "A bridge between",
      "university": "university",
      "and": "and",
      "territory.": "territory.",
      "Vision.": "Vision.",
      "Creating a bond between unibz students and local businesses to make a meaningful contribution to society.":
        "Creare un legame tra gli studenti unibz e le realtà del territorio per dare un contributo concreto alla società.",
      "Mission.": "Mission.",
      "To bridge academic learning and real business practice — students delivering consulting projects for the companies that shape our region, supervised by mentors who care.":
        "Collegare studio accademico e pratica professionale — studenti che realizzano progetti di consulenza per le aziende che fanno muovere il nostro territorio, seguiti da mentor presenti.",
      "Values": "Values",
      "Ambition": "Ambition",
      "We set the bar high — for ourselves, our clients, and the standard a student-run firm can hold. Comfortable is not interesting.":
        "Alziamo l'asticella — per noi, per i clienti e per lo standard che uno studio gestito da studenti può tenere. La comfort zone non è interessante.",
      "Innovative Mindset": "Innovative Mindset",
      "We question the obvious answer. New tools, new methods, new angles — whatever moves the project forward better than yesterday.":
        "Mettiamo in discussione la risposta ovvia. Strumenti nuovi, metodi nuovi, punti di vista nuovi — tutto ciò che fa progredire il lavoro meglio di ieri.",
      "Internationalism": "Internationalism",
      "Trilingual by default, European by network. Part of JE Italy and JE Europe — we think across borders because our region already does.":
        "Trilingui per natura, europei per rete. Parte di JE Italia e JE Europa — pensiamo oltre i confini perché la nostra regione lo fa già.",

      // ---- JE ITALY ----
      "JEAA is part of": "JEAA is part of",
      "JE Italy.": "JE Italy.",
      "Junior Enterprises Italy is the Italian association of Junior Enterprises. Founded in 1992, it connects 37 Italian universities and ensures the continuous growth of Italian Junior Entrepreneurs.":
        "Junior Enterprises Italy è l'associazione italiana delle Junior Enterprises. Fondata nel 1992, collega 37 università italiane e garantisce la crescita continua dei Junior Entrepreneurs italiani.",
      "Junior Enterprises": "Junior Enterprises",
      "Junior Entrepreneurs": "Junior Entrepreneurs",
      "Alumni": "Alumni",
      "yrs": "anni",
      "Of experience": "Di esperienza",
      "/yr": "/anno",
      "Projects delivered annually": "Progetti consegnati all'anno",

      // ---- TEAM ----
      "The team": "The team",
      "Meet our": "Meet our",
      "executives.": "executives.",
      "Eight leads steering a team of": "Otto responsabili alla guida di un team di",
      "42 students": "42 studenti",
      "across the Junior Enterprise.": "all'interno della Junior Enterprise.",
      // Role names intentionally untranslated per brand decision.

      // ---- CONTACT / CTA ----
      "Tell us about your": "Tell us about your",
      "project.": "project.",
      "STAY IN THE LOOP": "RESTA AGGIORNATO",
      "Follow": "Segui",
      "Project drops, recruitment windows, partner announcements & behind-the-scenes from Bolzano.":
        "Lanci di progetti, finestre di recruitment, annunci dei partner e dietro le quinte da Bolzano.",
      "Project drops, recruitment windows, partner announcements &amp; behind-the-scenes from Bolzano.":
        "Lanci di progetti, finestre di recruitment, annunci dei partner e dietro le quinte da Bolzano.",
      "Visit page": "Visita la pagina",

      // ---- FOOTER ----
      "Junior Enterprise Alto Adige / Südtirol. Non-profit student association — Free University of Bolzano.":
        "Junior Enterprise Alto Adige / Südtirol. Associazione studentesca no-profit — Libera Università di Bolzano.",
      "Studio": "Studio",
      "About": "Chi siamo",
      "Vision & Values": "Visione e valori",
      "Vision &amp; Values": "Visione e valori",
      "Work": "Lavoro",
      "Projects": "Progetti",
      "Apply": "Candidati",
      "Contact": "Contatti",
      "Legal": "Informazioni legali",
      "Legal address": "Sede legale",
      "Piazza Università 1": "Piazza Università 1",
      "39100 Bozen (BZ), Italy": "39100 Bolzano (BZ), Italia",
      "Tax Code & VAT": "C.F. e P.IVA",
      "Tax Code &amp; VAT": "C.F. e P.IVA",
      "Privacy Policy": "Privacy Policy",
      "Cookie Policy": "Cookie Policy",
      "Cookie settings": "Impostazioni cookie",
      "© 2026 JEAA · Alto Adige · Südtirol · VAT IT 03279910214":
        "© 2026 JEAA · Alto Adige · Südtirol · P.IVA IT 03279910214",
      "© 2026 JEAA · Alto Adige · Südtirol": "© 2026 JEAA · Alto Adige · Südtirol",
      "Bozen — 46.4983° N": "Bolzano — 46.4983° N",
      "Piazza Università 1": "Piazza Università 1",
      "39100 Bolzano · BZ": "39100 Bolzano · BZ",

      // ---- COOKIE BANNER ----
      "Cookies": "Cookie",
      "We use cookies to make JEAA": "Usiamo i cookie per rendere JEAA",
      "better": "migliore",
      "We use essential cookies to run this site and — with your consent — analytics and marketing cookies to understand how it's used and improve it. You can change your choice anytime.":
        "Usiamo cookie essenziali per far funzionare questo sito e — con il tuo consenso — cookie di analisi e marketing per capire come viene usato e migliorarlo. Puoi cambiare la tua scelta in qualsiasi momento.",
      "Accept all": "Accetta tutti",
      "Reject all": "Rifiuta tutti",
      "Customize": "Personalizza",
      "Strictly necessary": "Strettamente necessari",
      "Required for the site to function. Always active.":
        "Necessari al funzionamento del sito. Sempre attivi.",
      "Analytics": "Analisi",
      "Anonymous usage data to help us improve the site.":
        "Dati d'uso anonimi per aiutarci a migliorare il sito.",
      "Marketing": "Marketing",
      "Used to personalize content and measure campaigns.":
        "Usati per personalizzare i contenuti e misurare le campagne.",
      "Save choices": "Salva scelte",

      // ================= WHAT WE OFFER =================
      "Services that turn": "Services that turn",
      "academic rigor": "academic rigor",
      "into": "into",
      "business value.": "business value.",
      "Five practice areas — delivered by Unibz students, supervised by mentors, priced for ambitious teams.":
        "Cinque aree di pratica — realizzate da studenti Unibz, seguite da mentor, con prezzi pensati per team ambiziosi.",
      "Practice areas": "Aree di pratica",
      "24+": "24+",
      "Engagements": "Progetti",
      "Languages": "Lingue",
      "Intelligence": "Intelligence",
      "AI": "AI",
      "Agents.": "Agents.",
      "Custom autonomous agents that take repeatable work off your team — from lead qualification and inbox triage to document processing — wired into the tools you already use.":
        "Agenti autonomi su misura che tolgono il lavoro ripetitivo al tuo team — dalla qualificazione lead alla gestione dell'inbox all'analisi documenti — integrati con gli strumenti che già usi.",
      "Workflow mapping & agent design": "Mappatura dei workflow e design degli agent",
      "Workflow mapping &amp; agent design": "Mappatura dei workflow e design degli agent",
      "LLM orchestration (OpenAI, Anthropic, open-source)":
        "Orchestrazione LLM (OpenAI, Anthropic, open-source)",
      "Integrations: Slack, Notion, HubSpot, Zapier, custom APIs":
        "Integrazioni: Slack, Notion, HubSpot, Zapier, API personalizzate",
      "Deployment, monitoring & handoff docs": "Deploy, monitoraggio e documentazione di handoff",
      "Deployment, monitoring &amp; handoff docs": "Deploy, monitoraggio e documentazione di handoff",
      "Python · TypeScript": "Python · TypeScript",
      "2–8 wks": "2–8 sett.",

      "Product": "Product",
      "Website": "Website",
      "Builder.": "Builder.",
      "Fast, clean, on-brand websites — from landing pages and portfolios to full marketing sites. Designed by our studio students, shipped by our engineers.":
        "Siti veloci, puliti, coerenti con il brand — da landing page e portfolio a siti marketing completi. Disegnati dai nostri studenti di design, sviluppati dai nostri ingegneri.",
      "UX & content architecture": "UX e architettura dei contenuti",
      "UX &amp; content architecture": "UX e architettura dei contenuti",
      "Custom visual identity or applied brand": "Identità visiva custom o applicazione del brand",
      "Webflow, Framer, Next.js or custom stack": "Webflow, Framer, Next.js o stack custom",
      "SEO, analytics & CMS handover": "SEO, analytics e passaggio del CMS",
      "SEO, analytics &amp; CMS handover": "SEO, analytics e passaggio del CMS",
      "Design + Dev": "Design + Dev",
      "3–8 wks": "3–8 sett.",

      "Operations": "Operations",
      "Productivity": "Productivity",
      "Setup.": "Setup.",
      "The operating system your team has been missing — Notion workspaces, dashboards and internal tools that actually get used, because we design them with the people who'll use them.":
        "Il sistema operativo che mancava al tuo team — workspace Notion, dashboard e strumenti interni che vengono davvero usati, perché li progettiamo con chi li userà.",
      "Notion workspace architecture": "Architettura del workspace Notion",
      "CRM, OKRs & project tracking dashboards": "Dashboard CRM, OKR e project tracking",
      "CRM, OKRs &amp; project tracking dashboards": "Dashboard CRM, OKR e project tracking",
      "Automations (Make, Zapier, native APIs)": "Automazioni (Make, Zapier, API native)",
      "Team onboarding & written SOPs": "Onboarding del team e SOP scritte",
      "Team onboarding &amp; written SOPs": "Onboarding del team e SOP scritte",
      "Notion · Airtable · Linear": "Notion · Airtable · Linear",
      "2–6 wks": "2–6 sett.",

      "Insights": "Insights",
      "Market": "Market",
      "Research.": "Research.",
      "Defensible, field-grounded reads on your market — sizing, segments, competitors and customer truth, paired with qualitative insight from South Tyrol and beyond.":
        "Letture solide e verificate sul campo del tuo mercato — dimensionamento, segmenti, competitor e voce del cliente, unite a insight qualitativi dall'Alto Adige e oltre.",
      "TAM / SAM / SOM sizing": "Stima TAM / SAM / SOM",
      "Competitive & industry landscapes": "Analisi competitiva e di settore",
      "Competitive &amp; industry landscapes": "Analisi competitiva e di settore",
      "Segment & persona definition": "Definizione di segmenti e persona",
      "Segment &amp; persona definition": "Definizione di segmenti e persona",
      "Survey design & trilingual interviews": "Disegno di survey e interviste trilingue",
      "Survey design &amp; trilingual interviews": "Disegno di survey e interviste trilingue",
      "Quant + Qual": "Quant + Qual",
      "3–10 wks": "3–10 sett.",

      "Brand": "Brand",
      "Social Media": "Social Media",
      "Management.": "Management.",
      "Presence without the agency premium. Strategy, creative, production and community — run in-house by our design and communication students.":
        "Presenza online senza il premio delle agenzie. Strategia, creatività, produzione e community — gestite in-house dai nostri studenti di design e comunicazione.",
      "Content strategy & editorial calendars": "Strategia dei contenuti e piani editoriali",
      "Content strategy &amp; editorial calendars": "Strategia dei contenuti e piani editoriali",
      "Photo, video & motion production": "Produzione foto, video e motion",
      "Photo, video &amp; motion production": "Produzione foto, video e motion",
      "Community management (IT / DE / EN)": "Community management (IT / DE / EN)",
      "Monthly performance reporting": "Report mensili sulle performance",
      "Retainer or project": "Retainer o progetto",
      "Ongoing": "Continuativo",

      "Open brief": "Open brief",
      "Tell us your": "Tell us your",
      "idea.": "idea.",
      "Not every project fits a menu. If you have a brief, a hunch or a problem you can't quite name — bring it in. We'll sit with you, poke at it, and propose a team and a shape of work. If we're not the right fit, we'll say so.":
        "Non tutti i progetti stanno in un menù. Se hai un brief, un'intuizione o un problema che non riesci bene a definire — portacelo. Ci sediamo con te, lo analizziamo e proponiamo un team e una forma di lavoro. Se non siamo la scelta giusta, te lo diciamo.",
      "Scoping sessions with founders & teams": "Sessioni di scoping con founder e team",
      "Scoping sessions with founders &amp; teams": "Sessioni di scoping con founder e team",
      "Interdisciplinary squads across unibz": "Team interdisciplinari da tutto unibz",
      "Hybrid engagements mixing any of the above":
        "Progetti ibridi che mescolano gli ambiti qui sopra",
      "Fixed-fee or time & materials pricing": "Prezzo a forfait o time & materials",
      "Fixed-fee or time &amp; materials pricing": "Prezzo a forfait o time & materials",
      "No brief too weird": "Nessun brief troppo strano",
      "Start a conversation →": "Inizia una conversazione →",

      "How we work": "How we work",
      "Four steps.": "Four steps.",
      "No surprises.": "No surprises.",
      "Discovery": "Discovery",
      "Kickoff call, written brief, scoping document — signed within 5 days.":
        "Chiamata di kickoff, brief scritto, documento di scoping — firmati entro 5 giorni.",
      "Research": "Research",
      "Desk + field work. Weekly updates, lightweight, no bloated decks.":
        "Lavoro desk + campo. Aggiornamenti settimanali leggeri, niente deck gonfi.",
      "Deliver": "Deliver",
      "Final output — report, prototype, agent or campaign — with a live walkthrough.":
        "Output finale — report, prototipo, agent o campagna — con walkthrough dal vivo.",
      "Handoff": "Handoff",
      "Documentation, 30-day support window and a satisfaction guarantee.":
        "Documentazione, finestra di supporto di 30 giorni e garanzia di soddisfazione.",

      "Got a brief, a problem,": "Got a brief, a problem,",
      "or a wild": "or a wild",
      "Tell us in one paragraph. We reply in 48h with a first reaction and a call invite — no forms, no bots.":
        "Raccontacelo in un paragrafo. Rispondiamo in 48h con una prima reazione e un invito a una chiamata — niente form, niente bot.",
      "Apply now": "Candidati ora",
      "Let's build something": "Let's build something",
      "real.": "real.",
      "Tell us about your brief — a first scoping call is free.":
        "Raccontaci il tuo brief — una prima call di scoping è gratuita.",

      // ================= JOIN JEAA =================
      "Applications open": "Candidature aperte",
      "· deadline May 3, 23:59": "· scadenza 3 maggio, 23:59",
      "JOIN JEAA · RECRUITMENT 2026": "UNISCITI A JEAA · RECRUITMENT 2026",
      "Your first": "Your first",
      "team.": "team.",
      "JEAA isn't an internship, a club, or another line on a CV. It's thirty-two students from every faculty of unibz, building a consulting firm together — and building each other along the way.":
        "JEAA non è uno stage, un club, o un'altra riga sul CV. Sono trentadue studenti da ogni facoltà di unibz, che costruiscono insieme uno studio di consulenza — e che si costruiscono a vicenda lungo la strada.",
      "Why join": "Perché unirsi",
      "RECRUITMENT · 2026": "RECRUITMENT · 2026",
      "All faculties welcome": "Tutte le facoltà sono benvenute",
      "Applications close in": "Le candidature chiudono tra",
      "days": "giorni",
      "hours": "ore",
      "min": "min",
      "sec": "sec",
      "Deadline · May 3, 23:59": "Scadenza · 3 maggio, 23:59",
      "“I joined to build something. I stayed for the":
        "«Mi sono unito per costruire qualcosa. Sono rimasto per le",
      "people": "persone",
      "who built with me.”": "che hanno costruito con me.»",
      "— JEAA Member, III year": "— Membro JEAA, III anno",

      "WHY JOIN": "PERCHÉ UNIRSI",
      "More than a team.": "More than a team.",
      "A place you": "A place you",
      "belong.": "belong.",
      "We're students figuring it out together — late-night revisions in the university library, wins that feel shared, failures we learn from without blame. JEAA is the space where your work actually matters, and so do you.":
        "Siamo studenti che ci stanno arrivando insieme — revisioni a notte fonda nella biblioteca dell'università, vittorie che sembrano di tutti, fallimenti da cui si impara senza puntare il dito. JEAA è lo spazio dove il tuo lavoro conta davvero, e anche tu conti.",
      "01 · Community": "01 · Community",
      "A family across": "A family across",
      "every faculty.": "every faculty.",
      "Economics, Design, Engineering, Computer Science — thirty-two people who genuinely have your back. Weekend retreats, shared dinners, inside jokes that last years after graduation.":
        "Economia, Design, Ingegneria, Informatica — trentadue persone che ti guardano le spalle davvero. Ritiri nel weekend, cene condivise, battute interne che durano anni dopo la laurea.",
      "02 · Growth": "02 · Crescita",
      "Learn by": "Learn by",
      "doing the real thing.": "doing the real thing.",
      "Real clients, real deliverables, real stakes. You'll pitch to partners like EY and Loacker, lead projects, and walk out of JEAA with skills no lecture can teach you.":
        "Clienti veri, deliverable veri, posta in gioco vera. Farai pitch a partner come EY e Loacker, guiderai progetti, e uscirai da JEAA con competenze che nessuna lezione può insegnare.",
      "03 · Network": "03 · Network",
      "Doors open": "Doors open",
      "for years after.": "for years after.",
      "200+ alumni across Milan, London, Zurich, Berlin. Part of JE Italy (37 JEs, 1700+ students) and JE Europe. The people you meet in JEAA become your professional family.":
        "200+ alumni tra Milano, Londra, Zurigo, Berlino. Parte di JE Italia (37 JE, 1700+ studenti) e JE Europa. Le persone che incontri in JEAA diventano la tua famiglia professionale.",

      "WHO WE'RE LOOKING FOR": "CHI STIAMO CERCANDO",
      "Every faculty.": "Every faculty.",
      "One": "One",
      "attitude.": "attitude.",
      "We're looking for": "Cerchiamo",
      "students from every faculty of unibz":
        "studenti da ogni facoltà di unibz",
      "— first years, final years, master's, whatever your background. What we care about isn't your CV. It's the way you show up.":
        "— primi anni, ultimi anni, magistrali, qualunque sia il tuo percorso. Non ci interessa il CV. Ci interessa come ti presenti.",
      "Active unibz student, any degree programme, any year":
        "Studente unibz attivo, qualunque corso di laurea, qualunque anno",
      "You want to learn by building things that actually ship":
        "Vuoi imparare costruendo cose che vengono davvero consegnate",
      "You’re kind, reliable, and curious about people who aren’t like you":
        "Sei gentile, affidabile e curioso verso persone diverse da te",
      "You can commit ~8 hours/week — we’ll protect your exam sessions":
        "Puoi dedicarci ~8 ore/settimana — proteggeremo le tue sessioni d'esame",
      "You’re comfortable in English (our working language)":
        "Te la cavi in inglese (la nostra lingua di lavoro)",

      "Economics &": "Economia e",
      "Economics &amp;": "Economia e",
      "Management": "Management",
      "Business strategy, finance, marketing, operations — lead client engagements from scoping to delivery.":
        "Strategia, finanza, marketing, operations — guida progetti cliente dallo scoping al delivery.",
      "Design &": "Design e",
      "Design &amp;": "Design e",
      "Art": "Arte",
      "Identity, product, editorial, communication. You'll shape how JEAA and its partners show up in the world.":
        "Identità, prodotto, editoriale, comunicazione. Darai forma al modo in cui JEAA e i suoi partner si presentano al mondo.",
      "Computer": "Informatica",
      "Science": "",
      "Web, data, product engineering. Build real tools for real clients — from prototypes to production systems.":
        "Web, dati, product engineering. Costruisci strumenti veri per clienti veri — dai prototipi ai sistemi in produzione.",
      "Engineering &": "Ingegneria e",
      "Engineering &amp;": "Ingegneria e",
      "Sciences": "Scienze",
      "Industrial, food, energy, logistics — bring technical rigor to strategy work that needs it.":
        "Industriale, food, energia, logistica — porta rigore tecnico dove la strategia lo richiede.",

      "READY?": "PRONTO?",
      "Five minutes.": "Five minutes.",
      "form.": "form.",
      "The application is a short form — a bit about you, why you want to join, and what you'd bring to the table. No cover letter, no GPA. Just you, in your own words.":
        "La candidatura è un form breve — qualcosa su di te, perché vuoi unirti, cosa porteresti. Niente lettera di presentazione, niente media voti. Solo tu, con parole tue.",
      "Open application form": "Apri il form di candidatura",
      "Ask a question": "Fai una domanda",
      "Applications close": "Le candidature chiudono",
      "rd": "",
      "May · 2026": "maggio · 2026",
      "Friday, 23:59 CET": "Venerdì, 23:59 CET",
      "Days": "Giorni",
      "Hours": "Ore",
      "Minutes": "Minuti"
    },

    de: {
      // ---- NAV / CHROME ----
      "Alto Adige · Südtirol": "Alto Adige · Südtirol",
      "Home": "Home",
      "What we offer": "Leistungen",
      "Team": "Team",
      "Join JEAA": "JEAA beitreten",
      "Contact us": "Kontakt",

      // ---- HERO — motto intentionally untranslated (brand signature) ----
      "Your": "Your",
      "vision,": "vision,",
      "our": "our",
      "mission.": "mission.",
      "A consulting studio run by Unibz students — business, IT and design projects delivered for companies, startups and public institutions across South Tyrol.":
        "Ein Beratungsstudio, geführt von Unibz-Studierenden — Business-, IT- und Design-Projekte für Unternehmen, Startups und öffentliche Institutionen in Südtirol.",
      "Start a project": "Projekt starten",
      "Join the team": "Ins Team kommen",
      "Scroll": "Scrollen",

      // ---- WHAT'S JEAA ----
      "What’s JEAA?": "What’s JEAA?",
      "What's JEAA?": "What's JEAA?",
      "What": "What",
      "Business IT Design Consulting Agency": "Business-, IT- und Design-Beratungsagentur",
      "Who": "Who",
      "Run only by Unibz Students": "Ausschließlich geführt von Unibz-Studierenden",
      "Why": "Why",
      "To reduce the theory – practice gap": "Um die Lücke zwischen Theorie und Praxis zu schließen",
      "To reduce the theory - practice gap": "Um die Lücke zwischen Theorie und Praxis zu schließen",

      // ---- JE ALTO ADIGE block ----
      "Junior Enterprise": "Junior Enterprise",
      "Alto Adige": "Alto Adige",
      "JEAA is a non-profit student association based in Bolzano, officially registered as a junior enterprise within the European network. We work with companies, public institutions and startups in South Tyrol — offering consulting services that translate academic knowledge into practical value.":
        "JEAA ist ein gemeinnütziger Studierendenverein mit Sitz in Bozen, offiziell eingetragen als Junior Enterprise im europäischen Netzwerk. Wir arbeiten mit Unternehmen, öffentlichen Einrichtungen und Startups in Südtirol — und bieten Beratungsleistungen, die akademisches Wissen in konkreten Mehrwert übersetzen.",

      // ---- PARTNERS & PROJECTS ----
      "Partners & Projects": "Partner und Projekte",
      "Trusted by ambitious": "Trusted by ambitious",
      "teams across": "teams across",
      "Italy.": "Italy.",
      "Real projects, real partners — from leading South Tyrolean names to global firms, all delivered by Unibz students.":
        "Echte Projekte, echte Partner — von führenden Südtiroler Namen bis zu globalen Unternehmen, alles umgesetzt von Unibz-Studierenden.",
      "Projects delivered": "Abgeschlossene Projekte",
      "Different environments": "Verschiedene Branchen",
      "Languages worked in": "Arbeitssprachen",
      "Curious what we actually do?": "Neugierig, was wir genau machen?",
      "Explore our services": "Unsere Leistungen entdecken",

      // ---- VISION / MISSION / VALUES ----
      "What drives us": "Was uns antreibt",
      "Vision, mission": "Vision, mission",
      "values.": "values.",
      "Vision & mission": "Vision und Mission",
      "Vision &amp; mission": "Vision und Mission",
      "A bridge between": "A bridge between",
      "university": "university",
      "and": "and",
      "territory.": "territory.",
      "Vision.": "Vision.",
      "Creating a bond between unibz students and local businesses to make a meaningful contribution to society.":
        "Eine Verbindung zwischen Unibz-Studierenden und lokalen Unternehmen schaffen, um einen spürbaren Beitrag zur Gesellschaft zu leisten.",
      "Mission.": "Mission.",
      "To bridge academic learning and real business practice — students delivering consulting projects for the companies that shape our region, supervised by mentors who care.":
        "Akademisches Lernen und reale Unternehmenspraxis verbinden — Studierende liefern Beratungsprojekte für die Unternehmen, die unsere Region prägen, begleitet von engagierten Mentor:innen.",
      "Values": "Values",
      "Ambition": "Ambition",
      "We set the bar high — for ourselves, our clients, and the standard a student-run firm can hold. Comfortable is not interesting.":
        "Wir legen die Latte hoch — für uns, für unsere Kunden und für den Standard, den eine studentisch geführte Agentur halten kann. Bequem ist uninteressant.",
      "Innovative Mindset": "Innovative Mindset",
      "We question the obvious answer. New tools, new methods, new angles — whatever moves the project forward better than yesterday.":
        "Wir hinterfragen die offensichtliche Antwort. Neue Tools, neue Methoden, neue Perspektiven — was immer das Projekt besser voranbringt als gestern.",
      "Internationalism": "Internationalism",
      "Trilingual by default, European by network. Part of JE Italy and JE Europe — we think across borders because our region already does.":
        "Dreisprachig von Haus aus, europäisch im Netzwerk. Teil von JE Italia und JE Europa — wir denken über Grenzen hinweg, weil unsere Region es bereits tut.",

      // ---- JE ITALY ----
      "JEAA is part of": "JEAA is part of",
      "JE Italy.": "JE Italy.",
      "Junior Enterprises Italy is the Italian association of Junior Enterprises. Founded in 1992, it connects 37 Italian universities and ensures the continuous growth of Italian Junior Entrepreneurs.":
        "Junior Enterprises Italia ist der italienische Dachverband der Junior Enterprises. 1992 gegründet, verbindet er 37 italienische Universitäten und sichert das kontinuierliche Wachstum der italienischen Junior Entrepreneurs.",
      "Junior Enterprises": "Junior Enterprises",
      "Junior Entrepreneurs": "Junior Entrepreneurs",
      "Alumni": "Alumni",
      "yrs": "J.",
      "Of experience": "Erfahrung",
      "/yr": "/J.",
      "Projects delivered annually": "Projekte pro Jahr",

      // ---- TEAM ----
      "The team": "The team",
      "Meet our": "Meet our",
      "executives.": "executives.",
      "Eight leads steering a team of": "Acht Leads steuern ein Team aus",
      "42 students": "42 Studierenden",
      "across the Junior Enterprise.": "innerhalb der Junior Enterprise.",

      // ---- CONTACT / CTA ----
      "Tell us about your": "Tell us about your",
      "project.": "project.",
      "STAY IN THE LOOP": "AUF DEM LAUFENDEN BLEIBEN",
      "Follow": "Folge",
      "Project drops, recruitment windows, partner announcements & behind-the-scenes from Bolzano.":
        "Projekt-Launches, Recruiting-Phasen, Partner-News und Einblicke aus Bozen.",
      "Project drops, recruitment windows, partner announcements &amp; behind-the-scenes from Bolzano.":
        "Projekt-Launches, Recruiting-Phasen, Partner-News und Einblicke aus Bozen.",
      "Visit page": "Seite besuchen",

      // ---- FOOTER ----
      "Junior Enterprise Alto Adige / Südtirol. Non-profit student association — Free University of Bolzano.":
        "Junior Enterprise Alto Adige / Südtirol. Gemeinnütziger Studierendenverein — Freie Universität Bozen.",
      "Studio": "Studio",
      "About": "Über uns",
      "Vision & Values": "Vision und Werte",
      "Vision &amp; Values": "Vision und Werte",
      "Work": "Arbeit",
      "Projects": "Projekte",
      "Apply": "Bewerben",
      "Contact": "Kontakt",
      "Legal": "Impressum",
      "Legal address": "Rechtlicher Sitz",
      "Piazza Università 1": "Universitätsplatz 1",
      "39100 Bozen (BZ), Italy": "39100 Bozen (BZ), Italien",
      "Tax Code & VAT": "Steuernr. und USt-IdNr.",
      "Tax Code &amp; VAT": "Steuernr. und USt-IdNr.",
      "Privacy Policy": "Datenschutz",
      "Cookie Policy": "Cookie-Richtlinie",
      "Cookie settings": "Cookie-Einstellungen",
      "© 2026 JEAA · Alto Adige · Südtirol · VAT IT 03279910214":
        "© 2026 JEAA · Alto Adige · Südtirol · USt-IdNr. IT 03279910214",
      "© 2026 JEAA · Alto Adige · Südtirol": "© 2026 JEAA · Alto Adige · Südtirol",
      "Bozen — 46.4983° N": "Bozen — 46.4983° N",
      "39100 Bolzano · BZ": "39100 Bozen · BZ",

      // ---- COOKIE BANNER ----
      "Cookies": "Cookies",
      "We use cookies to make JEAA": "Wir verwenden Cookies, um JEAA",
      "better": "besser zu machen",
      "We use essential cookies to run this site and — with your consent — analytics and marketing cookies to understand how it's used and improve it. You can change your choice anytime.":
        "Wir verwenden essentielle Cookies, um diese Seite zu betreiben, und — mit Ihrer Zustimmung — Analyse- und Marketing-Cookies, um ihre Nutzung zu verstehen und sie zu verbessern. Sie können Ihre Auswahl jederzeit ändern.",
      "Accept all": "Alle akzeptieren",
      "Reject all": "Alle ablehnen",
      "Customize": "Anpassen",
      "Strictly necessary": "Technisch notwendig",
      "Required for the site to function. Always active.":
        "Erforderlich für den Betrieb der Seite. Immer aktiv.",
      "Analytics": "Analyse",
      "Anonymous usage data to help us improve the site.":
        "Anonyme Nutzungsdaten, um die Seite zu verbessern.",
      "Marketing": "Marketing",
      "Used to personalize content and measure campaigns.":
        "Für personalisierte Inhalte und Kampagnen-Messung.",
      "Save choices": "Auswahl speichern",

      // ================= WHAT WE OFFER =================
      "Services that turn": "Services that turn",
      "academic rigor": "academic rigor",
      "into": "into",
      "business value.": "business value.",
      "Five practice areas — delivered by Unibz students, supervised by mentors, priced for ambitious teams.":
        "Fünf Praxisfelder — umgesetzt von Unibz-Studierenden, begleitet von Mentor:innen, bepreist für ambitionierte Teams.",
      "Practice areas": "Praxisfelder",
      "24+": "24+",
      "Engagements": "Projekte",
      "Languages": "Sprachen",
      "Intelligence": "Intelligence",
      "AI": "AI",
      "Agents.": "Agents.",
      "Custom autonomous agents that take repeatable work off your team — from lead qualification and inbox triage to document processing — wired into the tools you already use.":
        "Maßgeschneiderte autonome Agents, die Ihrem Team wiederkehrende Aufgaben abnehmen — von Lead-Qualifizierung über Inbox-Triage bis zur Dokumentenverarbeitung — integriert in die Tools, die Sie bereits nutzen.",
      "Workflow mapping & agent design": "Workflow-Mapping und Agent-Design",
      "Workflow mapping &amp; agent design": "Workflow-Mapping und Agent-Design",
      "LLM orchestration (OpenAI, Anthropic, open-source)":
        "LLM-Orchestrierung (OpenAI, Anthropic, Open-Source)",
      "Integrations: Slack, Notion, HubSpot, Zapier, custom APIs":
        "Integrationen: Slack, Notion, HubSpot, Zapier, individuelle APIs",
      "Deployment, monitoring & handoff docs":
        "Deployment, Monitoring und Übergabedokumentation",
      "Deployment, monitoring &amp; handoff docs":
        "Deployment, Monitoring und Übergabedokumentation",
      "Python · TypeScript": "Python · TypeScript",
      "2–8 wks": "2–8 Wo.",

      "Product": "Product",
      "Website": "Website",
      "Builder.": "Builder.",
      "Fast, clean, on-brand websites — from landing pages and portfolios to full marketing sites. Designed by our studio students, shipped by our engineers.":
        "Schnelle, klare, markenkonforme Websites — von Landing Pages und Portfolios bis zu vollständigen Marketing-Sites. Gestaltet von unseren Design-Studierenden, umgesetzt von unseren Entwickler:innen.",
      "UX & content architecture": "UX und Content-Architektur",
      "UX &amp; content architecture": "UX und Content-Architektur",
      "Custom visual identity or applied brand":
        "Individuelle Visual Identity oder Anwendung des Brands",
      "Webflow, Framer, Next.js or custom stack":
        "Webflow, Framer, Next.js oder individueller Stack",
      "SEO, analytics & CMS handover": "SEO, Analytics und CMS-Übergabe",
      "SEO, analytics &amp; CMS handover": "SEO, Analytics und CMS-Übergabe",
      "Design + Dev": "Design + Dev",
      "3–8 wks": "3–8 Wo.",

      "Operations": "Operations",
      "Productivity": "Productivity",
      "Setup.": "Setup.",
      "The operating system your team has been missing — Notion workspaces, dashboards and internal tools that actually get used, because we design them with the people who'll use them.":
        "Das Betriebssystem, das Ihrem Team gefehlt hat — Notion-Workspaces, Dashboards und interne Tools, die tatsächlich genutzt werden, weil wir sie mit den Menschen gestalten, die sie einsetzen.",
      "Notion workspace architecture": "Architektur des Notion-Workspaces",
      "CRM, OKRs & project tracking dashboards":
        "CRM-, OKR- und Projekt-Tracking-Dashboards",
      "CRM, OKRs &amp; project tracking dashboards":
        "CRM-, OKR- und Projekt-Tracking-Dashboards",
      "Automations (Make, Zapier, native APIs)":
        "Automationen (Make, Zapier, native APIs)",
      "Team onboarding & written SOPs": "Team-Onboarding und schriftliche SOPs",
      "Team onboarding &amp; written SOPs": "Team-Onboarding und schriftliche SOPs",
      "Notion · Airtable · Linear": "Notion · Airtable · Linear",
      "2–6 wks": "2–6 Wo.",

      "Insights": "Insights",
      "Market": "Market",
      "Research.": "Research.",
      "Defensible, field-grounded reads on your market — sizing, segments, competitors and customer truth, paired with qualitative insight from South Tyrol and beyond.":
        "Belastbare, feldgeprüfte Einsichten zu Ihrem Markt — Sizing, Segmente, Wettbewerber und Kundenwahrheit, ergänzt durch qualitative Insights aus Südtirol und darüber hinaus.",
      "TAM / SAM / SOM sizing": "TAM-/SAM-/SOM-Sizing",
      "Competitive & industry landscapes": "Wettbewerbs- und Branchenanalysen",
      "Competitive &amp; industry landscapes": "Wettbewerbs- und Branchenanalysen",
      "Segment & persona definition": "Segment- und Persona-Definition",
      "Segment &amp; persona definition": "Segment- und Persona-Definition",
      "Survey design & trilingual interviews": "Survey-Design und dreisprachige Interviews",
      "Survey design &amp; trilingual interviews": "Survey-Design und dreisprachige Interviews",
      "Quant + Qual": "Quant + Qual",
      "3–10 wks": "3–10 Wo.",

      "Brand": "Brand",
      "Social Media": "Social Media",
      "Management.": "Management.",
      "Presence without the agency premium. Strategy, creative, production and community — run in-house by our design and communication students.":
        "Präsenz ohne Agenturaufschlag. Strategie, Kreation, Produktion und Community — in-house von unseren Design- und Kommunikations-Studierenden.",
      "Content strategy & editorial calendars": "Content-Strategie und Redaktionsplan",
      "Content strategy &amp; editorial calendars": "Content-Strategie und Redaktionsplan",
      "Photo, video & motion production": "Foto-, Video- und Motion-Produktion",
      "Photo, video &amp; motion production": "Foto-, Video- und Motion-Produktion",
      "Community management (IT / DE / EN)": "Community-Management (IT / DE / EN)",
      "Monthly performance reporting": "Monatliche Performance-Reports",
      "Retainer or project": "Retainer oder Projekt",
      "Ongoing": "Laufend",

      "Open brief": "Open brief",
      "Tell us your": "Tell us your",
      "idea.": "idea.",
      "Not every project fits a menu. If you have a brief, a hunch or a problem you can't quite name — bring it in. We'll sit with you, poke at it, and propose a team and a shape of work. If we're not the right fit, we'll say so.":
        "Nicht jedes Projekt passt in ein Menü. Wenn Sie ein Briefing, eine Ahnung oder ein Problem haben, das Sie nicht ganz benennen können — bringen Sie es zu uns. Wir setzen uns mit Ihnen zusammen, schauen es uns an und schlagen ein Team und einen Projektzuschnitt vor. Wenn wir nicht die Richtigen sind, sagen wir es offen.",
      "Scoping sessions with founders & teams": "Scoping-Sessions mit Gründer:innen und Teams",
      "Scoping sessions with founders &amp; teams": "Scoping-Sessions mit Gründer:innen und Teams",
      "Interdisciplinary squads across unibz": "Interdisziplinäre Squads aus ganz Unibz",
      "Hybrid engagements mixing any of the above":
        "Hybride Projekte, die die obigen Felder kombinieren",
      "Fixed-fee or time & materials pricing": "Festpreis oder Time & Materials",
      "Fixed-fee or time &amp; materials pricing": "Festpreis oder Time & Materials",
      "No brief too weird": "Kein Briefing zu ungewöhnlich",
      "Start a conversation →": "Ein Gespräch beginnen →",

      "How we work": "How we work",
      "Four steps.": "Four steps.",
      "No surprises.": "No surprises.",
      "Discovery": "Discovery",
      "Kickoff call, written brief, scoping document — signed within 5 days.":
        "Kickoff-Call, schriftliches Briefing, Scoping-Dokument — innerhalb von 5 Tagen unterzeichnet.",
      "Research": "Research",
      "Desk + field work. Weekly updates, lightweight, no bloated decks.":
        "Desk- und Feldarbeit. Wöchentliche, knappe Updates — keine aufgeblähten Decks.",
      "Deliver": "Deliver",
      "Final output — report, prototype, agent or campaign — with a live walkthrough.":
        "Finales Ergebnis — Report, Prototyp, Agent oder Kampagne — mit Live-Walkthrough.",
      "Handoff": "Handoff",
      "Documentation, 30-day support window and a satisfaction guarantee.":
        "Dokumentation, 30 Tage Support-Fenster und Zufriedenheitsgarantie.",

      "Got a brief, a problem,": "Got a brief, a problem,",
      "or a wild": "or a wild",
      "Tell us in one paragraph. We reply in 48h with a first reaction and a call invite — no forms, no bots.":
        "Erzählen Sie es uns in einem Absatz. Wir antworten innerhalb von 48 Stunden mit einer ersten Reaktion und einer Einladung zum Call — keine Formulare, keine Bots.",
      "Apply now": "Jetzt bewerben",
      "Let's build something": "Let's build something",
      "real.": "real.",
      "Tell us about your brief — a first scoping call is free.":
        "Erzählen Sie uns von Ihrem Briefing — ein erstes Scoping-Gespräch ist kostenfrei.",

      // ================= JOIN JEAA =================
      "Applications open": "Bewerbungen offen",
      "· deadline May 3, 23:59": "· Einsendeschluss 3. Mai, 23:59",
      "JOIN JEAA · RECRUITMENT 2026": "JEAA BEITRETEN · RECRUITMENT 2026",
      "Your first": "Your first",
      "real": "real",
      "team.": "team.",
      "JEAA isn't an internship, a club, or another line on a CV. It's thirty-two students from every faculty of unibz, building a consulting firm together — and building each other along the way.":
        "JEAA ist kein Praktikum, kein Club und keine weitere Zeile im Lebenslauf. Es sind zweiunddreißig Studierende aus allen Fakultäten der Unibz, die gemeinsam eine Beratungsagentur aufbauen — und dabei einander.",
      "Why join": "Warum mitmachen",
      "RECRUITMENT · 2026": "RECRUITMENT · 2026",
      "All faculties welcome": "Alle Fakultäten willkommen",
      "Applications close in": "Bewerbungsschluss in",
      "days": "Tagen",
      "hours": "Std.",
      "min": "Min.",
      "sec": "Sek.",
      "Deadline · May 3, 23:59": "Einsendeschluss · 3. Mai, 23:59",
      "“I joined to build something. I stayed for the":
        "„Ich kam, um etwas zu bauen. Ich blieb wegen der",
      "people": "Menschen",
      "who built with me.”": "die es mit mir aufgebaut haben.“",
      "— JEAA Member, III year": "— JEAA-Mitglied, 3. Studienjahr",

      "WHY JOIN": "WARUM MITMACHEN",
      "More than a team.": "More than a team.",
      "A place you": "A place you",
      "belong.": "belong.",
      "We're students figuring it out together — late-night revisions in the university library, wins that feel shared, failures we learn from without blame. JEAA is the space where your work actually matters, and so do you.":
        "Wir sind Studierende, die es gemeinsam herausfinden — späte Abende in der Universitätsbibliothek, Erfolge, die sich geteilt anfühlen, Misserfolge, aus denen wir ohne Schuldzuweisungen lernen. JEAA ist der Raum, in dem deine Arbeit wirklich zählt — und du auch.",
      "01 · Community": "01 · Community",
      "A family across": "A family across",
      "every faculty.": "every faculty.",
      "Economics, Design, Engineering, Computer Science — thirty-two people who genuinely have your back. Weekend retreats, shared dinners, inside jokes that last years after graduation.":
        "Wirtschaft, Design, Ingenieurwesen, Informatik — zweiunddreißig Menschen, die dir wirklich den Rücken stärken. Wochenend-Retreats, gemeinsame Abendessen, Insider-Witze, die Jahre nach dem Abschluss halten.",
      "02 · Growth": "02 · Wachstum",
      "Learn by": "Learn by",
      "doing the real thing.": "doing the real thing.",
      "Real clients, real deliverables, real stakes. You'll pitch to partners like EY and Loacker, lead projects, and walk out of JEAA with skills no lecture can teach you.":
        "Echte Kunden, echte Deliverables, echter Einsatz. Du pitcht bei Partnern wie EY und Loacker, leitest Projekte und verlässt JEAA mit Fähigkeiten, die keine Vorlesung vermitteln kann.",
      "03 · Network": "03 · Netzwerk",
      "Doors open": "Doors open",
      "for years after.": "for years after.",
      "200+ alumni across Milan, London, Zurich, Berlin. Part of JE Italy (37 JEs, 1700+ students) and JE Europe. The people you meet in JEAA become your professional family.":
        "200+ Alumni in Mailand, London, Zürich, Berlin. Teil von JE Italia (37 JEs, 1700+ Studierende) und JE Europa. Die Menschen, die du in JEAA triffst, werden deine berufliche Familie.",

      "WHO WE'RE LOOKING FOR": "WEN WIR SUCHEN",
      "Every faculty.": "Every faculty.",
      "One": "One",
      "attitude.": "attitude.",
      "We're looking for": "Wir suchen",
      "students from every faculty of unibz": "Studierende aus allen Fakultäten der Unibz",
      "— first years, final years, master's, whatever your background. What we care about isn't your CV. It's the way you show up.":
        "— Erstsemester, Abschlussjahre, Master, egal welcher Hintergrund. Was uns wichtig ist, ist nicht dein Lebenslauf, sondern wie du auftrittst.",
      "Active unibz student, any degree programme, any year":
        "Aktive:r Unibz-Studierende:r, beliebiger Studiengang, beliebiges Jahr",
      "You want to learn by building things that actually ship":
        "Du willst lernen, indem du Dinge baust, die wirklich live gehen",
      "You’re kind, reliable, and curious about people who aren’t like you":
        "Du bist freundlich, verlässlich und neugierig auf Menschen, die anders sind als du",
      "You can commit ~8 hours/week — we’ll protect your exam sessions":
        "Du kannst ~8 Stunden/Woche einbringen — wir schützen deine Prüfungsphasen",
      "You’re comfortable in English (our working language)":
        "Du kommst gut mit Englisch zurecht (unsere Arbeitssprache)",

      "Economics &": "Wirtschaft und",
      "Economics &amp;": "Wirtschaft und",
      "Management": "Management",
      "Business strategy, finance, marketing, operations — lead client engagements from scoping to delivery.":
        "Business-Strategie, Finanzen, Marketing, Operations — leite Kundenprojekte vom Scoping bis zur Übergabe.",
      "Design &": "Design und",
      "Design &amp;": "Design und",
      "Art": "Kunst",
      "Identity, product, editorial, communication. You'll shape how JEAA and its partners show up in the world.":
        "Identität, Produkt, Redaktion, Kommunikation. Du prägst, wie JEAA und seine Partner in der Welt auftreten.",
      "Computer": "Informatik",
      "Science": "",
      "Web, data, product engineering. Build real tools for real clients — from prototypes to production systems.":
        "Web, Daten, Product Engineering. Baue echte Tools für echte Kunden — vom Prototyp zum Produktivsystem.",
      "Engineering &": "Ingenieurwesen und",
      "Engineering &amp;": "Ingenieurwesen und",
      "Sciences": "Naturwissenschaften",
      "Industrial, food, energy, logistics — bring technical rigor to strategy work that needs it.":
        "Industrie, Food, Energie, Logistik — bring technische Strenge in Strategiearbeit, die das braucht.",

      "READY?": "BEREIT?",
      "Five minutes.": "Five minutes.",
      "form.": "form.",
      "The application is a short form — a bit about you, why you want to join, and what you'd bring to the table. No cover letter, no GPA. Just you, in your own words.":
        "Die Bewerbung ist ein kurzes Formular — ein bisschen über dich, warum du mitmachen willst und was du einbringen würdest. Kein Anschreiben, keine Durchschnittsnoten. Nur du, mit deinen eigenen Worten.",
      "Open application form": "Bewerbungsformular öffnen",
      "Ask a question": "Eine Frage stellen",
      "Applications close": "Bewerbungsschluss",
      "rd": "",
      "May · 2026": "Mai · 2026",
      "Friday, 23:59 CET": "Freitag, 23:59 MEZ",
      "Days": "Tage",
      "Hours": "Stunden",
      "Minutes": "Minuten"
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
