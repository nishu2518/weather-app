async function getWeather() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Enter city name");
        return;
    }

    let apiKey = "OpenWeatherMap API key";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();

    if (data.cod == "404") {
        document.getElementById("result").innerHTML = "City not found!";
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} km/h</p>
    `;
}
