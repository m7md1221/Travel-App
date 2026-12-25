# Travel App

A trip planner. You enter a city, a date and a number of days, and the app shows where it is, the weather forecast and a photo. You can add a to-do list and a packing list to each trip.

This is coursework, built on Udacity's webpack and Express starter project.

![A saved trip, running locally with invented data and a stand-in picture](docs/trip.png)

## Features

- Finds the city through GeoNames
- Weather forecast from OpenWeather and a city photo from Pixabay
- To-do list and packing list for each trip
- Trips are saved in the browser, sorted by date, with past trips marked
- Print a trip, export it to PDF, or delete it
- A service worker in the production build

## Stack

Express, webpack, Babel, Sass, Workbox, Jest

## Run it

You need Node.js 22 and free accounts at [GeoNames](https://www.geonames.org/login), [OpenWeather](https://openweathermap.org/api) and [Pixabay](https://pixabay.com/api/docs/).

```bash
git clone https://github.com/m7md1221/Travel-App.git
cd Travel-App
npm install
```

Copy `.env.example` to `.env` and fill in your GeoNames username and the two API keys. Then build the page and start the server:

```bash
npm run build-prod
npm start
```

Open http://localhost:8082.

## Tests

```bash
npm test
```

Build the page first. The weather test calls OpenWeather, so it fails without a real key in `.env`.

## Structure

```text
src/server/index.js   Express server; keeps the API keys away from the browser
src/client/js/        Form, trips, printing and PDF export
src/client/styles/    Sass files
src/client/views/     The page
test/                 Jest tests
```

## Not finished yet

- The forecast covers about four days from today, not the dates of the trip.
- The page always calls `localhost:8082`, so it works only on your own computer.

## Credits

The project starts from Udacity's webpack and Express starter. Its first commits (2019 to 2021) are by alyssamhope, Sarai, berkeleycole, Deepanshu Prajapati, SudKul and ronny-udacity.
