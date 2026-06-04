import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import API_BASE_URL from "../api";
import "./BuyActionWindow.css";

const TradeActionWindow = ({ uid, mode, defaultPrice }) => {
  const { closeTradeWindow, notifyOrderPlaced } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(defaultPrice || 0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setStockPrice(defaultPrice || 0);
    setStockQuantity(1);
    setError("");
  }, [uid, mode, defaultPrice]);

  const handleSubmit = async () => {
    if (!stockQuantity || Number(stockQuantity) <= 0) {
      setError("Enter a valid quantity.");
      return;
    }
    if (!stockPrice || Number(stockPrice) <= 0) {
      setError("Enter a valid price.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post(`${API_BASE_URL}/newOrder`, {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode,
      });
      notifyOrderPlaced();
      closeTradeWindow();
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Order failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const isBuy = mode === "BUY";

  return (
    <div className="container" id="buy-window">
      <div className="header">
        <h3>
          {isBuy ? "Buy" : "Sell"} — {uid}
        </h3>
      </div>
      <div className="regular-order">
        {error && (
          <p style={{ color: "#d32f2f", fontSize: "0.85rem", marginBottom: 8 }}>
            {error}
          </p>
        )}
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              step="0.05"
              min="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹{(Number(stockPrice) * Number(stockQuantity) * 0.2).toFixed(2)}</span>
        <div>
          <button
            type="button"
            className={isBuy ? "btn btn-blue" : "btn btn-sell"}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Placing..." : isBuy ? "Buy" : "Sell"}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={closeTradeWindow}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default TradeActionWindow;
