// ---------- Home page logic ----------

const heroEl = doument.getElementById("hero");
const rowsEl = document.getElementById("rows");
const resultsEl = document.getElementById("searchResults");
const resultsTitle = document.getElementById("resultsTitle");
const resultsGrid = document.getElementById("resultsGrid");
const searchInput = document.getElementById("searchInput");

// One movie card. Clicking it opens movie.html?id=<movie id>
function createCard(movie) {
  return `
    <a href="movie.html?id=${movie.id}" class="card">
      <img src="images/${movie.poster}" alt="${movie.title}">
      <p>${movie.title}</p>
    </a>`;
}

// One horizontal row with a heading
function createRow(title, list) {
  if (list.length === 0) return "";
  return `
    <section class="row">
      <h2>${title}</h2>
      <div class="row-cards">
        ${list.map(createCard).join("")}
      </div>
    </section>`;
}

// Big banner at the top (first movie in the array)
function showHero() {
  const m = movies[0];
  heroEl.style.backgroundImage = `url(images/${m.banner})`;
  heroEl.innerHTML = `
    <div class="hero-content">
      <h1>${m.title}</h1>
      <p>${m.description}</p>
      <a href="movie.html?id=${m.id}" class="btn btn-white">
        <img src="images/play.svg" alt=""> Play
      </a>
      <a href="movie.html?id=${m.id}" class="btn btn-gray">More Info</a>
    </div>`;
}

// All rows: Trending first, then one row per genre
function showRows() {
  const genres = ["Action", "Sci-Fi", "Drama", "Comedy"];

  let html = createRow("Trending Now", movies.filter(m => m.trending));
  genres.forEach(genre => {
    html += createRow(genre, movies.filter(m => m.genre === genre));
  });

  rowsEl.innerHTML = html;
}

// Search: match on title or genre
searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim().toLowerCase();

  // Empty search -> show normal home page
  if (query === "") {
    heroEl.classList.remove("hidden");
    rowsEl.classList.remove("hidden");
    resultsEl.classList.add("hidden");
    return;
  }

  const found = movies.filter(m =>
    m.title.toLowerCase().includes(query) ||
    m.genre.toLowerCase().includes(query)
  );

  heroEl.classList.add("hidden");
  rowsEl.classList.add("hidden");
  resultsEl.classList.remove("hidden");

  if (found.length === 0) {
    resultsTitle.textContent = `No movie found for "${searchInput.value}"`;
    resultsGrid.innerHTML = "";
  } else {
    resultsTitle.textContent = `Results for "${searchInput.value}"`;
    resultsGrid.innerHTML = found.map(createCard).join("");
  }
});

showHero();
showRows();
