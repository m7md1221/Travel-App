const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const axios = require('axios');
let server;

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
const PORT = process.env.PORT || 8082;
app.use(express.json());
app.use(express.static('dist'));
app.use(express.static(path.join(__dirname, 'client'))); // تقديم الملفات الثابتة

console.log('PORT:', PORT);
console.log('GEONAMES_USERNAME:', process.env.GEONAMES_USERNAME);
console.log('WEATHER_API_KEY:', process.env.OPENWEATHER_API_KEY);
console.log('PIXABAY_API_KEY:', process.env.PIXABAY_API_KEY);
module.exports = { app, server };

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// استعلام بيانات GeoNames
app.post('/geonames', async (req, res) => {
    const { q } = req.body;
    if (!q) return res.status(400).json({ error: 'Query parameter is required' });
    
    try {
        const response = await axios.get(`http://api.geonames.org/searchJSON`, {
            params: {
                username: process.env.GEONAMES_USERNAME,
                q,
                maxRows: 1
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching data from GeoNames:', error);
        res.status(500).json({ error: 'Error fetching data from GeoNames' });
    }
});

// استعلام بيانات الطقس
app.post('/weather', async (req, res) => {
    const { lat, lon } = req.body;
    if (!lat || !lon) return res.status(400).json({ error: 'Latitude and longitude are required' });
    
    try {
        const response = await axios.get(`http://api.openweathermap.org/data/2.5/forecast`, {
            params: {
                lat,
                lon,
                cnt: 30,
                appid: process.env.OPENWEATHER_API_KEY,
                units: 'metric'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        res.status(500).json({ error: 'Error fetching weather data' });
    }
});

// استعلام صور المدن
app.post('/city-image', async (req, res) => {
    const { q } = req.body;
    if (!q) return res.status(400).json({ error: 'Query parameter is required' });
    
    try {
        const response = await axios.get(`https://pixabay.com/api/`, {
            params: {
                key: process.env.PIXABAY_API_KEY,
                q,
                image_type: 'photo',
                orientation: 'horizontal'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching city image:', error);
        res.status(500).json({ error: 'Error fetching city image' });
    }
});

if (require.main === module) {
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
}