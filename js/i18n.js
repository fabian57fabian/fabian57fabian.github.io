/* ==========================================================================
   i18n: EN / IT
   - data-i18n="key"            -> textContent
   - data-i18n-html="key"       -> innerHTML (trusted, static strings only)
   - data-i18n-attr="attr:key"  -> attribute(s), comma-separated
   ========================================================================== */
(function () {
  "use strict";

  var DICT = {
    en: {
      "meta.title": "Fabian Greavu · Senior AI Engineer",
      "meta.description": "Fabian Greavu: Senior AI Engineer at Made To Sell, working on Machine Learning, GenAI and Computer Vision in Florence, Italy. GDG Firenze organizer.",

      "skip": "Skip to content",
      "lang.label": "Language",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.services": "What I do",
      "nav.projects": "Projects",
      "nav.talks": "Community",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "nav.menu": "Open menu",

      "hero.hello": "Hi, I'm",
      "hero.roles": [
        "Senior AI Engineer @ Made To Sell",
        "ML / Deep Learning Engineer",
        "GenAI & Computer Vision Developer",
        "GDG Firenze Organizer",
        "Arduino & Raspberry Pi tinkerer"
      ],
      "hero.lead": "I build intelligent systems that see, read and reason, from computer vision pipelines to production-grade GenAI applications.",
      "hero.location": "Florence, Italy",
      "hero.status": "Open to ML / AI collaborations",
      "hero.cta1": "Let's talk",
      "hero.alt": "Portrait of Fabian Greavu",
      "hero.scroll": "Scroll to About",

      "about.title": "Turning data into things that work",
      "about.p1": "I'm a <strong>Senior AI Engineer</strong> at <strong>Made To Sell</strong>, a consulting company that helps retail brands strengthen their sales networks and grow sell-out performance. I'm based in <strong>Florence</strong>, where I graduated in Computer Science. Alongside that, I still take on selected freelance projects with my own firm, <strong>Gear 57</strong>, in collaboration with <strong>Graftholders</strong>.",
      "about.p2": "My focus moves between <strong>GenAI applications</strong> (RAG, agents, LLM evaluation), <strong>computer vision</strong>, <strong>anomaly detection</strong> and <strong>NLP</strong>. Lately I've been going deep on cloud-native AI on <strong>AWS</strong> and <strong>GCP</strong>.",
      "about.p3": "Outside work I'm an <strong>organizer of GDG Firenze</strong>, the Google Developer Group in Florence, where I give talks and help run meetups. When I'm away from the keyboard, I'm probably soldering something with an <strong>Arduino</strong> or a <strong>Raspberry Pi</strong>.",
      "about.facts": "Quick facts",
      "about.t.role": "\"Senior AI Engineer\"",
      "about.t.side": "\"Gear 57 (freelance)\"",
      "about.t.based": "\"Florence, IT\"",
      "about.s1": "open-source repos",
      "about.s2": "talks & competitions",
      "about.s3": "GDG Firenze members",

      "xp.title": "Experience",
      "xp.now": "Current",
      "xp.j1.date": "Dec 2026 – present",
      "xp.j1.text": "A consulting company focused on retail: strategy for top management, sales-network training and digital solutions that lift sell-out performance. Here I bring AI and GenAI into the company's products and processes.",
      "xp.j2.date": "Ongoing",
      "xp.j2.role": "Freelance ML / GenAI Engineer",
      "xp.j2.org": "Gear 57 · with Graftholders",
      "xp.j2.text": "My own firm, through which I take on selected machine learning, computer vision and GenAI projects, working with Graftholders on GenAI consulting.",
      "xp.edu.date": "Education",
      "xp.edu.role": "Degree in Computer Science",
      "xp.edu.org": "University of Florence",
      "xp.edu.text": "Where my passion for machine learning took shape: projects on reinforcement learning, parallel algorithms such as mean shift, perceptrons and optimisation methods.",

      "services.title": "What I do",
      "services.intro": "From the first prototype to a monitored service in production, I cover the full lifecycle of an AI product.",
      "services.c1.title": "GenAI & LLM apps",
      "services.c1.text": "RAG pipelines, AI agents and assistants built with LangChain and Agno, with evaluation and tracing through DeepEval and Arize Phoenix so quality is measured, not guessed.",
      "services.c2.title": "Computer Vision",
      "services.c2.text": "Detection, pose estimation and image understanding, from denoising CNNs to using body movement to drive robots with OpenPose.",
      "services.c3.title": "ML & Deep Learning",
      "services.c3.text": "Few-shot and meta-learning, reinforcement learning, anomaly detection and NLP, picking the model that fits the data rather than the hype.",
      "services.c4.title": "MLOps & Cloud",
      "services.c4.text": "FastAPI services, Docker, CI/CD on GitHub Actions and observability with Grafana and Prometheus, deployed on AWS or GCP.",

      "projects.title": "Selected projects",
      "projects.intro": "A few things I've built in the open, from research reimplementations to weekend hacks.",
      "projects.p1": "PyTorch implementation of Prototypical Networks for few-shot learning: classify new classes from only a handful of examples.",
      "projects.p2": "Drive an RC car or a robotic arm with your body: frames are analysed with OpenPose and the poses are turned into motor commands.",
      "projects.p3": "A generative AI evolution pipeline that runs entirely on GitHub Actions, with LLMs iterating on their own output.",
      "projects.p4": "Code from my GDG talk on evaluating LLM applications with DeepEval: test-driven quality for prompts, RAG and agents.",
      "projects.p5": "Reinforcement learning with PPO on MiniGrid, improved with curiosity-driven exploration and curriculum learning.",
      "projects.p6": "A bot that plays and farms a mobile game on its own, reading the screen to decide what to do next.",
      "projects.all": "See all repositories →",

      "talks.title": "Community & talks",
      "talks.t5.date": "May 2026",
      "talks.t5.title": "A practical guide to AI in the IDE with Antigravity",
      "talks.t5.text": "GDG Firenze @ 42 Firenze. Prompting, agent workflows and code quality: how to lead the AI instead of letting it take the wheel.",
      "talks.t4.date": "2024",
      "talks.t4.title": "Evaluating LLM apps with DeepEval",
      "talks.t4.text": "How to bring unit testing into GenAI: metrics, datasets and automated checks for RAG and agents.",
      "talks.t3.date": "Oct 2023",
      "talks.t3.title": "Machine Learning on the fly: few-shot learning",
      "talks.t3.text": "DevFest Firenze 2023 @ Nana Bianca. Meta-learning and how models can recognise faces and voices from just a few examples.",
      "talks.t2.date": "2022",
      "talks.t2.title": "AWS DeepRacer League · AWS Summit Milan",
      "talks.t2.text": "Trained reinforcement-learning models to race an autonomous car and competed in the Summit Circuit in Milan.",
      "talks.t1.date": "2022",
      "talks.t1.title": "Google Hash Code",
      "talks.t1.text": "Took on Google's team programming competition with the GDG Firenze crew.",
      "talks.gdg.kicker": "Organizer",
      "talks.gdg.text": "I help run the Google Developer Group in Florence: meetups, DevFest, I/O Extended and hands-on sessions for a community of 250+ developers.",
      "talks.gdg.cta": "Join the community →",

      "stack.title": "Tech stack",
      "stack.g1": "AI / ML",
      "stack.g2": "GenAI & LLMs",
      "stack.g3": "Backend & DevOps",
      "stack.g4": "Observability",
      "stack.g5": "Cloud",
      "stack.g6": "Maker",

      "maker.title": "The maker corner",
      "maker.text": "Away from work, I love bridging software and hardware: IR remotes controlled by a Raspberry Pi and a NodeMCU, PC lights driven by Arduino, a gardening web server running on an ESP8266, and small exporters pushing metrics into Prometheus.",
      "maker.l1": "IR remotes over Wi-Fi",
      "maker.l2": "Arduino PC lighting",
      "maker.l3": "smart garden on NodeMCU",
      "maker.l4": "Raspberry Pi camera snapshots",

      "contact.title": "Have an AI idea? <span class=\"gradient-text\">Let's build it.</span>",
      "contact.text": "Whether it's a GenAI product, a computer vision problem or a talk for your community, I'm happy to hear about it.",

      "footer.made": "Made in Florence with ☕ and a few neurons"
    },

    it: {
      "meta.title": "Fabian Greavu · Senior AI Engineer",
      "meta.description": "Fabian Greavu: Senior AI Engineer in Made To Sell, si occupa di Machine Learning, GenAI e Computer Vision a Firenze. Organizzatore del GDG Firenze.",

      "skip": "Vai al contenuto",
      "lang.label": "Lingua",
      "nav.about": "Chi sono",
      "nav.experience": "Esperienza",
      "nav.services": "Cosa faccio",
      "nav.projects": "Progetti",
      "nav.talks": "Community",
      "nav.stack": "Tecnologie",
      "nav.contact": "Contatti",
      "nav.menu": "Apri menu",

      "hero.hello": "Ciao, sono",
      "hero.roles": [
        "Senior AI Engineer @ Made To Sell",
        "Ingegnere ML / Deep Learning",
        "Sviluppatore GenAI & Computer Vision",
        "Organizzatore GDG Firenze",
        "Smanettone di Arduino & Raspberry Pi"
      ],
      "hero.lead": "Costruisco sistemi intelligenti che vedono, leggono e ragionano: dalle pipeline di computer vision alle applicazioni GenAI pronte per la produzione.",
      "hero.location": "Firenze, Italia",
      "hero.status": "Disponibile per collaborazioni ML / AI",
      "hero.cta1": "Parliamone",
      "hero.alt": "Ritratto di Fabian Greavu",
      "hero.scroll": "Scorri alla sezione Chi sono",

      "about.title": "Trasformo i dati in soluzioni che funzionano",
      "about.p1": "Sono <strong>Senior AI Engineer</strong> in <strong>Made To Sell</strong>, società di consulenza che aiuta i brand del retail a rafforzare la propria rete vendita e a migliorare le performance di sell-out. Vivo a <strong>Firenze</strong>, dove mi sono laureato in Informatica. In parallelo continuo a seguire alcuni progetti selezionati come freelance con la mia ditta, <strong>Gear 57</strong>, in collaborazione con <strong>Graftholders</strong>.",
      "about.p2": "Mi muovo tra <strong>applicazioni GenAI</strong> (RAG, agenti, valutazione di LLM), <strong>computer vision</strong>, <strong>anomaly detection</strong> e <strong>NLP</strong>. Ultimamente sto approfondendo l'AI cloud-native su <strong>AWS</strong> e <strong>GCP</strong>.",
      "about.p3": "Fuori dal lavoro sono <strong>organizzatore del GDG Firenze</strong>, il Google Developer Group fiorentino, dove tengo talk e aiuto a organizzare i meetup. Quando non sono alla tastiera, probabilmente sto saldando qualcosa con un <strong>Arduino</strong> o un <strong>Raspberry Pi</strong>.",
      "about.facts": "In breve",
      "about.t.role": "\"Senior AI Engineer\"",
      "about.t.side": "\"Gear 57 (freelance)\"",
      "about.t.based": "\"Firenze, IT\"",
      "about.s1": "repository open source",
      "about.s2": "talk e competizioni",
      "about.s3": "membri del GDG Firenze",

      "xp.title": "Esperienza",
      "xp.now": "Attuale",
      "xp.j1.date": "Dic 2026 – oggi",
      "xp.j1.text": "Società di consulenza specializzata nel retail: strategia per il top management, formazione della rete vendita e soluzioni digitali per migliorare le performance di sell-out. Qui porto l'AI e la GenAI nei prodotti e nei processi dell'azienda.",
      "xp.j2.date": "In corso",
      "xp.j2.role": "Freelance ML / GenAI Engineer",
      "xp.j2.org": "Gear 57 · con Graftholders",
      "xp.j2.text": "La mia ditta, con cui seguo progetti selezionati di machine learning, computer vision e GenAI, collaborando con Graftholders sulla consulenza GenAI.",
      "xp.edu.date": "Formazione",
      "xp.edu.role": "Laurea in Informatica",
      "xp.edu.org": "Università degli Studi di Firenze",
      "xp.edu.text": "Dove ha preso forma la passione per il machine learning: progetti su reinforcement learning, algoritmi paralleli come il mean shift, percettroni e metodi di ottimizzazione.",

      "services.title": "Cosa faccio",
      "services.intro": "Dal primo prototipo a un servizio monitorato in produzione: seguo l'intero ciclo di vita di un prodotto AI.",
      "services.c1.title": "App GenAI & LLM",
      "services.c1.text": "Pipeline RAG, agenti e assistenti AI con LangChain e Agno, con valutazione e tracing tramite DeepEval e Arize Phoenix: la qualità si misura, non si indovina.",
      "services.c2.title": "Computer Vision",
      "services.c2.text": "Rilevamento oggetti, stima della posa e comprensione delle immagini: dalle CNN per il denoising al controllo di robot con i movimenti del corpo tramite OpenPose.",
      "services.c3.title": "ML & Deep Learning",
      "services.c3.text": "Few-shot e meta-learning, reinforcement learning, anomaly detection e NLP: scelgo il modello adatto ai dati, non quello di moda.",
      "services.c4.title": "MLOps & Cloud",
      "services.c4.text": "Servizi FastAPI, Docker, CI/CD con GitHub Actions e osservabilità con Grafana e Prometheus, con deploy su AWS o GCP.",

      "projects.title": "Progetti in evidenza",
      "projects.intro": "Alcune cose che ho costruito in open source, dalle reimplementazioni di paper agli esperimenti del weekend.",
      "projects.p1": "Implementazione in PyTorch delle Prototypical Networks per il few-shot learning: riconoscere nuove classi a partire da pochissimi esempi.",
      "projects.p2": "Guida una macchinina RC o un braccio robotico con il corpo: i frame vengono analizzati con OpenPose e le pose diventano comandi per i motori.",
      "projects.p3": "Una pipeline di evoluzione con AI generativa che gira interamente su GitHub Actions, con gli LLM che migliorano il proprio output.",
      "projects.p4": "Il codice del mio talk al GDG sulla valutazione delle applicazioni LLM con DeepEval: qualità test-driven per prompt, RAG e agenti.",
      "projects.p5": "Reinforcement learning con PPO su MiniGrid, potenziato con esplorazione guidata dalla curiosità e curriculum learning.",
      "projects.p6": "Un bot che gioca e fa farming da solo su un gioco mobile, leggendo lo schermo per decidere la mossa successiva.",
      "projects.all": "Vedi tutti i repository →",

      "talks.title": "Community e talk",
      "talks.t5.date": "Maggio 2026",
      "talks.t5.title": "Guida pratica all'AI nell'IDE con Antigravity",
      "talks.t5.text": "GDG Firenze @ 42 Firenze. Prompting, workflow con agenti e qualità del codice: come guidare l'AI invece di lasciarle il volante.",
      "talks.t4.date": "2024",
      "talks.t4.title": "Valutare le app LLM con DeepEval",
      "talks.t4.text": "Come portare gli unit test nel mondo GenAI: metriche, dataset e controlli automatici per RAG e agenti.",
      "talks.t3.date": "Ott 2023",
      "talks.t3.title": "Machine Learning on the fly: few-shot learning",
      "talks.t3.text": "DevFest Firenze 2023 @ Nana Bianca. Il meta-learning e come i modelli riescono a riconoscere volti e voci da pochissimi esempi.",
      "talks.t2.date": "2022",
      "talks.t2.title": "AWS DeepRacer League · AWS Summit Milano",
      "talks.t2.text": "Ho addestrato modelli di reinforcement learning per far correre un'auto a guida autonoma e ho gareggiato nel Summit Circuit di Milano.",
      "talks.t1.date": "2022",
      "talks.t1.title": "Google Hash Code",
      "talks.t1.text": "Ho partecipato alla competizione di programmazione a squadre di Google insieme al team del GDG Firenze.",
      "talks.gdg.kicker": "Organizzatore",
      "talks.gdg.text": "Aiuto a far crescere il Google Developer Group di Firenze: meetup, DevFest, I/O Extended e sessioni pratiche per una community di oltre 250 sviluppatori.",
      "talks.gdg.cta": "Unisciti alla community →",

      "stack.title": "Tecnologie",
      "stack.g1": "AI / ML",
      "stack.g2": "GenAI & LLM",
      "stack.g3": "Backend & DevOps",
      "stack.g4": "Osservabilità",
      "stack.g5": "Cloud",
      "stack.g6": "Maker",

      "maker.title": "L'angolo del maker",
      "maker.text": "Lontano dal lavoro, mi piace unire software e hardware: telecomandi IR controllati da un Raspberry Pi e un NodeMCU, luci del PC pilotate da Arduino, un web server per l'orto su ESP8266 e piccoli exporter che inviano metriche a Prometheus.",
      "maker.l1": "telecomandi IR via Wi-Fi",
      "maker.l2": "luci del PC con Arduino",
      "maker.l3": "orto smart con NodeMCU",
      "maker.l4": "foto dalla camera del Raspberry Pi",

      "contact.title": "Hai un'idea con l'AI? <span class=\"gradient-text\">Costruiamola insieme.</span>",
      "contact.text": "Che si tratti di un prodotto GenAI, di un problema di computer vision o di un talk per la tua community, scrivimi: sarò felice di parlarne.",

      "footer.made": "Fatto a Firenze con ☕ e qualche neurone"
    }
  };

  var SUPPORTED = ["en", "it"];
  var STORAGE_KEY = "fg-lang";
  var listeners = [];
  var current = "en";

  function detect() {
    try {
      var p = new URLSearchParams(location.search).get("lang");
      if (p && SUPPORTED.indexOf(p) > -1) return p;
    } catch (e) { /* ignore */ }
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s && SUPPORTED.indexOf(s) > -1) return s;
    } catch (e) { /* storage disabled */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return nav.toLowerCase().indexOf("it") === 0 ? "it" : "en";
  }

  function t(key, lang) {
    var d = DICT[lang || current];
    return d && Object.prototype.hasOwnProperty.call(d, key) ? d[key] : DICT.en[key];
  }

  function apply(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    current = lang;
    var root = document.documentElement;
    root.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-html"));
      if (typeof v === "string") el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var parts = pair.split(":");
        var v = t(parts[1].trim());
        if (typeof v === "string") el.setAttribute(parts[0].trim(), v);
      });
    });

    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute("content", lang === "it" ? "it_IT" : "en_US");

    document.querySelectorAll(".lang-switch__btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* file:// or sandboxed frames */ }

    listeners.forEach(function (fn) { fn(lang); });
  }

  function init() {
    document.querySelectorAll(".lang-switch__btn").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
    });
    apply(detect());
  }

  window.I18N = {
    dict: DICT,
    t: t,
    set: apply,
    get lang() { return current; },
    onChange: function (fn) { listeners.push(fn); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
