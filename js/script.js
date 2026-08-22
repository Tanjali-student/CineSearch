// ==========================================
// OMDb API CONFIGURATION
// ==========================================

const API_KEY = "YOUR_OMDB_API_KEY";
const API_URL = "https://www.omdbapi.com/";
const YOUTUBE_API_KEY = "YOUR_YOUTUBE_API_KEY";

async function getTrailer(movieTitle) {
    const url =
        `https://www.googleapis.com/youtube/v3/search` +
        `?part=snippet` +
        `&q=${encodeURIComponent(movieTitle + " official trailer")}` +
        `&type=video` +
        `&maxResults=1` +
        `&key=${YOUTUBE_API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.items && data.items.length > 0) {
            return data.items[0].id.videoId;
        }

        return null;
    } catch (error) {
        console.error("YouTube API error:", error);
        return null;
    }
}
// ==========================================
// HTML ELEMENTS
// ==========================================

const movieContainer =
    document.getElementById("movieContainer");

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const favouritesLink =
    document.getElementById("favouritesLink");

const trendingLink =
    document.getElementById("trendingLink");

const movieDetails =
    document.getElementById("movieDetails");

const loadMoreBtn =
    document.getElementById("loadMoreBtn");

const typeFilter =
    document.getElementById("typeFilter");

const yearFilter =
    document.getElementById("yearFilter");
const sortFilter =
    document.getElementById("sortFilter");

// ==========================================
// VARIABLES
// ==========================================

let favourites =
    JSON.parse(localStorage.getItem("favourites")) || [];

let currentPage = 1;

let currentSearch = "";


// ==========================================
// HOMEPAGE DEFAULT MOVIES
// ==========================================

if (movieContainer) {

    searchMovies("Avengers");

}


// ==========================================
// SEARCH BUTTON
// ==========================================

if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        function () {

            searchMovies();

        }
    );

}


// ==========================================
// ENTER KEY SEARCH
// ==========================================

if (searchInput) {

    searchInput.addEventListener(
        "keypress",
        function (event) {

            if (event.key === "Enter") {

                searchMovies();

            }

        }
    );

}


// ==========================================
// SEARCH MOVIES
// ==========================================

async function searchMovies(defaultSearch = "") {

    if (!movieContainer) {
        return;
    }


    const movieName =
        defaultSearch ||
        searchInput.value.trim();


    if (movieName === "") {

        movieContainer.innerHTML = `
            <p class="no-results">
                Please enter a movie name.
            </p>
        `;

        if (loadMoreBtn) {
            loadMoreBtn.style.display = "none";
        }

        return;
    }


    currentSearch = movieName;

    currentPage = 1;


    const type =
        typeFilter ? typeFilter.value : "";

    const year =
        yearFilter ? yearFilter.value : "";


    movieContainer.innerHTML = `
        <p class="no-results">
            Searching for movies... 🔍
        </p>
    `;


    if (loadMoreBtn) {
        loadMoreBtn.style.display = "none";
    }


    try {

        let url =
            `${API_URL}?apikey=${API_KEY}` +
            `&s=${encodeURIComponent(movieName)}` +
            `&page=${currentPage}`;


        if (type !== "") {

            url += `&type=${type}`;

        }


        if (year !== "") {

            url += `&y=${year}`;

        }


        const response =
            await fetch(url);


        const data =
            await response.json();


        if (data.Response === "False") {

            movieContainer.innerHTML = `
                <p class="no-results">
                    ${data.Error || "No movies found."}
                </p>
            `;

            return;
        }


        displayMovies(data.Search);


        if (
            loadMoreBtn &&
            Number(data.totalResults) > 10
        ) {

            loadMoreBtn.style.display =
                "inline-block";

        }

    }

    catch (error) {

        console.error(
            "OMDb Search Error:",
            error
        );


        movieContainer.innerHTML = `
            <p class="no-results">
                Unable to connect to OMDb.
                Please try again.
            </p>
        `;

    }

}
function sortMovies(movieList) {

    if (!sortFilter || sortFilter.value === "") {
        return movieList;
    }

    const sortedMovies = [...movieList];

    if (sortFilter.value === "newest") {

        sortedMovies.sort(
            (a, b) =>
                Number(b.Year.substring(0, 4)) -
                Number(a.Year.substring(0, 4))
        );

    }

    else if (sortFilter.value === "oldest") {

        sortedMovies.sort(
            (a, b) =>
                Number(a.Year.substring(0, 4)) -
                Number(b.Year.substring(0, 4))
        );

    }

    else if (sortFilter.value === "az") {

        sortedMovies.sort(
            (a, b) =>
                a.Title.localeCompare(b.Title)
        );

    }

    else if (sortFilter.value === "za") {

        sortedMovies.sort(
            (a, b) =>
                b.Title.localeCompare(a.Title)
        );

    }

    return sortedMovies;
}

// ==========================================
// DISPLAY MOVIES
// ==========================================

function displayMovies(
    movieList,
    append = false
) {

    if (!movieContainer) {
        return;
    }


    if (!append) {

        movieContainer.innerHTML = "";

    }


    const sortedList = sortMovies(movieList);

    sortedList.forEach(movie => {

        const card =
            document.createElement("div");


        card.classList.add(
            "movie-card"
        );


        const isFavourite =
            favourites.some(
                fav =>
                    fav.imdbID === movie.imdbID
            );


        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Poster";


        card.innerHTML = `

            <img
                src="${poster}"
                alt="${movie.Title}"
            >

            <h3>
                ${movie.Title}
            </h3>

            <p>
                ${movie.Year}
            </p>

            <p>
                ${movie.Type}
            </p>

            <button
                class="favorite-btn"
            >
                ${
                    isFavourite
                        ? "💖 Remove Favourite"
                        : "❤️ Favourite"
                }
            </button>

        `;


        const favouriteButton =
            card.querySelector(
                ".favorite-btn"
            );


        favouriteButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                toggleFavourite(movie);

            }
        );
// ADD TRAILER CODE HERE
const trailerButton = document.createElement("button");

trailerButton.className = "trailer-btn";
trailerButton.textContent = "▶ Watch Trailer";

trailerButton.addEventListener("click", async (event) => {

    event.stopPropagation();

    trailerButton.textContent = "Loading...";

    const trailerId = await getTrailer(movie.Title);

    if (trailerId) {

        const trailerModal =
            document.getElementById("trailerModal");

        const trailerFrame =
            document.getElementById("trailerFrame");

        trailerFrame.src =
            `https://www.youtube.com/embed/${trailerId}?autoplay=1`;

        trailerModal.classList.add("active");

    } else {

        alert("Trailer not found.");

    }

    trailerButton.textContent = "▶ Watch Trailer";

});

