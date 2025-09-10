import React from "react";

const WeatherCard = ({ data }) => {
  const time = new Date(data.dt_txt).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const temp = Math.round(data.main.temp);
  const estado = data.weather[0].description;
  const icon = data.weather[0].icon;

  return (
    <>
      <p>{time}</p>
      <img src={`https://openweathermap.org/img/wn/${icon}.png`} alt={estado} />
      <p>{temp}°C</p>
      <p>{estado}</p>

      </>
  );
};

export default WeatherCard;
