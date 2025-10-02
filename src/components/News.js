import React from "react";
//import "./News.css";

const newsItems = [
  {
    title: "Nifty drops 672 points amid US visa tariffs",
    source: "MSN",
    link: "https://www.msn.com/en-in/money/markets/stock-market-today-trade-setup-for-nifty-50-india-us-trade-deal-to-trump-tariffs-8-stocks-to-buy-or-sell/ar-AA1NtGv7",
  },
  {
    title: "Stock market closed today for Gandhi Jayanti & Dussehra",
    source: "Indian Express",
    link: "https://indianexpress.com/article/india/gandhi-jayanti-dussehra-2025-stock-market-holiday-nse-bse-open-or-closed-10283166/",
  },
];

const News = () => {
  return (
    <div className="news-container">
      <h3>📰 Market News</h3>
      <ul className="news-list">
        {newsItems.map((item, index) => (
          <li key={index}>
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              {item.title} <span>({item.source})</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default News;