card.appendChild(trailerButton);


        card.addEventListener(
            "click",
            function () {

                localStorage.setItem(
                    "selectedMovie",
                    JSON.stringify(movie)
                );


                window.location.href =
                    "pages/movie.html";

            }
        );


        movieContainer.appendChild(card);

    });

}


// ==========================================
// LOAD MORE MOVIES
// ==========================================

if (loadMoreBtn) {

    loadMoreBtn.addEventListener(
        "click",
        async function () {

            currentPage++;


            loadMoreBtn.disabled = true;

            loadMoreBtn.textContent =
                "Loading...";


            try {

                let url = 
                    `${API_URL}?apikey=${API_KEY}` + 
                    `&s=${encodeURIComponent(currentSearch)}` + 
                    `&page=${currentPage}`; 


                if (typeFilter && typeFilter.value !== "") { 
                    url += `&type=${typeFilter.value}`; 
                } 


                if (yearFilter && yearFilter.value !== "") { 
                    url += `&y=${yearFilter.value}`; 
                } 


                const response = await fetch(url);


                const data =
                    await response.json();


                if (data.Response === "True") {

                    displayMovies(
                        data.Search,
                        true
                    );


                    const loadedMovies =
                        currentPage * 10;


                    if (
                        loadedMovies >=
                        Number(data.totalResults)
                    ) {

                        loadMoreBtn.style.display =
                            "none";

                    }

                }

                else {

                    loadMoreBtn.style.display =
                        "none";

                }

            }

            catch (error) {

                console.error(
                    "Load More Error:",
                    error
                );

            }


            loadMoreBtn.disabled = false;

            loadMoreBtn.textContent =
                "Load More Movies";

        }
    );

}


// ==========================================
// FAVOURITES
// ==========================================

function toggleFavourite(movie) {

    const index =
        favourites.findIndex(
            fav =>
                fav.imdbID === movie.imdbID
        );


    if (index === -1) {

        favourites.push(movie);

        alert(
            `${movie.Title} added to favourites! ❤️`
        );

    }

    else {

        favourites.splice(
            index,
            1
        );

        alert(
            `${movie.Title} removed from favourites!`
        );

    }


    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );


    if (
        movieContainer &&
        searchInput &&
        searchInput.value.trim() !== ""
    ) {

        searchMovies();

    }

}


// ==========================================
// FAVOURITES NAVIGATION
// ==========================================

if (favouritesLink) {

    favouritesLink.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            if (!movieContainer) {
                return;
            }


            if (favourites.length === 0) {

                movieContainer.innerHTML = `
                    <p class="no-results">
                        No favourite movies yet ❤️
                    </p>
                `;

                if (loadMoreBtn) {

                    loadMoreBtn.style.display =
                        "none";

                }

                return;

            }


            displayMovies(
                favourites
            );


            if (loadMoreBtn) {

                loadMoreBtn.style.display =
                    "none";

            }

        }
    );

}


// ==========================================
// TRENDING MOVIES
// ==========================================

