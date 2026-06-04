import React, { useState } from "react";
import "./ModalWindow.css";

const FundActionModal = ({
  title,
  submitLabel,
  maxHint,
  isConfirmOnly,
  onClose,
  onSubmit,
}) => {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isConfirmOnly) {
        await onSubmit();
      } else {
        const value = Number(amount);
        if (!value || value <= 0) {
          throw new Error("Enter a valid amount.");
        }
        await onSubmit(value);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Action failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box modal-box-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isConfirmOnly && (
            <>
              {maxHint && (
                <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: 8 }}>
                  {maxHint}
                </p>
              )}
              <label className="form-label">Amount (₹)</label>
              <input
                type="number"
                className="form-control mb-3"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 5000"
                required
                autoFocus
              />
            </>
          )}

          {isConfirmOnly && (
            <p style={{ marginBottom: 16, fontSize: "0.9rem" }}>
              Open a free commodity trading account to trade on MCX (gold, silver,
              crude, etc.).
            </p>
          )}

          {error && (
            <p style={{ color: "#d32f2f", fontSize: "0.85rem", marginBottom: 8 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-blue"
            style={{ width: "100%", border: "none", cursor: "pointer" }}
            disabled={loading}
          >
            {loading ? "Please wait..." : submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FundActionModal;
