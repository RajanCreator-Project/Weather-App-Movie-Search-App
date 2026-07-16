const API_KEY = "635b503ff000f362477fcc6748d6ebad";

const button = document.getElementById("searchBtn");

button.addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    weatherResult.innerHTML = "<p>Loading weather...</p>";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
    <div class="weather-card">

        <i class="fas fa-cloud weather-icon"></i>

        <h2>${data.name}</h2>

        <p>
            <i class="fas fa-temperature-half"></i>
            Temperature: ${data.main.temp} °C
        </p>

        <p>
            <i class="fas fa-cloud"></i>
            Condition: ${data.weather[0].main}
        </p>

        <p>
            <i class="fas fa-droplet"></i>
            Humidity: ${data.main.humidity}%
        </p>

        <p>
            <i class="fas fa-wind"></i>
            Wind Speed: ${data.wind.speed} m/s
        </p>

    </div>
`;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
        "Error fetching weather data";

    }
}
const MOVIE_API_KEY = "f98207a5";

const movieBtn = document.getElementById("movieBtn");

movieBtn.addEventListener("click", searchMovie);

async function searchMovie() {

    const movieName =
document.getElementById("movieInput").value.trim();

movieResult.innerHTML = "<p>Loading movie...</p>";

    const url =
    `https://www.omdbapi.com/?apikey=${MOVIE_API_KEY}&t=${encodeURIComponent(movieName)}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if(data.Response === "False"){

            document.getElementById("movieResult")
            .innerHTML = "Movie Not Found";

            return;
        }

        document.getElementById("movieResult")
        .innerHTML = `
            ${data.Poster !== "N/A"
 ? `<img src="${data.Poster}" width="200">`
 : `<p>No Poster Available</p>`}
            <h2>${data.Title}</h2>
            <p>Year: ${data.Year}</p>
            <p>Rating: ${data.imdbRating}</p>
            <p>Released: ${data.Released}</p>
        `;

    } catch(error){

        document.getElementById("movieResult")
        .innerHTML = "Error fetching movie data";

    }
}

document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        document.getElementById("searchBtn").click();
    }
});

document.getElementById("movieInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        document.getElementById("movieBtn").click();
    }
});