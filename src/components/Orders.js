//import React from "react";
import { Link } from "react-router-dom";
import React, { useContext } from "react";
import { GeneralContext } from "./GeneralContext";
//import "./Orders.css";

const Orders = () => {
  const { orders } = useContext(GeneralContext);

  // Filter today's orders
  const today = new Date().toISOString().slice(0, 10);
  const todaysOrders = orders.filter((o) => o.time?.startsWith(today));

  return (
    <div className="orders-container">
      <h3>Today's Orders ({todaysOrders.length})</h3>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Instrument</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Mode</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {todaysOrders.map((order, index) => (
            <tr key={index}>
              <td>{order.name}</td>
              <td>{order.qty}</td>
              <td>₹{Number(order.price).toFixed(2)}</td>
              <td className={order.mode.toLowerCase()}>{order.mode}</td>
              <td className="time">
                {new Date(order.time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;