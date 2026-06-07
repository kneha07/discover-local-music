const express = require("express");
const path = require("path");
const trails = require("./data/trails");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

// ── Helpers ── //

function difficultyClass(difficulty) {
  const d = difficulty.toLowerCase();
  if (d.includes("easy")) return "difficulty-easy";
  if (d.includes("strenuous")) return "difficulty-strenuous";
  return "difficulty-moderate";
}

function layout(title, bodyContent) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} – Trail Listicle</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  ${bodyContent}
  <footer class="site-footer">
    <p>🥾 Trail Listicle &mdash; ${trails.length} iconic routes across six continents</p>
    <p class="footer-sub">Photos via <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a></p>
  </footer>
</body>
</html>`;
}

// ── Routes ── //

// Home — list all trails
app.get("/", (req, res) => {
  const cards = trails
    .map(
      (t) => `
    <a class="trail-card" href="/trails/${t.id}">
      <img class="trail-card-img" src="${t.image}" alt="${t.name}" loading="lazy" />
      <div class="trail-card-body">
        <h2>${t.name}</h2>
        <p class="location">📍 ${t.location}</p>
        <p class="description-preview">${t.description}</p>
        <div class="badges">
          <span class="badge ${difficultyClass(t.difficulty)}">${t.difficulty}</span>
          <span class="badge">${t.category}</span>
          <span class="badge">${t.length}</span>
        </div>
      </div>
    </a>`
    )
    .join("\n");

  const body = `
  <header class="site-header">
    <h1>🥾 Top Hiking Trails</h1>
    <p>Iconic routes across six continents — pick your next adventure</p>
    <div class="search-bar">
      <input id="trail-search" type="search" placeholder="Search trails by name, location, or difficulty…" aria-label="Search trails" />
    </div>
  </header>
  <main>
    <div id="trail-grid" class="trail-grid">
      ${cards}
    </div>
    <p id="no-results" class="no-results" hidden>No trails match your search.</p>
  </main>
  <script>
    const input = document.getElementById('trail-search');
    const grid  = document.getElementById('trail-grid');
    const none  = document.getElementById('no-results');
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      let visible = 0;
      grid.querySelectorAll('.trail-card').forEach(card => {
        const match = card.textContent.toLowerCase().includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      none.hidden = visible > 0;
    });
  </script>`;

  res.send(layout("Home", body));
});

// Detail page for a single trail
app.get("/trails/:id", (req, res) => {
  const trail = trails.find((t) => t.id === req.params.id);
  if (!trail) return res.status(404).send(notFoundPage());

  const meta = [
    { label: "Location", value: trail.location },
    { label: "Country / Region", value: trail.country },
    { label: "Difficulty", value: trail.difficulty },
    { label: "Length", value: trail.length },
    { label: "Duration", value: trail.duration },
    { label: "Best Season", value: trail.bestSeason },
    { label: "Category", value: trail.category },
    { label: "Max Elevation", value: trail.elevation },
  ]
    .map(
      (m) => `
    <div class="meta-item">
      <div class="label">${m.label}</div>
      <div class="value">${m.value}</div>
    </div>`
    )
    .join("\n");

  const body = `
  <img class="detail-hero" src="${trail.image}" alt="${trail.name}" />
  <div class="detail-container">
    <a class="back-link" href="/">← All Trails</a>
    <h1>${trail.name}</h1>
    <p class="detail-location">📍 ${trail.location}</p>

    <div class="detail-meta-grid">
      ${meta}
    </div>

    <h2>About This Trail</h2>
    <p>${trail.description}</p>

    <h2>Highlights</h2>
    <p>${trail.highlights}</p>

    ${trail.tips ? `<h2>Hiker Tips</h2><p class="hiker-tips">${trail.tips}</p>` : ""}
  </div>`;

  res.send(layout(trail.name, body));
});

// 404 — catch-all
function notFoundPage() {
  return layout(
    "404 Not Found",
    `<div class="not-found">
      <h1>404</h1>
      <p>Trail not found — looks like you wandered off the map! 🗺️</p>
      <a href="/" role="button">Back to all trails</a>
    </div>`
  );
}

app.use((req, res) => {
  res.status(404).send(notFoundPage());
});

app.listen(PORT, () => {
  console.log(`Trail Listicle running at http://localhost:${PORT}`);
});
