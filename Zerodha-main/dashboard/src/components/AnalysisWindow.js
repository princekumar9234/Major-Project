import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import GeneralContext from "./GeneralContext";
import API_BASE_URL from "../api";
import "./ModalWindow.css";

const AnalysisWindow = ({ stock }) => {
  const { closeAnalysisWindow } = useContext(GeneralContext);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_BASE_URL}/stockAnalysis/${stock.name}`)
      .then((res) => setAnalysis(res.data))
      .catch((err) => console.error("Analysis failed:", err))
      .finally(() => setLoading(false));
  }, [stock.name]);

  const chartData = analysis?.history?.length
    ? {
        labels: analysis.history.map((h) => h.label),
        datasets: [
          {
            label: "Price trend",
            data: analysis.history.map((h) => h.price),
            backgroundColor: stock.isDown
              ? "rgba(244, 67, 54, 0.5)"
              : "rgba(76, 175, 80, 0.5)",
          },
        ],
      }
    : null;

  return (
    <div className="modal-overlay" onClick={closeAnalysisWindow}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Analysis — {stock.name}</h3>
          <button type="button" className="modal-close" onClick={closeAnalysisWindow}>
            ×
          </button>
        </div>

        {loading ? (
          <p>Loading analysis...</p>
        ) : (
          <>
            <div className="analysis-stats">
              <div>
                <span>LTP</span>
                <strong>₹{stock.price}</strong>
              </div>
              <div>
                <span>Day change</span>
                <strong className={stock.isDown ? "loss" : "profit"}>
                  {stock.percent}
                </strong>
              </div>
              {analysis?.holding && (
                <>
                  <div>
                    <span>Your qty</span>
                    <strong>{analysis.holding.qty}</strong>
                  </div>
                  <div>
                    <span>Avg cost</span>
                    <strong>₹{analysis.holding.avg?.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>P&L (est.)</span>
                    <strong>
                      ₹
                      {(
                        (stock.price - analysis.holding.avg) *
                        analysis.holding.qty
                      ).toFixed(2)}
                    </strong>
                  </div>
                </>
              )}
              <div>
                <span>Orders placed</span>
                <strong>{analysis?.orderCount ?? 0}</strong>
              </div>
            </div>

            {chartData && (
              <div style={{ height: 220, marginTop: 16 }}>
                <VerticalGraph data={chartData} />
              </div>
            )}

            {!analysis?.holding && (
              <p className="text-muted" style={{ marginTop: 12, fontSize: "0.85rem" }}>
                You don&apos;t hold this stock yet. Buy from watchlist to add to holdings.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AnalysisWindow;
