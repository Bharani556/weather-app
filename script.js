const apiKey = "7715cd06ab54d1fb0eac765ac3daa9a8"; //  API key 

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// API URL (metric = Celsius)
const url = (city) =>
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

async function getWeatherByLocation(city) {
    try {
        const resp = await fetch(url(city), { mode: "cors" });
        const respData = await resp.json();

        if (resp.ok) {
            addWeatherToPage(respData);
        } else {
            main.innerHTML = `<p>${respData.message}</p>`;
        }
    } catch (err) {
        main.innerHTML = `<p>Unable to fetch weather data</p>`;
        console.error(err);
    }
}

function addWeatherToPage(data) {
    const temp = Math.round(data.main.temp); 

    const weather = document.createElement('div');
    weather.classList.add('weather');

    weather.innerHTML = `
        <h2>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" /> 
            ${temp}°C 
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        </h2>
        <small>${data.weather[0].main}</small>
    `;

    main.innerHTML = "";
    main.appendChild(weather);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = search.value.trim();
    if (city) {
        getWeatherByLocation(city);
    }
});
