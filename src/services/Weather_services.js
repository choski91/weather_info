export const fetchWeather = async (query) => {
  try {
    const API_KEY = import.meta.env.VITE_API_KEY; 
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${query}&units=metric&lang=es&appid=${API_KEY}`
    );

    const data = await response.json();

    if (data.cod !== "200") {
      alert("Ciudad no encontrada");
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error al obtener el clima:", error);
    return null;
  }
};