// ---------- Details page logic ----------

// Read ?id=3 from the URL
const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get("id"));

// Find that movie in the array
const movie = movies.find(m => m.id === movieId);
const detailsEl = document.getElementById("details");

if (!movie) {
  detailsEl.innerHTML = `
    <div class="details-content">
      <h1>Movie not found</h1>
      <a href="index.html" class="btn btn-white">Go Home</a>
    </div>`;
} else {
  document.title = movie.title + " | NetFlix";
  detailsEl.style.backgroundImage = `url(images/${movie.banner})`;

  detailsEl.innerHTML = `
    <div class="details-content">
      <img class="details-poster" src="images/${movie.poster}" alt="${movie.title}">
      <div class="details-info">
        <h1>${movie.title}</h1>
        <p class="meta">
          <span class="rating">&#9733; ${movie.rating}</span>
          <span>${movie.year}</span>
          <span>${movie.duration}</span>
          <span class="tag">${movie.genre}</span>
        </p>
        <p class="description">${movie.description}</p>
        <p class="cast"><strong>Cast:</strong> ${movie.cast.join(", ")}</p>
        <a href="#" class="btn btn-white">
          <img src="images/play.svg" alt=""> Play
        </a>
      </div>
    </div>`;
}
