(() => {
  const WA_BASE = "https://wa.me/5521995133446?text=";
  let activeGroup = "todos";
  const grid = document.getElementById("aulasGrid");
  const catList = document.getElementById("aulasCatList");

  function renderFilters() {
    const lang = window.BV_I18N.getLang();
    catList.innerHTML = window.AULAS_GROUPS.map(
      (g) =>
        `<button type="button" class="cat-chip ${g.id === activeGroup ? "active" : ""}" data-group="${g.id}">${g.label[lang] || g.label.pt}</button>`
    ).join("");
    catList.querySelectorAll(".cat-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.dataset.group;
        renderFilters();
        renderCards();
      });
    });
  }

  function waText(lang, title) {
    if (lang === "en") return `Hi! I'd like info about: ${title}`;
    if (lang === "es") return `¡Hola! Me gustaría información sobre: ${title}`;
    return `Olá! Gostaria de saber mais sobre: ${title}`;
  }

  function renderCards() {
    const lang = window.BV_I18N.getLang();
    const dict = window.BV_I18N.dict[lang];
    const items =
      activeGroup === "todos"
        ? window.AULAS_DATA
        : window.AULAS_DATA.filter((x) => x.group === activeGroup);

    grid.innerHTML = items
      .map((item) => {
        const title = item.title[lang] || item.title.pt;
        const desc = item.desc[lang] || item.desc.pt;
        const tag = item.tag[lang] || item.tag.pt;
        const waHref = WA_BASE + encodeURIComponent(waText(lang, title));
        const igBtn = item.igUrl
          ? `<a href="${item.igUrl}" target="_blank" rel="noopener" class="aula-ig-btn">${dict.igHighlightBtn}</a>`
          : "";
        const mediaHtml = item.img
          ? `<div class="aula-media"><img src="${item.img}" alt="${title}" loading="lazy" /></div>`
          : "";
        return `
          <article class="aula-card ${item.featured ? "is-featured" : ""} ${item.img ? "has-media" : ""}">
            ${mediaHtml}
            <div class="aula-top">
              <span class="aula-icon" aria-hidden="true">${item.icon}</span>
              <span class="aula-tag">${tag}</span>
            </div>
            <h2>${title}</h2>
            <p>${desc}</p>
            <div class="aula-actions">
              <a href="${waHref}" target="_blank" rel="noopener" class="aula-wa-btn">${dict.reserveBtn}</a>
              ${igBtn}
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderFilters();
  renderCards();
  window.addEventListener("bv:langchange", () => {
    renderFilters();
    renderCards();
  });
})();
