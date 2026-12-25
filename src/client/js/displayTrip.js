import { escapeHtml } from './escapeHtml';
import { exportTripToPDF } from './exportTripToPDF';
import { printTrip } from './printTrip';
import { removeFromStorage } from './removeTripFromLocalStorage';


export function displayTrip(tripData) {
    const tripDiv = document.createElement('div');
    tripDiv.classList.add('results-container');
    
    const today = new Date();
    const tripEndDate = new Date(tripData.formattedEndDate);
    const isExpired = tripEndDate < today; 

    if (isExpired) {
        tripDiv.classList.add('expired-trip'); 
    }

    const cityImage = document.createElement('img');
    cityImage.classList.add('trip-image');
    cityImage.style.maxWidth = '200px';
    cityImage.style.height = 'auto';
    cityImage.style.display = 'none';
    const buttonContainer = document.createElement('div');
    buttonContainer.style.display = 'flex';
    buttonContainer.style.justifyContent = 'space-between';
    buttonContainer.style.gap = '15px'; // المسافة بين الأزرار
    buttonContainer.style.marginTop = '10px'; // المسافة من الأعلى
    
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete-btn');
    deleteButton.addEventListener('click', () => {
        tripDiv.remove();
        removeFromStorage(tripData);
    });
    
    const printButton = document.createElement('button');
    printButton.textContent = 'Print';
    printButton.classList.add('print-btn');
    printButton.addEventListener('click', () => {
        printTrip(tripData);
    });
    
    const pdfButton = document.createElement('button');
    pdfButton.textContent = 'Export to PDF';
    pdfButton.classList.add('pdf-btn');
    pdfButton.addEventListener('click', () => {
        exportTripToPDF(tripData);
    });
    
    // إضافة الأزرار إلى الحاوية
    buttonContainer.appendChild(deleteButton);
    buttonContainer.appendChild(printButton);
    buttonContainer.appendChild(pdfButton);
    
    // إضافة الحاوية إلى الـ div الخاص بالرحلة
    tripDiv.appendChild(buttonContainer);
    

    tripDiv.innerHTML = `
        <p>Place: ${escapeHtml(tripData.place)}</p>
        <p>Country: ${escapeHtml(tripData.country)}</p>
        <p>Latitude: ${escapeHtml(tripData.lat)}</p>
        <p>Longitude: ${escapeHtml(tripData.lng)}</p>
        <p>Country Code: ${escapeHtml(tripData.countryCode)}</p>
        <p>Date of Travel: ${escapeHtml(tripData.date)}</p>
        <p>End of Trip: ${escapeHtml(tripData.formattedEndDate)}</p>
        <p>Trip Duration: ${escapeHtml(tripData.tripDays)} days</p>
        <hr>
        <h4>To do List</h4>
        <ul>${(tripData.todoList && tripData.todoList.length > 0) ? tripData.todoList.map(item => `<li>${escapeHtml(item)}</li>`).join('') : '<li>No items</li>'}</ul>
        <h4>Packing List</h4>
        <ul>${(tripData.packingList && tripData.packingList.length > 0) ? tripData.packingList.map(item => `<li>${escapeHtml(item)}</li>`).join('') : '<li>No items</li>'}</ul>
        <h4>Weather Forecast</h4>
        <ul>${tripData.weatherData ? tripData.weatherData.map(forecast => `
            <li>${new Date(forecast.dt * 1000).toLocaleDateString()}: ${escapeHtml(forecast.main.temp)}°C, ${escapeHtml(forecast.weather[0].description)}</li>
        `).join('') : '<li>No weather data available</li>'}</ul>
    `;

    tripDiv.prepend(cityImage);
    tripDiv.appendChild(printButton);
    tripDiv.appendChild(pdfButton);
    tripDiv.appendChild(deleteButton);
    document.getElementById('results').appendChild(tripDiv);

    fetch("http://localhost:8082/city-image", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ q: tripData.place })  
    })  
    .then(response => response.json())
    .then(data => {
        if (data.hits.length > 0) {
            cityImage.src = data.hits[0].webformatURL;
            cityImage.style.display = 'block';
            tripData.cityImageUrl = data.hits[0].webformatURL; 
        }
    })
    .catch(error => console.error('Error fetching image:', error));
}