if (trendingLink) {

    trendingLink.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();


            if (!movieContainer) {
                return;
            }


            movieContainer.innerHTML = `
                <p class="no-results">
                    Loading trending movies... 🔥
                </p>
            `;


            if (loadMoreBtn) {

                loadMoreBtn.style.display =
                    "none";

            }


            try {

                const searchTerms = [
                    "Avengers",
                    "Batman",
                    "Spider-Man",
                    "Harry Potter"
                ];


                let trendingMovies = [];


                for (
                    const term of searchTerms
                ) {

                    const response =
                        await fetch(
                            `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(term)}`
                        );


                    const data =
                        await response.json();


                    if (
                        data.Response === "True"
                    ) {

                        trendingMovies.push(
                            ...data.Search
                        );

                    }

                }


                const uniqueMovies = [];

                const movieIDs =
                    new Set();


                trendingMovies.forEach(
                    movie => {

                        if (
                            !movieIDs.has(
                                movie.imdbID
                            )
                        ) {

                            movieIDs.add(
                                movie.imdbID
                            );

                            uniqueMovies.push(
                                movie
                            );

                        }

                    }
                );


                displayMovies(
                    uniqueMovies
                );

            }

            catch (error) {

                console.error(
                    "Trending Error:",
                    error
                );


                movieContainer.innerHTML = `
                    <p class="no-results">
                        Unable to load trending movies.
                    </p>
                `;

            }

        }
    );

}


// ==========================================
// MOVIE DETAILS PAGE
// ==========================================

if (movieDetails) {

    const selectedMovie =
        JSON.parse(
            localStorage.getItem(
                "selectedMovie"
            )
        );


    if (selectedMovie) {

        getMovieDetails(
            selectedMovie.imdbID
        );

    }

    else {

        movieDetails.innerHTML = `
            <p>
                Movie details not found.
            </p>
        `;

    }

}


// ==========================================
// GET FULL MOVIE DETAILS
// ==========================================

async function getMovieDetails(
    imdbID
) {

    movieDetails.innerHTML = `
        <p>
            Loading movie details... 🎬
        </p>
    `;


    try {

        const response =
            await fetch(
                `${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
            );


        const movie =
            await response.json();


        if (
            movie.Response === "False"
        ) {

            movieDetails.innerHTML = `
                <p>
                    ${
                        movie.Error ||
                        "Movie details not found."
                    }
                </p>
            `;

            return;
        }


        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Poster";


        movieDetails.innerHTML = `

            <div class="details-card">

                <img
                    src="${poster}"
                    alt="${movie.Title}"
                >


                <div class="details-info">

                    <h2>
                        ${movie.Title}
                    </h2>


                    <p>
                        <strong>Year:</strong>
                        ${movie.Year}
                    </p>


                    <p>
                        <strong>Rated:</strong>
                        ${movie.Rated}
                    </p>


                    <p>
                        <strong>Released:</strong>
                        ${movie.Released}
                    </p>


                    <p>
                        <strong>Runtime:</strong>
                        ${movie.Runtime}
                    </p>


                    <p>
                        <strong>Genre:</strong>
                        ${movie.Genre}
                    </p>


                    <p>
                        <strong>Director:</strong>
                        ${movie.Director}
                    </p>


                    <p>
                        <strong>Actors:</strong>
                        ${movie.Actors}
                    </p>


                    <p>
                        <strong>Language:</strong>
                        ${movie.Language}
                    </p>


                    <p>
                        <strong>IMDb Rating:</strong>
                        ⭐ ${movie.imdbRating}
                    </p>


                    <p>
                        <strong>Votes:</strong>
                        ${movie.imdbVotes}
                    </p>


                    <p>
                        <strong>Plot:</strong>
                        ${movie.Plot}
                    </p>


                    <button
                        onclick="history.back()"
                    >
                        ← Back
                    </button>

                </div>

            </div>

        `;

    }

    catch (error) {

        console.error(
            "Movie Details Error:",
            error
        );


        movieDetails.innerHTML = `
            <p>
                Unable to load movie details.
            </p>
        `;

    }

}
// ==========================================
// TRAILER MODAL
// ==========================================

const trailerModal =
    document.getElementById("trailerModal");

const closeTrailer =
    document.getElementById("closeTrailer");

const trailerFrame =
    document.getElementById("trailerFrame");


if (closeTrailer) {

    closeTrailer.addEventListener(
        "click",
        function () {

            trailerModal.classList.remove("active");

            trailerFrame.src = "";

        }
    );

}


if (trailerModal) {

    trailerModal.addEventListener(
        "click",
        function (event) {

            if (event.target === trailerModal) {

                trailerModal.classList.remove("active");

                trailerFrame.src = "";

            }

        }
    );

}


document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            trailerModal &&
            trailerModal.classList.contains("active")
        ) {

            trailerModal.classList.remove("active");

            trailerFrame.src = "";

        }

    }
);