let slides = document.querySelector(".slides");
let images = document.querySelectorAll(".slides img");
let prevbtn = document.querySelector(".prev");
let nextbtn = document.querySelector(".next");

let index = 0;

function showSlides() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

nextbtn.addEventListener("click", () => {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    showSlides();
});

prevbtn.addEventListener("click", () => {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    showSlides();
});
setInterval(() => {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showSlides();
}, 5000);

// Search Elements
let searchInput = document.querySelector("#search");
let searchBtn = document.querySelector("#search-button");

// Function to search movies
function searchMovies(query) {
    let movies = document.querySelectorAll(".movie-card");

    movies.forEach((movie) => {
        let movieName = movie.innerText.toLowerCase();

        if (movieName.includes(query.toLowerCase())) {
            movie.style.display = "";
        } else {
            movie.style.display = "none";
        }
    });
}

// Search while typing
searchInput.addEventListener("input", () => {
    searchMovies(searchInput.value);
});

// Search on button click
searchBtn.addEventListener("click", () => {
    searchMovies(searchInput.value);
});