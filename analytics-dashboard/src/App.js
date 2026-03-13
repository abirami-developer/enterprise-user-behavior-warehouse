import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/kpis")
      .then(response => {
        setKpis(response.data);
      })
      .catch(error => {
        console.error("Error fetching KPIs:", error);
      });
  }, []);

  if (!kpis) return <h2>Loading KPIs...</h2>;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Enterprise Analytics Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <div style={cardStyle}>
          <h3>Total Users</h3>
          <h2>{kpis.total_users}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Total Sessions</h3>
          <h2>{kpis.total_sessions}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Total Orders</h3>
          <h2>{kpis.total_orders}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Conversion Rate</h3>
          <h2>{kpis.conversion_rate}%</h2>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  backgroundColor: "#f4f4f4",
  width: "200px",
  textAlign: "center",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
};

export default App;