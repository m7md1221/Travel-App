export function showSection(section) {
    document.getElementById('trip-form').style.display = section === 'home' ? 'block' : 'none';
    document.getElementById('trip-results').style.display = section === 'trips' ? 'block' : 'none';
    document.getElementById('contactSection').style.display = section === 'contact' ? 'block' : 'none';
}


