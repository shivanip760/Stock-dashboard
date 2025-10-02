import React, { useState, useEffect } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

export const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  openSellWindow: () => {},
  closeSellWindow: () => {},
  updateHoldings: () => {},
  holdings: [],
  orders: [],
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedSellUID, setSelectedSellUID] = useState("");
  const [holdings, setHoldings] = useState([]);

  // ✅ Load orders from localStorage on first render
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const handleOpenBuyWindow = (uid) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  const handleOpenSellWindow = (uid) => {
    setIsSellWindowOpen(true);
    setSelectedSellUID(uid);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedSellUID("");
  };

  const updateHoldings = (order) => {
    const qty = Number(order.qty);
    const price = Number(order.price);
    const name = order.name;
    const mode = order.mode;

    setHoldings((prev) => {
      const existing = prev.find((h) => h.name === name);

      if (mode === "BUY") {
        if (existing) {
          const newQty = existing.qty + qty;
          const newAvgPrice =
            (existing.qty * existing.avgPrice + qty * price) / newQty;

          return prev.map((h) =>
            h.name === name
              ? { ...h, qty: newQty, avgPrice: newAvgPrice, price }
              : h
          );
        } else {
          return [...prev, { name, qty, avgPrice: price, price }];
        }
      }

      if (mode === "SELL") {
        if (!existing || existing.qty < qty) {
          console.warn("Sell quantity exceeds holding");
          return prev;
        }

        const newQty = existing.qty - qty;

        return newQty > 0
          ? prev.map((h) =>
              h.name === name ? { ...h, qty: newQty, price } : h
            )
          : prev.filter((h) => h.name !== name);
      }

      return prev;
    });

    // ✅ Add order to today's list
    setOrders((prev) => [...prev, { ...order, time: new Date().toISOString() }]);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        updateHoldings,
        holdings,
        orders,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
      {isSellWindowOpen && <SellActionWindow uid={selectedSellUID} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContextProvider;