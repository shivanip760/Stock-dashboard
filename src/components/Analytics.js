import React from "react";
//import "./Analytics.css";

const analyticsData = [
  { sector: "IT", gain: "+8.2%", trend: "Bullish", topStock: "Infosys" },
  { sector: "Pharma", gain: "-5.2%", trend: "Bearish", topStock: "Sun Pharma" },
  { sector: "Auto", gain: "+3.1%", trend: "Neutral", topStock: "Tata Motors" },
];

const Analytics = () => {
  return (
    <div className="analytics-container">
      <h3>📊 Market Analytics</h3>
      <table className="analytics-table">
        <thead>
          <tr>
            <th>Sector</th>
            <th>Gain/Loss</th>
            <th>Trend</th>
            <th>Top Stock</th>
          </tr>
        </thead>
        <tbody>
          {analyticsData.map((item, index) => (
            <tr key={index}>
              <td>{item.sector}</td>
              <td>{item.gain}</td>
              <td>{item.trend}</td>
              <td>{item.topStock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Analytics;