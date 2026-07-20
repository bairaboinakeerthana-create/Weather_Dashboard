async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if(city===""){
        alert("Please enter city name");
        return;
    }

    try{

        // Get City Coordinates
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        const geoData = await geoResponse.json();

        if(!geoData.results){
            document.getElementById("weatherResult").innerHTML="City not found";
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;
        const country = geoData.results[0].country;

        // Get Weather
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);

        const weatherData = await weatherResponse.json();

        document.getElementById("weatherResult").innerHTML = `
<h2>${cityName}, ${country}</h2>
<p>🌡 Temperature : ${weatherData.current.temperature_2m} °C</p>
<p>💧 Humidity : ${weatherData.current.relative_humidity_2m}%</p>
<p>💨 Wind Speed : ${weatherData.current.wind_speed_10m} km/h</p>
<p>📍 Live Weather Data</p>
`;

    }

    catch(error){

        document.getElementById("weatherResult").innerHTML="Something went wrong.";

    }

}
document.getElementById("cityInput").addEventListener("keypress", function(event){
    if(event.key==="Enter"){
        getWeather();
    }
});
function updateTime(){
    document.getElementById("dateTime").innerHTML =
    new Date().toLocaleString();
}

updateTime();
setInterval(updateTime,1000);