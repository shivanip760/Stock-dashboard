import React from "react";
import { Link } from "react-router-dom";
//import "./Apps.css";

const Apps = () => {
  const apps = [
    {
      name: "Holdings",
      description: "View your current stock positions and performance.",
      route: "/holdings",
      icon: "📊",
    },
    {
      name: "Orders",
      description: "Track your buy/sell actions made today.",
      route: "/orders",
      icon: "📝",
    },
    {
      name: "Analytics",
      description: "Visualize trends, gains, and portfolio health.",
      route: "/analytics",
      icon: "📈",
    },
    {
      name: "News",
      description: "Stay updated with market and stock-specific news.",
      route: "/news",
      icon: "📰",
    },
  ];

  return (
    <div className="apps-container">
      <h2>📦 Stocking Dashboard Apps</h2>
      <div className="apps-grid">
        {apps.map((app, index) => (
          <Link to={app.route} key={index} className="app-card">
            <div className="app-icon">{app.icon}</div>
            <div className="app-info">
              <h4>{app.name}</h4>
              <p>{app.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Apps;