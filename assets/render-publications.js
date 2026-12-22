// Construit le HTML des publications a partir de PUBLICATIONS
// (assets/publications-data.js) dans l'element #pub-list.
// options.limit : nombre max d'entrees (omettre pour tout afficher).
function renderPublications(containerId, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const sorted = [...PUBLICATIONS].sort((a, b) => b.year - a.year);
  const items = options.limit ? sorted.slice(0, options.limit) : sorted;

  let html = "";
  let lastYear = null;

  items.forEach(pub => {
    if (pub.year !== lastYear) {
      html += `<p class="pub-year">${pub.year}</p>`;
      lastYear = pub.year;
    }

    const links = Object.entries(pub.links || {})
      .map(([label, url]) => `<a href="${url}">${label}</a>`)
      .join(" ");

    html += `
      <article class="pub-entry">
        <button class="thumb-btn" type="button" data-full="${pub.thumb}"
                aria-label="Enlarge image: ${pub.title.replace(/"/g, '&quot;')}">
          <img class="thumb" src="${pub.thumb}" alt="">
        </button>
        <div>
          <span class="venue">${pub.venue}</span>
          <h3>${pub.title}</h3>
          <p class="authors">${pub.authors}</p>
          <p class="summary">${pub.summary}</p>
          <p class="links">
            ${links}
            <button class="bibtex-btn" data-bibtex="${pub.bibtex.replace(/"/g, '&quot;')}">BibTeX</button>
          </p>
        </div>
      </article>`;
  });

  container.innerHTML = html;

  container.querySelectorAll(".bibtex-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(btn.dataset.bibtex);
      const old = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = old), 1200);
    });
  });

  container.querySelectorAll(".thumb-btn").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.full, btn));
  });
}

// Full-resolution image viewer: click a thumbnail to open,
// click anywhere or press Escape to close.
function openLightbox(src, opener) {
  let box = document.getElementById("lightbox");
  if (!box) {
    box = document.createElement("div");
    box.id = "lightbox";
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Full-size image");
    box.tabIndex = -1;
    box.innerHTML = `<img alt=""><button class="lightbox-close" type="button" aria-label="Close">&times;</button>`;
    document.body.appendChild(box);

    const close = () => {
      box.classList.remove("open");
      document.body.style.overflow = "";
      if (box._opener) box._opener.focus();
    };
    box.addEventListener("click", close);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && box.classList.contains("open")) close();
    });
  }

  box._opener = opener;
  box.querySelector("img").src = src;
  box.classList.add("open");
  document.body.style.overflow = "hidden";
  box.focus();
}