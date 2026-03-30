
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export default function Charts({ data }) {
  const chartData = data.forecast.forecastday.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-US", { weekday: 'short', day: 'numeric' }),
    temp: d.day.avgtemp_c,
  }));

  const styles = {
    container: { backgroundColor: "var(--card-bg)", padding: "20px", borderRadius: "16px", boxShadow: "var(--shadow-md)", marginTop: "20px" },
    title: { textAlign: "center", color: "var(--text-muted)", marginBottom: "15px", fontWeight: "600" }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>7-Day Temperature Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748b" }} tickLine={false} axisLine={false} />
          <YAxis unit="°C" tick={{ fontSize: 12, fill: "#64748b" }} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            labelStyle={{fontWeight: 'bold', color: 'var(--text-dark)'}}
          />
          <Line 
            type="monotone" 
            dataKey="temp" 
            stroke="var(--primary-blue)" 
            strokeWidth={3}
            dot={{ r: 5, strokeWidth: 3, fill: 'white' }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}