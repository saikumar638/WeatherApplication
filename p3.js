const apiKey = "026186ff8fb19b09736ba79c8dfd80e6";

async function getWeather() {

    const city = document.getElementById("city").value.trim();
   
    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log("API Response:", data);
        console.log("Status:", response.status);

        if (!response.ok) {
            alert(data.message);
            return;
        }

        document.getElementById("cityName").innerText = data.name;

        document.getElementById("temperature").innerText = data.main.temp + " °C";

        document.getElementById("description").innerText = data.weather[0].description;

        document.getElementById("humidity").innerText = data.main.humidity;

        document.getElementById("wind").innerText = data.wind.speed;
         await getForecast(city);

            let iconcode=data.weather[0].icon;
            let iconurl=`http://openweathermap.org/img/wn/${iconcode}@2x.png`

         let img=document.getElementById("weatherIcon");
         img.src=iconurl;
         img.style.display="block";

    }
    catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}
async function getForecast(city) {
    let r="026186ff8fb19b09736ba79c8dfd80e6";

    const url =
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${r}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        // Store one forecast for each day
        const dailyForecast = {};

        data.list.forEach(item => {

            const date = item.dt_txt.split(" ")[0];
            const hour = Number(item.dt_txt.split(" ")[1].substring(0, 2));

            const distance = Math.abs(hour - 12);

            if (
                !dailyForecast[date] ||
                distance < dailyForecast[date].distance
            ) {
                dailyForecast[date] = {
                    item: item,
                    distance: distance
                };
            }
        });

        const forecastDiv = document.getElementById("forecast");

        forecastDiv.innerHTML = "";

        Object.keys(dailyForecast).slice(0, 5).forEach(date => {

            const item = dailyForecast[date].item;

            const day = new Date(date + "T00:00:00")
                .toLocaleDateString("en-US", {
                    weekday: "short"
                });

            const temperature = item.main.temp;

            const condition = item.weather[0].description;

            const icon = item.weather[0].icon;

            forecastDiv.innerHTML += `
                <div class="forecast-card">

                    <h3>${day}</h3>

                    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">

                    <h3>${temperature.toFixed(1)}°C</h3>

                    <p>${condition}</p>

                </div>
            `;
        });

    }
    catch (error) {
        console.log("Forecast Error:", error);

        document.getElementById("forecast").innerText =
            "Unable to load forecast: " + error.message;
    }
}