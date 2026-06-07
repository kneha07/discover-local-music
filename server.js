const express = require("express");
const path = require("path");
const events = require("./data/events");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

// ── Helpers ── //

function genreClass(genre) {
  const g = genre.toLowerCase();
  if (g.includes("jazz") || g.includes("folk") || g.includes("acoustic")) return "genre-jazz";
  if (g.includes("hip-hop") || g.includes("r&b")) return "genre-hiphop";
  if (g.includes("edm") || g.includes("house") || g.includes("electronic")) return "genre-edm";
  if (g.includes("indie") || g.includes("rock") || g.includes("synth")) return "genre-indie";
  return "genre-other";
}

function layout(title, bodyContent) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} – Local Music</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  ${bodyContent}
  <footer class="site-footer">
    <p>🎶 Discover Local Music &mdash; ${events.length} events near you</p>
    <p class="footer-sub">Photos via <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a></p>
  </footer>
</body>
</html>`;
}

// ── Routes ── //

// Home — list all events
app.get("/", (req, res) => {
  const cards = events
    .map(
      (e) => `
    <a class="event-card" href="/events/${e.id}">
      <img class="event-card-img" src="${e.image}" alt="${e.name}" loading="lazy" />
      <div class="event-card-body">
        <h2>${e.name}</h2>
        <p class="event-meta">📍 ${e.venue} &nbsp;|&nbsp; 📅 ${e.date}</p>
        <p class="event-description">${e.description}</p>
        <div class="badges">
          <span class="badge ${genreClass(e.genre)}">${e.genre}</span>
          <span class="badge">${e.ticketPrice}</span>
          <span class="badge">${e.venueSize}</span>
        </div>
      </div>
    </a>`
    )
    .join("\n");

  const genres = [...new Set(events.map((e) => e.genre.split(" / ")[0]))];
  const genreOptions = genres
    .map((g) => `<option value="${g}">${g}</option>`)
    .join("\n");

  const body = `
  <header class="site-header">
    <h1>🎶 Discover Local Music</h1>
    <p>Concerts, open mic nights, and festivals near your campus</p>
    <div class="search-bar">
      <input id="event-search" type="search" placeholder="Search by artist, venue, or genre…" aria-label="Search events" />
    </div>
  </header>
  <main>
    <div id="event-grid" class="event-grid">
      ${cards}
    </div>
    <p id="no-results" class="no-results" hidden>No events match your search.</p>
  </main>
  <script>
    const input = document.getElementById('event-search');
    const grid  = document.getElementById('event-grid');
    const none  = document.getElementById('no-results');
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      let visible = 0;
      grid.querySelectorAll('.event-card').forEach(card => {
        const match = card.textContent.toLowerCase().includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      none.hidden = visible > 0;
    });
  </script>`;

  res.send(layout("Home", body));
});

// Detail page for a single event
app.get("/events/:id", (req, res) => {
  const event = events.find((e) => e.id === req.params.id);
  if (!event) return res.status(404).send(notFoundPage());

  const meta = [
    { label: "Venue", value: event.venue },
    { label: "Address", value: event.address },
    { label: "Date", value: event.date },
    { label: "Time", value: event.time },
    { label: "Genre", value: event.genre },
    { label: "Ticket Price", value: event.ticketPrice },
    { label: "Venue Size", value: event.venueSize },
    { label: "Artists", value: event.artists },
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
  <img class="detail-hero" src="${event.image}" alt="${event.name}" />
  <div class="detail-container">
    <a class="back-link" href="/">← All Events</a>
    <h1>${event.name}</h1>
    <p class="detail-venue">📍 ${event.venue} &nbsp;&bull;&nbsp; 📅 ${event.date} at ${event.time}</p>

    <div class="detail-meta-grid">
      ${meta}
    </div>

    <h2>About This Event</h2>
    <p>${event.description}</p>

    <h2>Lineup</h2>
    <p class="lineup-box">${event.lineup}</p>
  </div>`;

  res.send(layout(event.name, body));
});

// 404 — catch-all
function notFoundPage() {
  return layout(
    "404 Not Found",
    `<div class="not-found">
      <h1>404</h1>
      <p>Event not found — looks like this show was cancelled! 🎸</p>
      <a href="/" role="button">Back to all events</a>
    </div>`
  );
}

app.use((req, res) => {
  res.status(404).send(notFoundPage());
});

app.listen(PORT, () => {
  console.log(`Local Music running at http://localhost:${PORT}`);
});
