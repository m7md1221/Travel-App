import { displayTrip } from './displayTrip';

export function displayTrips() {
    let trips = JSON.parse(localStorage.getItem('trips')) || [];
    trips.sort((a, b) => {
        let aEndDate = new Date(a.formattedEndDate);
        let bEndDate = new Date(b.formattedEndDate);
        return bEndDate - aEndDate; 
    });

    document.getElementById('results').innerHTML = "";

    trips.forEach(trip => displayTrip(trip));
}
