export function cleanStorage() {
    let trips = JSON.parse(localStorage.getItem('trips')) || [];
    let validTrips = trips.filter(trip => trip && trip.place); // إزالة القيم غير الصالحة
    localStorage.setItem('trips', JSON.stringify(validTrips));
}