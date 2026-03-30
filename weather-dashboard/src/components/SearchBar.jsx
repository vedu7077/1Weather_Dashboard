import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city);
    setCity(""); 
  };

  const styles = {
    form: { display: "flex", gap: "10px", marginBottom: "30px", justifyContent: "center" },
    input: {
      padding: "12px 20px",
      borderRadius: "50px", 
      border: "1px solid #e2e8f0",
      width: "100%",
      maxWidth: "400px",
      fontSize: "1rem",
      boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
    },
    button: {
      padding: "12px 24px",
      backgroundColor: "var(--primary-blue)",
      color: "white",
      border: "none",
      borderRadius: "50px",
      cursor: "pointer",
      fontWeight: "600",
      transition: "background-color 0.2s",
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Search city (e.g., Mumbai)..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>Search</button>
    </form>
  );
}