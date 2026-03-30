import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import { fetchWeather } from "../redux/weatherSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { data: weather, status, error } = useSelector((state) => state.weather);

  const handleSearch = (city) => {
    dispatch(fetchWeather(city));
  };

  const styles = {
    header: { textAlign: "center", padding: "40px 0" },
    title: { fontSize: "2.5rem", fontWeight: "800", color: "var(--text-dark)", marginBottom: "10px" },
    subtitle: { color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "30px" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "25px",
      marginTop: "20px"
    },
    statusMessage: { textAlign: "center", color: "var(--text-muted)", marginTop: "50px", fontSize: "1.1rem" }
  };

  return (
    <div className="container">
      <header style={styles.header}>
        <h1 style={styles.title}>Weather <span style={{color: "var(--primary-blue)"}}>Hub</span></h1>
        <p style={styles.subtitle}>Search and manage weather for your favorite cities</p>
        <SearchBar onSearch={handleSearch} />
      </header>

      {status === "loading" && <p style={styles.statusMessage}>Fetching weather data...</p>}
      {status === "failed" && <p style={{...styles.statusMessage, color: "red"}}>Error: {error}</p>}

      <div style={styles.grid}>
        {weather.map((w) => (
          <WeatherCard key={`${w.location.name}-${w.location.region}`} data={w} />
        ))}
      </div>

      {weather.length === 0 && status === "idle" && (
        <div style={styles.statusMessage}>
          <img src="https://cdn-icons-png.flaticon.com/512/4064/4064269.png" alt="search" style={{width: '100px', opacity: 0.5}} />
          <p style={{marginTop: '20px'}}>No cities added yet. Start by searching above!</p>
        </div>
      )}
    </div>
  );
}