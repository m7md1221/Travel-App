
import { getWeatherForecast } from './getWeatherForecast';
import { loadFromStorage } from './loadTripsFromLocalStorage';

loadFromStorage();
const resultsElement = document.getElementById('results1');
if (resultsElement) {
    resultsElement.style.display = "none";
}

export function handleSubmit(event) {
    event.preventDefault();

    let formText = document.getElementById('destination').value;
    let date = document.getElementById('date').value;
    let tripDays = parseInt(document.getElementById('tripDays').value, 10);
    let todoList = document.getElementById('todoList').value.split('\n'); 
    let packingList = document.getElementById('packingList').value.split('\n'); 
    let parsedDate = new Date(date);

    if (formText === ''||isNaN(parsedDate.getTime())) {
        document.getElementById('results1').innerHTML = `<p style="color: red;">Please enter some text for analysis</p>`;
        document.getElementById('results1').style.display = "block";
        return;
    }


    let travelEndDate = new Date(date);
    travelEndDate.setDate(travelEndDate.getDate() + tripDays);
    let formattedEndDate = travelEndDate.toISOString().split('T')[0];


    if (document.getElementById('results1').innerHTML.trim() == `<p style="color: red;">Please enter some text for analysis</p>`) {
        document.getElementById('results1').innerHTML = "";
        document.getElementById('results1').style.display = "none";
    }


    fetch("http://localhost:8082/geonames", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: formText })
    })
    .then(res => res.json())
    .then(function(res) {
        if (res.geonames && res.geonames.length > 0) {
            const location = res.geonames[0];

            let tripData = {
                place: location.name,
                country: location.countryName,
                lat: location.lat,
                lng: location.lng,
                countryCode: location.countryCode,
                date,
                formattedEndDate,
                tripDays,
                cityImageUrl: "", 
                todoList, 
                packingList, 
                weatherData: null 
            };
            getWeatherForecast(location.lat, location.lng, tripData);

        } else {
            document.getElementById('results').innerHTML = `<p style="color: red;">No results found.</p>`;
        }
    })
    .catch((error) => {
        document.getElementById('results').innerHTML = `<p style="color: red;">Error connecting to GeoNames: ${error.message}</p>`;
        console.log("Error: ", error);
    });
}
