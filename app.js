(() => {
  const LAGOON_CENTER = [-27.571, -48.456];
  const WEATHER_POINT = { lat: -27.603, lon: -48.456 };

  const DAY_COLORS = {
    0: "#E8D6A8",
    "-1": "#C5E7E3",
    "-2": "#8ED1D7",
    "-3": "#5BB8C8",
    "-4": "#3698B4",
    "-5": "#217496",
    "-6": "#165274",
    "-7": "#103954",
    "-8": "#0A2438",
  };

  const NIGHT_COLORS = {
    0: "#F4B478",
    "-1": "#48C5D4",
    "-2": "#2FA7BE",
    "-3": "#1E88A8",
    "-4": "#176B8E",
    "-5": "#125073",
    "-6": "#0E3C5C",
    "-7": "#0B2B45",
    "-8": "#071C30",
  };

  let currentMode = "day";
  let windState = { speedKn: 9, dirFromDeg: 35 };
  let lastWeatherData = null;
  let radarLayer = null;
  let radarActive = false;
  let waterVisible = true;

  const map = L.map("map", {
    center: LAGOON_CENTER,
    zoom: 12,
    minZoom: 8,
    maxZoom: 15,
    zoomControl: false,
  });

  L.control.zoom({ position: "topleft" }).addTo(map);
  L.control.scale({ position: "bottomleft", imperial: false }).addTo(map);

  // Day basemap (ESRI World Imagery satellite — matches Night seamlessly!)
  const dayTiles = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Esri, Maxar",
      maxZoom: 18,
      opacity: 1.0,
      className: "tiles-day-esri",
    }
  ).addTo(map);

  // Night basemap (moonlit ESRI World Imagery + full-island Black Marble HD lights!)
  const esriNight = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Esri, Maxar",
      maxZoom: 18,
      opacity: 1.0,
      className: "tiles-esri-moonlight",
    }
  );

  const islandBounds = window.BLACK_MARBLE_ILHA_BOUNDS || [[-27.845, -48.62], [-27.365, -48.35]];
  const islandLights = L.imageOverlay("assets/black_marble_ilha.webp", islandBounds, {
    opacity: 0.94,
    interactive: false,
    className: "bm-hd-overlay",
  });

  // Non-interactive visual layers (NO Dunas, NO clickable shapes!)
  const canalLayer = L.geoJSON(window.LAGOA_DATA.canal, {
    interactive: false,
    style: () => ({
      fillColor: currentMode === "night" ? "#1E88A8" : "#9ED6DB",
      fillOpacity: currentMode === "night" ? 0.72 : 0.92,
      color: currentMode === "night" ? "#5EC2CE" : "#12344D",
      weight: 0.9,
    }),
  }).addTo(map);

  function batiStyle(feature) {
    const z = feature.properties.z;
    const pal = currentMode === "night" ? NIGHT_COLORS : DAY_COLORS;
    const isShoal = z === 0;
    if (currentMode === "night") {
      return {
        fillColor: pal[String(z)] || "#1E88A8",
        fillOpacity: 0.78,
        color: isShoal ? "#F7C389" : "#67D5E4",
        weight: isShoal ? 0.95 : 0.45,
      };
    }
    return {
      fillColor: pal[String(z)] || "#5BB8C8",
      fillOpacity: 0.80,
      color: "#0A2438",
      weight: 0.45,
    };
  }

  const batiLayer = L.geoJSON(window.LAGOA_DATA.batimetria, {
    interactive: false,
    style: batiStyle,
  }).addTo(map);

  // Subtle landmark labels (hidden when zoomed out)
  const labelSpecs = [
    ["COSTA DA LAGOA", -27.558, -48.469],
    ["CENTRINHO", -27.603, -48.473],
    ["CANTO DA LAGOA", -27.619, -48.486],
    ["RENDEIRAS", -27.611, -48.452],
    ["BARRA DA LAGOA", -27.575, -48.427],
    ["CANAL DA BARRA", -27.584, -48.431],
  ];
  const labelMarkers = labelSpecs.map(([txt, lat, lon]) =>
    L.marker([lat, lon], {
      interactive: false,
      icon: L.divIcon({
        className: "map-label",
        html: txt,
        iconSize: [120, 16],
        iconAnchor: [60, 8],
      }),
    }).addTo(map)
  );

  // IMA Balneabilidade monitoring points (subtle colored markers with clean hover tooltip)
  const imaGroup = L.layerGroup().addTo(map);
  const imaData = window.IMA_BALNEABILIDADE;
  const imaMarkers = [];
  function renderImaPoints() {
    imaGroup.clearLayers();
    imaMarkers.length = 0;
    if (!imaData?.pontos?.length) return;
    const dict = window.BV_I18N ? window.BV_I18N.dict[window.BV_I18N.getLang()] : null;
    const r = imaData.resumo;
    const lblBtn = document.getElementById("waterToggleLabel");
    if (lblBtn && r) lblBtn.textContent = `${dict ? dict.waterPill : "Água"} · ${r.proprios}/${r.total_ativos}`;

    imaData.pontos.forEach((pt) => {
      const col =
        pt.condicao === "PRÓPRIO" ? "#1fa376" :
        pt.condicao === "IMPRÓPRIO" ? "#e85543" : "#8c9ca6";
      const cls =
        pt.condicao === "PRÓPRIO" ? "ima-ok" :
        pt.condicao === "IMPRÓPRIO" ? "ima-bad" : "ima-off";
      const d = (pt.ultima_coleta || "").split("-");
      const dt = d.length === 3 ? `${d[2]}/${d[1]}/${d[0]}` : pt.ultima_coleta || "";
      const condLbl = dict?.condLabels?.[pt.condicao] || pt.condicao;
      const sampleLbl = dict ? dict.coleta : "Coleta";

      const marker = L.circleMarker([pt.lat, pt.lon], {
        radius: 6,
        fillColor: col,
        color: "#ffffff",
        weight: 1.8,
        fillOpacity: 0.95,
      }).bindTooltip(
        `<span class="ima-st ${cls}">${condLbl}</span> · <strong>${pt.ponto}</strong><br>${pt.local}<br><small>${sampleLbl}: ${dt} · IMA/SC</small>`,
        { className: "ima-tip", direction: "top", offset: [0, -6] }
      );
      marker.addTo(imaGroup);
      imaMarkers.push(marker);
    });
  }
  renderImaPoints();

  document.getElementById("waterToggle").addEventListener("click", () => {
    waterVisible = !waterVisible;
    const btn = document.getElementById("waterToggle");
    const leg = document.getElementById("waterLegend");
    btn.classList.toggle("active", waterVisible);
    leg.style.display = waterVisible ? "flex" : "none";
    if (waterVisible) {
      imaGroup.addTo(map);
    } else if (map.hasLayer(imaGroup)) {
      map.removeLayer(imaGroup);
    }
  });

  function syncLabels() {
    const show = map.getZoom() >= 11;
    labelMarkers.forEach((m) => {
      const el = m.getElement();
      if (el) el.style.opacity = show ? "1" : "0";
    });
    if (waterVisible) {
      if (show && !map.hasLayer(imaGroup)) imaGroup.addTo(map);
      if (!show && map.hasLayer(imaGroup)) map.removeLayer(imaGroup);
    }
  }
  map.on("zoomend", syncLabels);
  syncLabels();

  // Mode switcher (Dia / Noite)
  function setMode(mode) {
    currentMode = mode;
    document.body.classList.toggle("mode-night", mode === "night");
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });

    if (mode === "night") {
      if (map.hasLayer(dayTiles)) map.removeLayer(dayTiles);
      if (!map.hasLayer(esriNight)) esriNight.addTo(map).bringToBack();
      if (!map.hasLayer(islandLights)) islandLights.addTo(map);
    } else {
      if (map.hasLayer(esriNight)) map.removeLayer(esriNight);
      if (map.hasLayer(islandLights)) map.removeLayer(islandLights);
      if (!map.hasLayer(dayTiles)) dayTiles.addTo(map).bringToBack();
    }

    batiLayer.setStyle(batiStyle);
    canalLayer.setStyle({
      fillColor: mode === "night" ? "#1E88A8" : "#9ED6DB",
      fillOpacity: mode === "night" ? 0.72 : 0.82,
      color: mode === "night" ? "#5EC2CE" : "#12344D",
      weight: 0.9,
    });
    try {
      localStorage.setItem("bv_theme", mode);
    } catch {}
    updateMidStat();
    renderHourlyForMode();
  }

  // Astronomical Moon Phase with exact dynamic emoji (zero external API needed!)
  function getMoonInfo(date = new Date()) {
    const synodic = 29.530588853;
    const knownNew = Date.UTC(2000, 0, 6, 18, 14, 0);
    const days = (date.getTime() - knownNew) / 86400000;
    const phase = ((days % synodic) + synodic) % synodic;
    const illum = Math.round(((1 - Math.cos((phase / synodic) * 2 * Math.PI)) / 2) * 100);
    let label = "Nova";
    let emoji = "🌑";
    if (phase < 1.85) { label = "Nova"; emoji = "🌑"; }
    else if (phase < 6.4) { label = "Crescente"; emoji = "🌒"; }
    else if (phase < 8.4) { label = "Q. Cresc."; emoji = "🌓"; }
    else if (phase < 13.8) { label = "Gib. Cresc."; emoji = "🌔"; }
    else if (phase < 15.8) { label = "Cheia"; emoji = "🌕"; }
    else if (phase < 21.1) { label = "Gib. Ming."; emoji = "🌖"; }
    else if (phase < 23.1) { label = "Q. Ming."; emoji = "🌗"; }
    else if (phase < 27.7) { label = "Minguante"; emoji = "🌘"; }
    return { label, emoji, illum };
  }

  function updateMidStat() {
    const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
    const lbl = document.getElementById("midStatLbl");
    const val = document.getElementById("midStatVal");
    if (currentMode === "night") {
      const m = getMoonInfo(new Date());
      lbl.textContent = dict.moon;
      const mName = dict.moonNames[m.label] || m.label;
      val.innerHTML = `${m.emoji} ${mName}<br><span style="font-size:10px;opacity:0.78">${m.illum}% ${dict.illum}</span>`;
      val.style.fontSize = "11px";
    } else {
      lbl.textContent = dict.uv;
      val.style.fontSize = "13px";
      const uv = lastWeatherData?.current?.uv_index;
      if (uv !== undefined && uv !== null) {
        const u = Math.round(uv);
        const tag = u >= 8 ? dict.uvHigh : u >= 3 ? dict.uvMod : dict.uvLow;
        val.textContent = `${u} (${tag})`;
      } else {
        val.textContent = "--";
      }
    }
  }

  function getLocalWindTip(deg) {
    const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
    const d = ((deg % 360) + 360) % 360;
    if (d >= 335 || d <= 60) return dict.tipNNE;
    if (d > 60 && d <= 145) return dict.tipLSE;
    if (d > 145 && d <= 240) return dict.tipSSO;
    return dict.tipONO;
  }

  // Optional live rain radar overlay (RainViewer, free, no API key)
  async function toggleRadar() {
    const btn = document.getElementById("radarToggle");
    if (radarActive) {
      if (radarLayer && map.hasLayer(radarLayer)) map.removeLayer(radarLayer);
      radarActive = false;
      btn.classList.remove("active");
      return;
    }
    btn.classList.add("active");
    radarActive = true;
    try {
      const r = await fetch("https://api.rainviewer.com/public/weather-maps.json");
      if (!r.ok) throw new Error();
      const d = await r.json();
      const frames = d.radar?.past || [];
      if (!frames.length) throw new Error();
      const latest = frames[frames.length - 1];
      const host = d.host || "https://tilecache.rainviewer.com";
      if (radarLayer && map.hasLayer(radarLayer)) map.removeLayer(radarLayer);
      radarLayer = L.tileLayer(`${host}${latest.path}/256/{z}/{x}/{y}/2/1_1.png`, {
        opacity: 0.62,
        maxNativeZoom: 7,
        maxZoom: 15,
        zIndex: 420,
        attribution: "RainViewer",
      });
      if (radarActive) radarLayer.addTo(map);
    } catch {
      radarActive = false;
      btn.classList.remove("active");
    }
  }
  document.getElementById("radarToggle").addEventListener("click", toggleRadar);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  // Restore saved theme if user toggled Dia/Noite inside the Blog
  try {
    if (localStorage.getItem("bv_theme") === "night") {
      setMode("night");
    }
  } catch {}

  // Live weather (Open-Meteo — GFS/ECMWF/ICON base models)
  function degToCardinal(deg) {
    const d = window.BV_I18N.dict[window.BV_I18N.getLang()].dirs;
    return d[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  }

  function updateStatus(spd, gst, rain) {
    const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
    const el = document.getElementById("sailStatus");
    const txt = document.getElementById("sailStatusText");
    el.className = "status-badge";
    if (gst >= 24 || spd >= 22) {
      el.classList.add("warn");
      txt.textContent = dict.statusStrong;
    } else if (rain >= 70) {
      el.classList.add("warn");
      txt.textContent = dict.statusRain;
    } else if (spd < 5) {
      el.classList.add("calm");
      txt.textContent = dict.statusCalm;
    } else if (spd <= 14) {
      el.classList.add("ok");
      txt.textContent = dict.statusGreat;
    } else {
      el.classList.add("active-wind");
      txt.textContent = dict.statusActive;
    }
  }

  function refreshWeatherLabels() {
    if (!lastWeatherData) return;
    const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
    const cur = lastWeatherData.current;
    const spd = Math.round(cur.wind_speed_10m);
    const gst = Math.round(cur.wind_gusts_10m);
    const dir = Math.round(cur.wind_direction_10m);
    const nowH = cur.time.slice(0, 13);
    let idx = lastWeatherData.hourly.time.findIndex((t) => t.startsWith(nowH));
    if (idx < 0) idx = 0;
    const rain = lastWeatherData.hourly.precipitation_probability[idx] ?? 0;

    document.getElementById("windDir").textContent = `${dict.windFrom} ${degToCardinal(dir)}`;
    document.getElementById("windGust").textContent = `${dict.gusts}: ${gst} kt`;
    document.getElementById("localTip").textContent = getLocalWindTip(dir);
    updateStatus(spd, gst, rain);
    updateMidStat();
    renderHourlyForMode();
  }

  window.addEventListener("bv:langchange", () => {
    renderImaPoints();
    refreshWeatherLabels();
    updateMidStat();
  });

  function renderHourlyForMode() {
    const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
    const titleEl = document.getElementById("hourlyTitle");
    const strip = document.getElementById("hourlyStrip");
    if (!lastWeatherData) return;

    const times = lastWeatherData.hourly.time;
    const speeds = lastWeatherData.hourly.wind_speed_10m;
    const dirs = lastWeatherData.hourly.wind_direction_10m;
    const sunriseH = Number((lastWeatherData.daily?.sunrise?.[0] || "05:30").slice(11, 13));
    const sunsetH = Number((lastWeatherData.daily?.sunset?.[0] || "19:00").slice(11, 13));
    const nowHour = Number((lastWeatherData.current?.time || "12:00").slice(11, 13));

    const picked = [];
    if (currentMode === "day") {
      // Daytime hours: sunrise..sunset (use tomorrow's day window if today's daylight has already ended!)
      const dayOffset = nowHour >= sunsetH ? 1 : 0;
      const targetDay = (lastWeatherData.daily?.sunrise?.[dayOffset] || times[0]).slice(0, 10);
      titleEl.textContent = dayOffset === 1 ? dict.dayHoursTomorrow : dict.dayHours;
      const candidates = [];
      for (let i = 0; i < times.length; i++) {
        if (times[i].slice(0, 10) !== targetDay) continue;
        const h = Number(times[i].slice(11, 13));
        if (h >= sunriseH && h <= sunsetH) candidates.push(i);
      }
      // Pick 5 evenly spaced daytime slots (e.g. manhã, meio-dia, tarde, fim de tarde)
      const step = Math.max(1, (candidates.length - 1) / 4);
      for (let k = 0; k < 5; k++) {
        const ci = candidates[Math.min(candidates.length - 1, Math.round(k * step))];
        if (ci !== undefined && !picked.includes(ci)) picked.push(ci);
      }
    } else {
      // Nighttime hours: tonight from sunset through early morning
      const tonightDate = (lastWeatherData.daily?.sunset?.[0] || times[0]).slice(0, 10);
      const tomorrowDate = (lastWeatherData.daily?.sunrise?.[1] || times[times.length - 1]).slice(0, 10);
      titleEl.textContent = dict.nightHours;
      const candidates = [];
      for (let i = 0; i < times.length; i++) {
        const d = times[i].slice(0, 10);
        const h = Number(times[i].slice(11, 13));
        if ((d === tonightDate && h >= sunsetH) || (d === tomorrowDate && h <= Math.max(sunriseH - 1, 4))) {
          candidates.push(i);
        }
      }
      const step = Math.max(1, (candidates.length - 1) / 4);
      for (let k = 0; k < 5; k++) {
        const ci = candidates[Math.min(candidates.length - 1, Math.round(k * step))];
        if (ci !== undefined && !picked.includes(ci)) picked.push(ci);
      }
    }

    strip.innerHTML = picked
      .map((i) => {
        const hh = times[i].slice(11, 13) + "h";
        const hs = Math.round(speeds[i]);
        const hd = Math.round(dirs[i]);
        return `<div class="hour-item"><span>${hh}</span><span class="h-arr" style="transform:rotate(${(hd + 180) % 360}deg)">↑</span><span class="h-spd">${hs}kt</span></div>`;
      })
      .join("");
  }

  async function loadWeather() {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_POINT.lat}&longitude=${WEATHER_POINT.lon}` +
      `&current=temperature_2m,uv_index,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
      `&hourly=wind_speed_10m,wind_direction_10m,precipitation_probability` +
      `&daily=sunrise,sunset&wind_speed_unit=kn&timezone=America/Sao_Paulo&forecast_days=2`;
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error();
      const data = await resp.json();
      lastWeatherData = data;
      const cur = data.current;
      const spd = Math.round(cur.wind_speed_10m);
      const gst = Math.round(cur.wind_gusts_10m);
      const dir = Math.round(cur.wind_direction_10m);
      const tmp = Math.round(cur.temperature_2m);

      const nowH = cur.time.slice(0, 13);
      let idx = data.hourly.time.findIndex((t) => t.startsWith(nowH));
      if (idx < 0) idx = 0;
      const rain = data.hourly.precipitation_probability[idx] ?? 0;

      windState = { speedKn: cur.wind_speed_10m, dirFromDeg: dir };

      document.getElementById("windSpeed").textContent = spd;
      document.getElementById("tempVal").textContent = `${tmp}°C`;
      if (data.daily?.sunset?.[0]) {
        document.getElementById("sunsetVal").textContent = data.daily.sunset[0].slice(11, 16);
      }

      document.getElementById("windArrowGroup").setAttribute("transform", `rotate(${(dir + 180) % 360} 50 50)`);
      refreshWeatherLabels();
    } catch {
      const dict = window.BV_I18N.dict[window.BV_I18N.getLang()];
      document.getElementById("sailStatusText").textContent = dict.windUnavailable;
      document.getElementById("hourlyStrip").innerHTML = `<div class="hour-item muted">${dict.offline}</div>`;
    }
  }
  loadWeather();

  // Crisp visible ambient wind flow streaks on Canvas
  const canvas = document.getElementById("windCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function spawnParticle(randomLife = false) {
    const maxLife = 90 + Math.random() * 80;
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      life: randomLife ? Math.random() * maxLife : maxLife,
      maxLife,
      scale: 0.75 + Math.random() * 0.65,
    };
  }

  for (let i = 0; i < 64; i++) {
    particles.push(spawnParticle(true));
  }

  function animateWind() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const blowDeg = (windState.dirFromDeg + 180) % 360;
    const rad = ((blowDeg - 90) * Math.PI) / 180;
    const ux = Math.cos(rad);
    const uy = Math.sin(rad);
    const baseSpeed = Math.max(0.9, Math.min(3.6, windState.speedKn * 0.17));
    const baseLen = Math.max(24, Math.min(54, baseSpeed * 18));

    ctx.lineCap = "round";
    for (const p of particles) {
      const fade = Math.sin((p.life / p.maxLife) * Math.PI);
      const a = fade * (currentMode === "night" ? 0.82 : 0.78);
      const len = baseLen * p.scale;
      const x2 = p.x - ux * len;
      const y2 = p.y - uy * len;

      const grad = ctx.createLinearGradient(p.x, p.y, x2, y2);
      if (currentMode === "night") {
        grad.addColorStop(0, `rgba(175, 244, 255, ${a})`);
        grad.addColorStop(0.55, `rgba(94, 194, 206, ${a * 0.58})`);
        grad.addColorStop(1, "rgba(94, 194, 206, 0)");
      } else {
        grad.addColorStop(0, `rgba(255, 252, 244, ${a})`);
        grad.addColorStop(0.55, `rgba(246, 239, 226, ${a * 0.52})`);
        grad.addColorStop(1, "rgba(246, 239, 226, 0)");
      }

      // Subtle dark backing stroke for crisp legibility over bright patches & water
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = `rgba(10, 36, 56, ${a * 0.24})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.lineWidth = 2.1;
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      p.x += ux * baseSpeed * p.scale;
      p.y += uy * baseSpeed * p.scale;
      p.life -= 1;
      if (p.life <= 0 || p.x < -60 || p.x > canvas.width + 60 || p.y < -60 || p.y > canvas.height + 60) {
        Object.assign(p, spawnParticle(false));
      }
    }
    requestAnimationFrame(animateWind);
  }
  animateWind();
})();
