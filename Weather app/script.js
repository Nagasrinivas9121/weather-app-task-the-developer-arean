const apiKey ="2e3d9959ec89701173f57acc6fe63470";
const apiurl ="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=banglore";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);

})
async function checkWeather(city){
    const response = await fetch(apiurl + "&appid=" + apiKey + "&q=" + city);
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
    if(data.checkWeather[0].main == "Clouds"){
        document.querySelector(".icon").src = "clouds.png";
    }
    else if(data.checkWeather[0].main == "Clear"){
        document.querySelector(".icon").src = "clear.png";
    }
    else if(data.checkWeather[0].main == "Rain"){
        document.querySelector(".icon").src = "rain.png";
    }
    else if(data.checkWeather[0].main == "Drizzle"){
        document.querySelector(".icon").src = "drizzle.png";
    }
    else if(data.checkWeather[0].main == "Mist"){
        document.querySelector(".icon").src = "mist.png";
    }
    document.querySelector(".weather").style.display = "block";

checkWeather();
}
