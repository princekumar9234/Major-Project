import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import API_BASE_URL from "../api";
import { getStoredUser } from "../authStorage";

const Summary = () => {
  const { refreshTick } = useContext(GeneralContext);
  const [holdings, setHoldings] = useState([]);
  const [user, setUser] = useState(null);
  const [funds, setFunds] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/allHoldings`)
      .then((res) => setHoldings(res.data))
      .catch((err) => console.error("Summary load failed:", err));

    const stored = getStoredUser();
    if (stored) setUser(stored);

    axios
      .get(`${API_BASE_URL}/auth/me`, { withCredentials: true })
      .then((res) => setUser(res.data.user))
      .catch(() => {
        if (!getStoredUser()) setUser(null);
      });

    axios
      .get(`${API_BASE_URL}/funds`, { withCredentials: true })
      .then((res) => setFunds(res.data))
      .catch(() => setFunds(null));
  }, [refreshTick]);

  const investment = holdings.reduce((s, h) => s + h.avg * h.qty, 0);
  const current = holdings.reduce((s, h) => s + h.price * h.qty, 0);
  const pnl = current - investment;
  const pnlPct = investment > 0 ? ((pnl / investment) * 100).toFixed(2) : "0.00";

  return (
    <>
      <div className="username">
        <h6>Hi, {user ? user.firstName : "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>
        <div className="data">
          <div className="first">
            <h3>{(funds?.availableMargin ?? (current || 3740)).toFixed(0)}</h3>
            <p>Margin available</p>
          </div>
          <hr />
          <div className="second">
            <p>
              Margins used <span>0</span>
            </p>
            <p>
              Opening balance <span>{(investment || 3740).toFixed(0)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>
        <div className="data">
          <div className="first">
            <h3 className={pnl >= 0 ? "profit" : "loss"}>
              {pnl.toFixed(0)} <small>{pnl >= 0 ? "+" : ""}{pnlPct}%</small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />
          <div className="second">
            <p>
              Current Value <span>{current.toFixed(2)}</span>
            </p>
            <p>
              Investment <span>{investment.toFixed(2)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
