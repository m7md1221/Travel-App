import { escapeHtml } from './escapeHtml';


export function printTrip(tripData) {
    let printWindow = window.open('', '', 'width=600,height=600');
    printWindow.document.write(`
     <html>
    <head>
        <title>Trip Details</title>
        <style>
            @media print {
                body {
                    font-family: 'Arial', sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: #fff;
                    color: #333;
                }

                h2 {
                    color: #2c3e50;
                    text-align: center;
                    font-size: 2.5rem;
                    margin-bottom: 20px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .trip-details {
                    background-color: #fff;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: none;
                    margin: 20px auto;
                    width: 90%;
                    max-width: 900px;
                    transition: transform 0.3s ease;
                    border-left: 5px solid #2980b9;
                    border-top: 5px solid #2980b9;
                }

                .trip-details:hover {
                    transform: scale(1.02);
                }

                .trip-details p {
                    font-size: 18px;
                    line-height: 1.6;
                    margin-bottom: 12px;
                }

                .trip-details p strong {
                    color: #2980b9;
                    font-weight: bold;
                }

                .trip-image {
                    max-width: 100%;
                    height: auto;
                    border-radius: 8px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
                    margin-top: 20px;
                    transition: transform 0.3s ease;
                }

                .trip-image:hover {
                    transform: scale(1.05);
                }

                h4 {
                    margin-top: 20px;
                    font-size: 1.6rem;
                    color: #2980b9;
                    border-bottom: 2px solid #2980b9;
                    padding-bottom: 5px;
                    text-align: center;
                    margin-bottom: 15px;
                }

                ul {
                    list-style-type: none;
                    padding: 0;
                    margin: 0;
                }

                ul li {
                    background-color: #f9f9f9;
                    padding: 12px;
                    margin: 5px 0;
                    border-radius: 5px;
                    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                    font-size: 16px;
                    transition: background-color 0.3s ease;
                }

                ul li:hover {
                    background-color: #e0f7fa;
                }

                .todo-list, .packing-list, .weather-forecast {
                    margin-top: 20px;
                }

                .todo-list ul, .packing-list ul, .weather-forecast ul {
                    padding-left: 20px;
                }

                .button-container {
                    display: flex;
                    justify-content: center;
                    gap: 15px;
                    margin-top: 30px;
                }

                button {
                    padding: 12px 18px;
                    font-size: 16px;
                    border-radius: 8px;
                    cursor: pointer;
                    background-color: #2980b9;
                    color: white;
                    border: none;
                    transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
                }

                button:hover {
                    background-color: #1f6f8b;
                    transform: scale(1.05);
                }

                button:active {
                    transform: scale(0.98);
                }

                .button-container button.print-btn {
                    background-color: #f39c12;
                }

                .button-container button.print-btn:hover {
                    background-color: #e67e22;
                }

                .button-container button.pdf-btn {
                    background-color: #27ae60;
                }

                .button-container button.pdf-btn:hover {
                    background-color: #2ecc71;
                }

            }

            /* إضافة تصميم لعرض الصفحة على الشاشة */
            body {
                font-family: 'Arial', sans-serif;
                margin: 20px;
                padding: 10px;
                background-color: #f4f6f9;
                color: #333;
            }

            h2 {
                color: #2c3e50;
                text-align: center;
                font-size: 2rem;
                margin-bottom: 20px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .trip-details {
                background-color: #fff;
                padding: 20px;
                border-radius: 10px;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                margin-top: 20px;
                max-width: 900px;
                margin-left: auto;
                margin-right: auto;
                border-left: 5px solid #2980b9;
                border-top: 5px solid #2980b9;
            }

            .trip-details p {
                font-size: 16px;
                line-height: 1.6;
                margin-bottom: 10px;
            }

            .trip-details p strong {
                color: #2980b9;
                font-weight: bold;
            }

            .trip-image {
                max-width: 100%;
                height: auto;
                border-radius: 8px;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
                margin-top: 20px;
                transition: transform 0.3s ease;
            }

            .trip-image:hover {
                transform: scale(1.05);
            }

            h4 {
                margin-top: 20px;
                font-size: 1.4rem;
                color: #2980b9;
                border-bottom: 2px solid #2980b9;
                padding-bottom: 5px;
            }

            ul {
                list-style-type: none;
                padding: 0;
            }

            ul li {
                background-color: #f9f9f9;
                padding: 10px;
                margin: 5px 0;
                border-radius: 5px;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                font-size: 16px;
                transition: background-color 0.3s ease;
            }

            ul li:hover {
                background-color: #e0f7fa;
            }

            .todo-list, .packing-list, .weather-forecast {
                margin-top: 20px;
            }

            
        </style>
    </head>
    <body>
        <h2>Trip Details</h2>
        <img src="${escapeHtml(tripData.cityImageUrl)}" class="trip-image" />
        <div class="trip-details">
            <p><strong>Place:</strong> ${escapeHtml(tripData.place)}</p>
            <p><strong>Country:</strong> ${escapeHtml(tripData.country)}</p>
            <p><strong>Date of Travel:</strong> ${escapeHtml(tripData.date)}</p>
            <p><strong>End of Trip:</strong> ${escapeHtml(tripData.formattedEndDate)}</p>
            <p><strong>Duration of Trip:</strong> ${escapeHtml(tripData.tripDays)} days</p>
            <p><strong>Latitude:</strong> ${escapeHtml(tripData.lat)}</p>
            <p><strong>Longitude:</strong> ${escapeHtml(tripData.lng)}</p>
            <p><strong>Country Code:</strong> ${escapeHtml(tripData.countryCode)}</p>

            <div class="todo-list">
                <h4>Todo List</h4>
                <ul>${tripData.todoList.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>

            <div class="packing-list">
                <h4>Packing List</h4>
                <ul>${tripData.packingList.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>

            <div class="weather-forecast">
                <h4>Weather Forecast</h4>
                <ul>${tripData.weatherData ? tripData.weatherData.map(forecast => `
                    <li>${new Date(forecast.dt * 1000).toLocaleDateString()}: ${escapeHtml(forecast.main.temp)}°C, ${escapeHtml(forecast.weather[0].description)}</li>
                `).join('') : '<li>No weather data available</li>'}</ul>
            </div>

        </div>
    </body>
</html>

    `);
    printWindow.document.close();
    printWindow.print();
}
