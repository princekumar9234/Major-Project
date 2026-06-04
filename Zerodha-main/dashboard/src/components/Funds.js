import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import API_BASE_URL from "../api";
import FundActionModal from "./FundActionModal";

const Funds = () => {
  const { refreshTick } = useContext(GeneralContext);
  const [funds, setFunds] = useState(null);
  const [modal, setModal] = useState(null);
  const [message, setMessage] = useState("");

  const loadFunds = () => {
    axios
      .get(`${API_BASE_URL}/funds`, { withCredentials: true })
      .then((res) => setFunds(res.data))
      .catch((err) => console.error("Funds load failed:", err));
  };

  useEffect(() => {
    loadFunds();
  }, [refreshTick]);

  const handleSuccess = (msg, updated) => {
    setMessage(msg);
    if (updated) setFunds((prev) => ({ ...prev, ...updated }));
    loadFunds();
    setTimeout(() => setMessage(""), 4000);
  };

  const fmt = (n) => (n ?? 0).toFixed(2);

  if (!funds) {
    return <p className="text-muted">Loading funds...</p>;
  }

  return (
    <>
      {message && (
        <div
          style={{
            background: "#e8f5e9",
            color: "#2e7d32",
            padding: "10px 14px",
            marginBottom: 12,
            borderRadius: 4,
            fontSize: "0.9rem",
          }}
        >
          {message}
        </div>
      )}

      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <button
          type="button"
          className="btn btn-green"
          onClick={() => setModal("add")}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => setModal("withdraw")}
        >
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{fmt(funds.availableMargin)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{fmt(funds.usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{fmt(funds.availableCash)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{fmt(funds.openingBalance)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{fmt(funds.payin)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            {funds.commodityAccountOpen ? (
              <>
                <p className="profit">Commodity account is active</p>
                <p style={{ fontSize: "0.85rem", color: "#666" }}>
                  You can trade commodity contracts on MCX.
                </p>
              </>
            ) : (
              <>
                <p>You don&apos;t have a commodity account</p>
                <button
                  type="button"
                  className="btn btn-blue"
                  onClick={() => setModal("commodity")}
                >
                  Open Account
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {modal === "add" && (
        <FundActionModal
          title="Add funds"
          submitLabel="Add"
          onClose={() => setModal(null)}
          onSubmit={async (amount) => {
            const res = await axios.post(
              `${API_BASE_URL}/funds/add`,
              { amount },
              { withCredentials: true }
            );
            handleSuccess(res.data.message, res.data.funds);
          }}
        />
      )}

      {modal === "withdraw" && (
        <FundActionModal
          title="Withdraw funds"
          submitLabel="Withdraw"
          maxHint={`Available: ₹${fmt(funds.availableMargin)}`}
          onClose={() => setModal(null)}
          onSubmit={async (amount) => {
            const res = await axios.post(
              `${API_BASE_URL}/funds/withdraw`,
              { amount },
              { withCredentials: true }
            );
            handleSuccess(res.data.message, res.data.funds);
          }}
        />
      )}

      {modal === "commodity" && (
        <FundActionModal
          title="Open commodity account"
          submitLabel="Open account"
          isConfirmOnly
          onClose={() => setModal(null)}
          onSubmit={async () => {
            const res = await axios.post(
              `${API_BASE_URL}/funds/openCommodity`,
              {},
              { withCredentials: true }
            );
            handleSuccess(res.data.message, {
              commodityAccountOpen: res.data.commodityAccountOpen ?? true,
            });
          }}
        />
      )}
    </>
  );
};

export default Funds;
