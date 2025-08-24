const apikey = "e27de18d8253c11eb1ca847525d8fe02";  
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBtn = document.querySelector(".search button"); 
const searchBox = document.querySelector(".search input"); 
const weatherIcon = document.querySelector(".weather-icon"); 

async function checkWeather(city) { 
    const response = await fetch(`${apiUrl}${city}&appid=${apikey}`); 

    if (response.status === 404) { 
        document.querySelector(".error").style.display = "block"; 
        document.querySelector(".weather").style.display = "none"; 
    } else { 
        const data = await response.json(); 
        console.log(data); 

        document.querySelector(".city").innerHTML = data.name; 
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C"; 
        document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h"; 
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%"; 

        // Update weather icon based on condition
        if (data.weather[0].main === "Clouds") { 
            weatherIcon.src = "clouds.png"; 
        } else if (data.weather[0].main === "Clear") { 
            weatherIcon.src = "clear.png"; 
        } else if (data.weather[0].main === "Rain") { 
            weatherIcon.src = "rain.png"; 
        } else if (data.weather[0].main === "Drizzle") { 
            weatherIcon.src = "drizzle.png"; 
        } else if (data.weather[0].main === "Mist") { 
            weatherIcon.src = "mist.png"; 
        }  

        document.querySelector(".error").style.display = "none"; 
        document.querySelector(".weather").style.display = "block"; 
    } 
} 

// Search on button click
searchBtn.addEventListener("click", () => { 
    checkWeather(searchBox.value); 
}); 

// Also search when pressing Enter
searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
