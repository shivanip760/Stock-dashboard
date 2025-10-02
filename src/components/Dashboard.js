import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";
import News from "./News";
import Analytics from "./Analytics";

const Dashboard = () => {
  return (
    <GeneralContextProvider>
    <div className="dashboard-container">
        <WatchList />
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />}/>
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </div>
    </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;