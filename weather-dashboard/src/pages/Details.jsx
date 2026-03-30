
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Charts from "../components/Charts";
import { getForecast } from "../services/api";

export default function Details() {
  const { city } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getForecast(city)
      .then((res) => setData(res.data))
      .catch(() => setError("Could not load forecast data."));
  }, [city]);

  const styles = {
    backLink: { textDecoration: "none", color: "var(--primary-blue)", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "5px", marginBottom: "20px" },
    header: { backgroundColor: "var(--card-bg)", padding: "30px", borderRadius: "16px", boxShadow: "var(--shadow-md)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" },
    cityName: { fontSize: "2rem", fontWeight: "800" },
    country: { color: "var(--text-muted)", fontSize: "1rem" },
    currentTemp: { fontSize: "3.5rem", fontWeight: "800", color: "var(--primary-blue)" },
    statusMessage: { textAlign: "center", padding: "100px", color: "var(--text-muted)", fontSize: "1.2rem" }
  };

  if (error) return <div style={styles.statusMessage}>{error} <br/> <Link to="/">Go Back</Link></div>;
  if (!data) return <div style={styles.statusMessage}>Loading 7-day forecast...</div>;

  return (
    <div className="container">
      <Link to="/" style={styles.backLink}>
        ← Back to Dashboard
      </Link>

      <header style={styles.header}>
        <div>
          <h1 style={styles.cityName}>{data.location.name}</h1>
          <p style={styles.country}>{data.location.region}, {data.location.country}</p>
          <p style={{marginTop: '10px', textTransform: 'capitalize'}}>{data.current.condition.text}</p>
        </div>
        <div style={{textAlign: 'right'}}>
          <p style={styles.currentTemp}>{Math.round(data.current.temp_c)}°C</p>
          <p>Feels like: {Math.round(data.current.feelslike_c)}°C</p>
        </div>
      </header>

      <Charts data={data} />
    </div>
  );
}