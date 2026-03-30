import { Link } from "react-router-dom";

export default function WeatherCard({ data }) {
  const { name, country } = data.location;
  const { temp_c, condition } = data.current;

  const styles = {
    card: {
      backgroundColor: "var(--card-bg)",
      borderRadius: "16px",
      padding: "25px",
      textAlign: "center",
      boxShadow: "var(--shadow-md)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textDecoration: "none", 
      color: "inherit",
    },
    cityName: { fontSize: "1.5rem", fontWeight: "700", marginBottom: "4px" },
    countryName: { color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "15px" },
    icon: { width: "80px", height: "80px" },
    temp: { fontSize: "3rem", fontWeight: "800", margin: "10px 0" },
    condition: { color: "var(--text-muted)", textTransform: "capitalize", fontWeight: "500" }
  };

  return (
    <Link to={`/details/${name}`} style={styles.card} className="weather-card">
      <h2 style={styles.cityName}>{name}</h2>
      <p style={styles.countryName}>{country}</p>
      
      <img src={condition.icon} alt={condition.text} style={styles.icon} />
      
      <p style={styles.temp}>{Math.round(temp_c)}°C</p>
      <p style={styles.condition}>{condition.text}</p>
    </Link>
  );
}