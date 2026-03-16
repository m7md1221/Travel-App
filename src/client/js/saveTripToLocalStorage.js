export function saveToStorage(tripData) {
    let trips = JSON.parse(localStorage.getItem('trips')) || [];
    trips.push(tripData);
    localStorage.setItem('trips', JSON.stringify(trips));
}