import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "64967e7ca032f62b11e7c915b58e60cd";

  const fetchWeather = async () => {
    if (!city) {
      setError("Enter a city name");
      return;
    }

    try {
      setError("");
      setWeather(null);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError("City not found");
      }
    } catch {
      setError("Unable to fetch weather");
    }
  };

  const getIcon = () => {
    if (!weather) return "";
    return `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Go</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-data">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img src={getIcon()} className="icon" alt="weather" />

            <div className="info">
              <div className="row">
                <span>Temperature</span>
                <strong>{weather.main.temp} °C</strong>
              </div>

              <div className="row">
                <span>Condition</span>
                <strong>{weather.weather[0].description}</strong>
              </div>

              <div className="row">
                <span>Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>

              <div className="row">
                <span>Wind</span>
                <strong>{weather.wind.speed} m/s</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
