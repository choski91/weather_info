import React, { useState, useEffect } from "react";
import WeatherCard from "./WeatherCard";
import { fetchWeather } from "../../../services/weather_services";
// import { v4 as uuidv4 } from "uuid";


const WeatherList = () => {
  const [city, setCity] = useState("Madrid"); // ciudad por defecto
  const [forecast, setForecast] = useState([]); // pronóstico extendido
  const [input, setInput] = useState("");

  useEffect(() => {
    async function getData() {
      const data = await fetchWeather(city);
      if (data) {
        setForecast(data.list); // en OpenWeather, los datos están en .list
      } else {
        setForecast([]); // si no hay resultados se limpia
      }
    }

    getData();
  }, [city]); // se ejecuta al inicio y cada vez que cambia city

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setCity(input.trim());
      setInput(""); // limpiar input
    }
  };

return (
    <section>
      {/* Formulario */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      <h2>Ciudad: {city}</h2>

      <div>
        {forecast.length > 0 ? (
          forecast.map((item) => (
            <WeatherCard key={item.dt} data={item} />
          ))
        ) : (
          <p></p>
        )}
      </div>
    </section>
  );
};

export default WeatherList;