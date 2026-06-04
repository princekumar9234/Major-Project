import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import GeneralContext from "./GeneralContext";
import "./ModalWindow.css";

const MoreActionsWindow = ({ stock }) => {
  const navigate = useNavigate();
  const { closeMoreWindow, openBuyWindow, openSellWindow, openAnalysisWindow } =
    useContext(GeneralContext);

  const run = (fn) => {
    closeMoreWindow();
    fn();
  };

  return (
    <div className="modal-overlay" onClick={closeMoreWindow}>
      <div className="modal-box modal-box-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{stock.name}</h3>
          <button type="button" className="modal-close" onClick={closeMoreWindow}>
            ×
          </button>
        </div>
        <ul className="more-actions-list">
          <li>
            <button
              type="button"
              onClick={() => run(() => openBuyWindow(stock.name, stock.price))}
            >
              Buy {stock.name}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => run(() => openSellWindow(stock.name, stock.price))}
            >
              Sell {stock.name}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => run(() => openAnalysisWindow(stock))}
            >
              View analysis
            </button>
          </li>
          <li>
            <button type="button" onClick={() => run(() => navigate("/holdings"))}>
              Go to Holdings
            </button>
          </li>
          <li>
            <button type="button" onClick={() => run(() => navigate("/orders"))}>
              Go to Orders
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MoreActionsWindow;
