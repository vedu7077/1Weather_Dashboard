// import axios from "axios";

// const API_KEY = "72fed6c3c5744a769b9181820262903";

// export const getWeather = (city) => {
//   return axios.get(
//     `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
//   );
// };

// export const getForecast = (city) => {
//   return axios.get(
//     `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`
//   );
// };


import axios from "axios";

const API_KEY = "72fed6c3c5744a769b9181820262903";

const apiClient = axios.create({
  baseURL: "https://api.weatherapi.com/v1",
  params: {
    key: API_KEY,
  },
});

export const getWeather = (city) => apiClient.get("/current.json", { params: { q: city } });
export const getForecast = (city) => apiClient.get("/forecast.json", { params: { q: city, days: 7 } });