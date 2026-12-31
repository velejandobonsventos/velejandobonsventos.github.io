(() => {
  const FLAGS = {
    pt: `<svg viewBox="0 0 24 16" width="16" height="11" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#009B3A"/><polygon points="12,2.2 21,8 12,13.8 3,8" fill="#FEDF00"/><circle cx="12" cy="8" r="3.2" fill="#002776"/></svg>`,
    en: `<svg viewBox="0 0 24 16" width="16" height="11" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#B22234"/><rect y="2.3" width="24" height="2" fill="#fff"/><rect y="6.3" width="24" height="2" fill="#fff"/><rect y="10.3" width="24" height="2" fill="#fff"/><rect y="14" width="24" height="2" fill="#fff"/><rect width="10.5" height="8.5" rx="1" fill="#3C3B6E"/></svg>`,
    es: `<svg viewBox="0 0 24 16" width="16" height="11" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/></svg>`,
  };

  const T = {
    pt: {
      place: "Lagoa da Conceição · Floripa",
      day: "Dia",
      night: "Noite",
      checkingWind: "Conferindo o vento...",
      windUnavailable: "Previsão indisponível agora",
      offline: "Sem conexão",
      windFrom: "Vento de",
      gusts: "Rajadas",
      temp: "Temp.",
      uv: "UV",
      moon: "Lua",
      sunset: "Pôr do sol",
      illum: "iluminada",
      uvHigh: "alto",
      uvMod: "mod.",
      uvLow: "baixo",
      dayHours: "Horários de dia",
      dayHoursTomorrow: "Horários de dia (amanhã)",
      nightHours: "Horários da noite",
      statusStrong: "Vento forte — consulte antes de sair",
      statusRain: "Chance alta de chuva hoje",
      statusCalm: "Mar liso — passeio bem tranquilo",
      statusGreat: "Ótimo dia para velejar",
      statusActive: "Vento firme — velejo emocionante",
      tipNNE: "Vento de N/NE — clássico da Lagoa, costuma deixar a margem oeste mais protegida.",
      tipLSE: "Vento de L/SE — entra mais aberto pelo centro da Lagoa.",
      tipSSO: "Vento de S/SO — típico de frente fria, pode trazer rajadas mais fortes.",
      tipONO: "Vento de O/NO — passa pelos morros e costuma entrar mais rajado.",
      windguru: "Windguru ↗",
      ima: "Balneabilidade (IMA) ↗",
      liveCam: "Lagoa ao vivo ↗",
      waterPill: "Água",
      radarBtn: "Radar de chuva",
      shallow: "Raso",
      deep: "Fundo (~8 m)",
      proper: "Próprio",
      improper: "Impróprio",
      suspended: "Suspenso",
      coleta: "Coleta",
      navClasses: "Aulas & Passeios",
      navBlog: "Blog",
      navMap: "← Mapa ao vivo",
      navAllPosts: "← Todos os artigos",
      ctaBook: "Agendar aula ou passeio",
      waMsgHome: "Olá! Vi as condições da Lagoa no site e gostaria de agendar uma aula ou passeio.",
      waMsgClasses: "Olá! Estava vendo as aulas e passeios da Bons Ventos e gostaria de saber mais informações.",
      waMsgBlog: "Olá! Estava lendo o blog da Bons Ventos e gostaria de agendar uma aula ou passeio.",
      classesKicker: "Lagoa da Conceição · Floripa",
      classesTitle: "Aulas, passeios e experiências",
      classesLead: "Vela e geografia na Lagoa da Conceição — do primeiro contato com o leme até passeios sob a Lua Cheia e aluguel por hora.",
      catAll: "Todos",
      reserveBtn: "Reservar no WhatsApp →",
      igHighlightBtn: "Ver no Instagram ↗",
      chartPromoKicker: "Brinde do curso",
      chartPromoTitle: "Ao se matricular no curso, ganhe uma carta!",
      chartPromoText: "Quem se matricula no Curso de Vela leva a Carta Batimétrica da Lagoa da Conceição impressa em material à prova d'água — com profundidades reais, baixios, dunas e a linha de costa oficial da ilha.",
      chartPromoCta: "Quero me matricular →",
      waMsgChartPromo: "Olá! Vi que ao se matricular no curso ganho a carta batimétrica da Lagoa e gostaria de saber mais!",
      blogKicker: "Diário de Bordo",
      blogTitle: "Histórias, vento e dicas da Lagoa",
      blogLead: "Guias rápidos feitos para quem quer aprender a velejar, aproveitar melhor o passeio e conhecer os segredos da Lagoa da Conceição.",
      categoriesLabel: "Categorias",
      readMore: "Ler artigo →",
      backBlog: "← Voltar para o Diário de Bordo",
      seeLagoonNow: "Quer ver como está a Lagoa agora?",
      seeLagoonSub: "Confira vento, temperatura, balneabilidade e pôr do sol em tempo real.",
      openMapBtn: "Abrir mapa ao vivo →",
      continueReading: "Continue lendo",
      moonNames: {
        Nova: "Nova",
        Crescente: "Crescente",
        "Q. Cresc.": "Q. Cresc.",
        "Gib. Cresc.": "Gib. Cresc.",
        Cheia: "Cheia",
        "Gib. Ming.": "Gib. Ming.",
        "Q. Ming.": "Q. Ming.",
        Minguante: "Minguante",
      },
      dirs: ["N", "NNE", "NE", "ENE", "L", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"],
      condLabels: {
        "PRÓPRIO": "PRÓPRIO",
        "IMPRÓPRIO": "IMPRÓPRIO",
        SUSPENSO: "SUSPENSO",
      },
    },
    en: {
      place: "Lagoa da Conceição · Floripa",
      day: "Day",
      night: "Night",
      checkingWind: "Checking wind...",
      windUnavailable: "Forecast unavailable",
      offline: "Offline",
      windFrom: "Wind from",
      gusts: "Gusts",
      temp: "Temp.",
      uv: "UV",
      moon: "Moon",
      sunset: "Sunset",
      illum: "lit",
      uvHigh: "high",
      uvMod: "mod.",
      uvLow: "low",
      dayHours: "Daytime wind",
      dayHoursTomorrow: "Daytime wind (tomorrow)",
      nightHours: "Nighttime wind",
      statusStrong: "Strong wind — check before sailing",
      statusRain: "High chance of rain today",
      statusCalm: "Flat water — very gentle ride",
      statusGreat: "Great day to sail",
      statusActive: "Steady breeze — lively sailing",
      tipNNE: "N/NE wind — Lagoon classic, usually flatter along the western shore.",
      tipLSE: "E/SE wind — comes in cleanly across the central Lagoon.",
      tipSSO: "S/SW wind — typical cold front, can bring stronger gusts.",
      tipONO: "W/NW wind — flows over the hills and tends to be gustier.",
      windguru: "Windguru ↗",
      ima: "Water quality (IMA) ↗",
      liveCam: "Live cam ↗",
      waterPill: "Water",
      radarBtn: "Rain radar",
      shallow: "Shallow",
      deep: "Deep (~8 m)",
      proper: "Safe",
      improper: "Avoid",
      suspended: "Suspended",
      coleta: "Sample",
      navClasses: "Lessons & Tours",
      navBlog: "Blog",
      navMap: "← Live map",
      navAllPosts: "← All articles",
      ctaBook: "Book a lesson or tour",
      waMsgHome: "Hi! I checked the Lagoon conditions on your site and would like to book a sailing lesson or tour.",
      waMsgClasses: "Hi! I saw your sailing lessons and tours on the website and would like more details.",
      waMsgBlog: "Hi! I was reading the Bons Ventos blog and would like to book a lesson or tour.",
      classesKicker: "Lagoa da Conceição · Floripa",
      classesTitle: "Lessons, tours & experiences",
      classesLead: "Sailing and local geography in Lagoa da Conceição — from your first turn at the helm to full-moon sails and hourly boat rentals.",
      catAll: "All",
      reserveBtn: "Book on WhatsApp →",
      igHighlightBtn: "See on Instagram ↗",
      chartPromoKicker: "Course gift",
      chartPromoTitle: "Enroll in the course and get a free waterproof chart!",
      chartPromoText: "Every Sailing Course student receives our Lagoa da Conceição Bathymetric Chart printed on waterproof synthetic stock — featuring real depths, sandbanks, dunes and the official island coastline.",
      chartPromoCta: "Enroll now →",
      waMsgChartPromo: "Hi! I saw the Sailing Course includes the waterproof Lagoon bathymetric chart and would love more details!",
      blogKicker: "Logbook",
      blogTitle: "Stories, wind & Lagoon tips",
      blogLead: "Quick guides for anyone looking to learn sailing, enjoy a Lagoon tour and discover local coastal spots.",
      categoriesLabel: "Categories",
      readMore: "Read article →",
      backBlog: "← Back to Logbook",
      seeLagoonNow: "Want to check the Lagoon right now?",
      seeLagoonSub: "Live wind, temperature, water quality and sunset time.",
      openMapBtn: "Open live map →",
      continueReading: "Keep reading",
      moonNames: {
        Nova: "New",
        Crescente: "Wax. Cres.",
        "Q. Cresc.": "1st Qtr.",
        "Gib. Cresc.": "Wax. Gib.",
        Cheia: "Full",
        "Gib. Ming.": "Wan. Gib.",
        "Q. Ming.": "3rd Qtr.",
        Minguante: "Wan. Cres.",
      },
      dirs: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"],
      condLabels: {
        "PRÓPRIO": "SAFE",
        "IMPRÓPRIO": "AVOID",
        SUSPENSO: "SUSPENDED",
      },
    },
    es: {
      place: "Lagoa da Conceição · Floripa",
      day: "Día",
      night: "Noche",
      checkingWind: "Revisando el viento...",
      windUnavailable: "Pronóstico no disponible",
      offline: "Sin conexión",
      windFrom: "Viento del",
      gusts: "Ráfagas",
      temp: "Temp.",
      uv: "UV",
      moon: "Luna",
      sunset: "Atardecer",
      illum: "iluminada",
      uvHigh: "alto",
      uvMod: "mod.",
      uvLow: "bajo",
      dayHours: "Horario de día",
      dayHoursTomorrow: "Horario de día (mañana)",
      nightHours: "Horario nocturno",
      statusStrong: "Viento fuerte — consulta antes de salir",
      statusRain: "Alta probabilidad de lluvia hoy",
      statusCalm: "Agua calma — paseo muy tranquilo",
      statusGreat: "Excelente día para navegar",
      statusActive: "Viento firme — navegación activa",
      tipNNE: "Viento N/NE — clásico de la Laguna, suele dejar la margen oeste más protegida.",
      tipLSE: "Viento E/SE — entra más limpio por el centro de la Laguna.",
      tipSSO: "Viento S/SO — típico de frente frío, puede traer ráfagas más fuertes.",
      tipONO: "Viento O/NO — cruza los morros y suele entrar más arrachado.",
      windguru: "Windguru ↗",
      ima: "Calidad del agua (IMA) ↗",
      liveCam: "Cámara en vivo ↗",
      waterPill: "Agua",
      radarBtn: "Radar de lluvia",
      shallow: "Bajo",
      deep: "Hondo (~8 m)",
      proper: "Apto",
      improper: "No apto",
      suspended: "Suspendido",
      coleta: "Muestra",
      navClasses: "Clases y Paseos",
      navBlog: "Blog",
      navMap: "← Mapa en vivo",
      navAllPosts: "← Todos los artículos",
      ctaBook: "Reservar clase o paseo",
      waMsgHome: "¡Hola! Vi las condiciones de la Laguna en el sitio y me gustaría reservar una clase o paseo.",
      waMsgClasses: "¡Hola! Vi las clases y paseos de Bons Ventos y me gustaría más información.",
      waMsgBlog: "¡Hola! Estaba leyendo el blog de Bons Ventos y me gustaría reservar una clase o paseo.",
      classesKicker: "Lagoa da Conceição · Floripa",
      classesTitle: "Clases, paseos y experiencias",
      classesLead: "Vela y geografía en la Lagoa da Conceição — desde tu primera clase hasta paseos bajo la Luna Llena y alquiler por hora.",
      catAll: "Todos",
      reserveBtn: "Reservar por WhatsApp →",
      igHighlightBtn: "Ver en Instagram ↗",
      chartPromoKicker: "Obsequio del curso",
      chartPromoTitle: "¡Inscríbete en el curso y llévate una carta impermeable!",
      chartPromoText: "Quienes se inscriben en el Curso de Vela reciben nuestra Carta Batimétrica de la Lagoa da Conceição impresa en material impermeable, con profundidades reales, bancos de arena, dunas y la costa oficial de la isla.",
      chartPromoCta: "Quiero inscribirme →",
      waMsgChartPromo: "¡Hola! Vi que al inscribirme en el curso recibo la carta batimétrica de la Laguna y me gustaría más información.",
      blogKicker: "Diario de Bordo",
      blogTitle: "Historias, viento y consejos",
      blogLead: "Guías rápidas para quienes quieren aprender a navegar, disfrutar el paseo y conocer la Lagoa da Conceição.",
      categoriesLabel: "Categorías",
      readMore: "Leer artículo →",
      backBlog: "← Volver al Diario de Bordo",
      seeLagoonNow: "¿Quieres ver cómo está la Laguna ahora?",
      seeLagoonSub: "Consulta viento, temperatura, agua y atardecer en tiempo real.",
      openMapBtn: "Abrir mapa en vivo →",
      continueReading: "Sigue leyendo",
      moonNames: {
        Nova: "Nueva",
        Crescente: "Creciente",
        "Q. Cresc.": "C. Crec.",
        "Gib. Cresc.": "Gib. Crec.",
        Cheia: "Llena",
        "Gib. Ming.": "Gib. Meng.",
        "Q. Ming.": "C. Meng.",
        Minguante: "Menguante",
      },
      dirs: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"],
      condLabels: {
        "PRÓPRIO": "APTO",
        "IMPRÓPRIO": "NO APTO",
        SUSPENSO: "SUSPENDIDO",
      },
    },
  };

  function getLang() {
    try {
      const saved = localStorage.getItem("bv_lang");
      if (saved && T[saved]) return saved;
    } catch {}
    return "pt";
  }

  function setLang(lang) {
    const code = T[lang] ? lang : "pt";
    try {
      localStorage.setItem("bv_lang", code);
    } catch {}
    document.documentElement.lang = code === "pt" ? "pt-BR" : code;
    applyStatic(code);
    window.dispatchEvent(new CustomEvent("bv:langchange", { detail: { lang: code } }));
  }

  function applyStatic(lang = getLang()) {
    const dict = T[lang] || T.pt;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-wa]").forEach((el) => {
      const key = el.dataset.i18nWa;
      if (dict[key]) {
        el.href = `https://wa.me/5521995133446?text=${encodeURIComponent(dict[key])}`;
      }
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  function mountSwitchers() {
    document.querySelectorAll(".lang-switch").forEach((box) => {
      box.innerHTML = ["pt", "en", "es"]
        .map(
          (code) =>
            `<button type="button" class="lang-btn" data-lang="${code}" aria-label="${code.toUpperCase()}">${FLAGS[code]}<span>${code.toUpperCase()}</span></button>`
        )
        .join("");
      box.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => setLang(btn.dataset.lang));
      });
    });
    applyStatic(getLang());
  }

  window.BV_I18N = {
    dict: T,
    getLang,
    setLang,
    t: (key) => (T[getLang()] || T.pt)[key] ?? key,
    applyStatic,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSwitchers);
  } else {
    mountSwitchers();
  }
})();
