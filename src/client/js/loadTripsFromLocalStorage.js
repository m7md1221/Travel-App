import { displayTrips } from './displayTrips';
import {cleanStorage} from './cleanLocalStorage';

export function loadFromStorage() {
    cleanStorage();

    let trips = JSON.parse(localStorage.getItem('trips')) || [];
    
    trips.forEach(trip => {
        if (trip && trip.place) {  
            displayTrips();
        } else {
            console.error("Invalid trip data:", trip);
        }
    });
}