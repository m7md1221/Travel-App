import { saveToStorage } from './saveTripToLocalStorage';
import { displayTrips } from './displayTrips';

export function getWeatherForecast(lat, lng, tripData) {
    fetch("http://localhost:8082/weather", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( { lat: lat, lon: lng } )
    })
    .then(res => res.json())
    .then(data => {
        if (data.list) {
            let filteredWeather = [];
            let addedDates = new Set();
            
            data.list.forEach(entry => {
                let date = entry.dt_txt.split(' ')[0];
                if (!addedDates.has(date)) {
                    filteredWeather.push(entry);
                    addedDates.add(date);
                }
            });
            
            tripData.weatherData = filteredWeather
            saveToStorage(tripData); 
            displayTrips(); 
            
        } else {
            console.error("No weather data found");
        }
    })
    .catch((error) => {
        console.error("Error fetching weather forecast:", error);
    });
}
