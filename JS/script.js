
// star rating

document.querySelectorAll(".stars").forEach(function(item) {

    let rating = parseFloat(item.dataset.rating);

    let fullStars = Math.floor(rating);

    let halfStar = rating % 1 >= 0.5;

    let emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    item.innerHTML =
        "★".repeat(fullStars) +
        // (halfStar ? "½" : "") +
        "☆".repeat(emptyStars);

});


// Filter movies by genres

function filterMovies(genre, button) {

    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(function(movie) {

        let movieGenre = movie.dataset.genre;

        if (genre === "all" || movieGenre === genre) {

            movie.style.display = "block";

        } else {

            movie.style.display = "none";

        }

    });

    document.querySelectorAll(".filters button").forEach(function(btn) {

        btn.classList.remove("active");

    });

    button.classList.add("active");

}


// Show and hide movie review

function toggleReview(button) {

    let review = button.nextElementSibling;

    review.classList.toggle("show");

    if (review.classList.contains("show")) {

        button.textContent = "Hide Review -";

    } else {

        button.textContent = "Read Review +";

    }

}


// Contact form

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("formMessage").textContent =
        "Submitted successfully.";

    this.reset();

});
