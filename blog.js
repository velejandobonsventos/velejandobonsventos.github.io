(() => {
  // Shared Surf Retrô SVG illustrations (zero external dependencies, crisp at any zoom)
  function coverSVG(kind) {
    if (kind === "wind") {
      return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de vento na Lagoa">
        <rect width="640" height="360" fill="#12344D"/>
        <circle cx="510" cy="96" r="56" fill="#E86343" opacity="0.9"/>
        <path d="M0 245 Q120 210 240 240 T480 232 T640 220 L640 360 L0 360 Z" fill="#2792AE"/>
        <path d="M0 282 Q160 258 320 286 T640 274 L640 360 L0 360 Z" fill="#5EC2CE" opacity="0.55"/>
        <path d="M90 120 Q200 95 310 120 T470 112" fill="none" stroke="#F6EFE2" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
        <path d="M50 165 Q175 142 295 166 T440 156" fill="none" stroke="#5EC2CE" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
        <path d="M140 205 Q250 185 370 204" fill="none" stroke="#F6EFE2" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        <path d="M365 250 L420 140 L446 250 Z" fill="#F6EFE2"/>
        <path d="M350 258 Q405 280 462 256 L450 274 Q405 292 362 272 Z" fill="#B87344"/>
      </svg>`;
    }
    if (kind === "sail") {
      return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de vela para iniciantes">
        <rect width="640" height="360" fill="#E8D6A8"/>
        <circle cx="155" cy="98" r="50" fill="#E86343"/>
        <path d="M0 240 Q160 215 320 240 T640 230 L640 360 L0 360 Z" fill="#2792AE"/>
        <path d="M0 285 Q180 264 360 288 T640 276 L640 360 L0 360 Z" fill="#12344D"/>
        <path d="M315 245 L315 80 L435 235 Z" fill="#F6EFE2"/>
        <path d="M302 245 L302 122 L238 232 Z" fill="#5EC2CE"/>
        <path d="M315 80 L358 92 L315 104 Z" fill="#E86343"/>
        <path d="M225 250 Q330 282 448 248 L434 270 Q330 296 238 268 Z" fill="#B87344"/>
      </svg>`;
    }
    if (kind === "moon") {
      return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de passeio noturno com lua">
        <rect width="640" height="360" fill="#071626"/>
        <circle cx="485" cy="92" r="46" fill="#F6EFE2"/>
        <circle cx="502" cy="84" r="40" fill="#071626"/>
        <circle cx="120" cy="70" r="3" fill="#F6EFE2" opacity="0.8"/>
        <circle cx="210" cy="110" r="2.2" fill="#5EC2CE" opacity="0.8"/>
        <circle cx="330" cy="58" r="2.8" fill="#F6EFE2" opacity="0.7"/>
        <circle cx="390" cy="130" r="2" fill="#F6EFE2" opacity="0.6"/>
        <circle cx="80" cy="145" r="2.2" fill="#F6EFE2" opacity="0.65"/>
        <path d="M0 245 Q160 225 320 246 T640 236 L640 360 L0 360 Z" fill="#103954"/>
        <path d="M0 286 Q190 268 380 288 T640 278 L640 360 L0 360 Z" fill="#1E88A8" opacity="0.45"/>
        <ellipse cx="485" cy="272" rx="68" ry="8" fill="#F6EFE2" opacity="0.22"/>
        <ellipse cx="485" cy="296" rx="44" ry="6" fill="#F6EFE2" opacity="0.16"/>
        <path d="M210 248 L210 130 L292 242 Z" fill="#5EC2CE" opacity="0.9"/>
        <path d="M180 254 Q245 274 310 250 L298 266 Q245 282 192 264 Z" fill="#F6EFE2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração de batimetria da Lagoa">
      <rect width="640" height="360" fill="#F6EFE2"/>
      <ellipse cx="320" cy="180" rx="280" ry="150" fill="#E8D6A8"/>
      <ellipse cx="320" cy="180" rx="236" ry="126" fill="#C5E7E3"/>
      <ellipse cx="315" cy="176" rx="190" ry="102" fill="#8ED1D7"/>
      <ellipse cx="310" cy="172" rx="146" ry="78" fill="#5BB8C8"/>
      <ellipse cx="305" cy="168" rx="102" ry="54" fill="#217496"/>
      <ellipse cx="302" cy="166" rx="58" ry="30" fill="#12344D"/>
      <text x="302" y="172" text-anchor="middle" fill="#F6EFE2" font-family="monospace" font-size="22" font-weight="700">8m</text>
      <circle cx="485" cy="105" r="22" fill="none" stroke="#E86343" stroke-width="4"/>
      <path d="M485 72 L494 105 L485 99 L476 105 Z" fill="#E86343"/>
    </svg>`;
  }

  // Theme sync across index.html, blog.html, post.html
  function applyTheme(mode) {
    const isNight = mode === "night";
    document.body.classList.toggle("mode-night", isNight);
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    try {
      localStorage.setItem("bv_theme", mode);
    } catch {}
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("bv_theme") || "day";
    } catch {
      return "day";
    }
  })();
  applyTheme(savedTheme);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.mode));
  });

  const posts = window.BLOG_POSTS || [];

  // Card HTML builder
  function renderCard(post, featured = false) {
    return `
      <a class="post-card ${featured ? "featured" : ""}" href="post.html?slug=${encodeURIComponent(post.slug)}">
        <div class="post-cover">${coverSVG(post.cover)}</div>
        <div class="post-body">
          <div class="post-meta">
            <span class="post-cat">${post.category}</span>
            <span>·</span>
            <span>${post.dateLabel}</span>
            <span>·</span>
            <span>${post.readTime}</span>
          </div>
          <h2>${post.title}</h2>
          <p>${post.excerpt}</p>
          <span class="post-read-more">Ler artigo →</span>
        </div>
      </a>
    `;
  }

  // blog.html rendering
  const postsGrid = document.getElementById("postsGrid");
  const catList = document.getElementById("catList");
  if (postsGrid && catList) {
    const categories = ["Todos", ...new Set(posts.map((p) => p.category))];
    let activeCat = "Todos";

    function renderList() {
      const filtered = activeCat === "Todos" ? posts : posts.filter((p) => p.category === activeCat);
      if (!filtered.length) {
        postsGrid.innerHTML = `<div class="empty-state">Nenhum artigo nesta categoria ainda.</div>`;
        return;
      }
      postsGrid.innerHTML = filtered
        .map((p, i) => renderCard(p, activeCat === "Todos" && i === 0))
        .join("");
    }

    catList.innerHTML = categories
      .map(
        (c) =>
          `<button class="cat-chip ${c === activeCat ? "active" : ""}" type="button" data-cat="${c}">${c}</button>`
      )
      .join("");

    catList.querySelectorAll(".cat-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        catList.querySelectorAll(".cat-chip").forEach((b) =>
          b.classList.toggle("active", b.dataset.cat === activeCat)
        );
        renderList();
      });
    });

    renderList();
  }

  // post.html rendering
  const articleEl = document.getElementById("articleContent");
  if (articleEl) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const post = posts.find((p) => p.slug === slug) || posts[0];

    document.title = `${post.title} — Blog Bons Ventos`;
    document.getElementById("articleCat").textContent = post.category;
    document.getElementById("articleDate").textContent = post.dateLabel;
    document.getElementById("articleRead").textContent = post.readTime;
    document.getElementById("articleTitle").textContent = post.title;
    document.getElementById("articleLead").textContent = post.excerpt;
    document.getElementById("articleCover").innerHTML = coverSVG(post.cover);

    articleEl.innerHTML = post.sections
      .map((s) => {
        if (s.type === "h2") return `<h2>${s.text}</h2>`;
        if (s.type === "p") return `<p>${s.text}</p>`;
        if (s.type === "ul") return `<ul>${s.items.map((it) => `<li>${it}</li>`).join("")}</ul>`;
        if (s.type === "tip") {
          return `<div class="article-tip"><strong>${s.title}</strong><p>${s.text}</p></div>`;
        }
        return "";
      })
      .join("");

    const relatedGrid = document.getElementById("relatedGrid");
    if (relatedGrid) {
      const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
      relatedGrid.innerHTML = others.map((p) => renderCard(p, false)).join("");
    }
  }
})();
