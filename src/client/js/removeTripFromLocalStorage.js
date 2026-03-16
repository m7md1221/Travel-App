
export function removeFromStorage(tripData) {
    let trips = JSON.parse(localStorage.getItem('trips')) || [];
    trips = trips.filter(trip => trip.place !== tripData.place || trip.date !== tripData.date);
    localStorage.setItem('trips', JSON.stringify(trips));
}
