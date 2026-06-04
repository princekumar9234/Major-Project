import React, { useState } from "react";
import TradeActionWindow from "./TradeActionWindow";
import AnalysisWindow from "./AnalysisWindow";
import MoreActionsWindow from "./MoreActionsWindow";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  openSellWindow: () => {},
  openAnalysisWindow: () => {},
  openMoreWindow: () => {},
  closeTradeWindow: () => {},
  closeAnalysisWindow: () => {},
  closeMoreWindow: () => {},
  notifyOrderPlaced: () => {},
  refreshTick: 0,
});

export const GeneralContextProvider = (props) => {
  const [tradeWindow, setTradeWindow] = useState({
    open: false,
    uid: "",
    mode: "BUY",
    price: 0,
  });
  const [analysisStock, setAnalysisStock] = useState(null);
  const [moreStock, setMoreStock] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const openBuyWindow = (uid, price = 0) => {
    setTradeWindow({ open: true, uid, mode: "BUY", price });
  };

  const openSellWindow = (uid, price = 0) => {
    setTradeWindow({ open: true, uid, mode: "SELL", price });
  };

  const closeTradeWindow = () => {
    setTradeWindow({ open: false, uid: "", mode: "BUY", price: 0 });
  };

  const openAnalysisWindow = (stock) => {
    setAnalysisStock(stock);
  };

  const closeAnalysisWindow = () => {
    setAnalysisStock(null);
  };

  const openMoreWindow = (stock) => {
    setMoreStock(stock);
  };

  const closeMoreWindow = () => {
    setMoreStock(null);
  };

  const notifyOrderPlaced = () => {
    setRefreshTick((t) => t + 1);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow,
        openSellWindow,
        openAnalysisWindow,
        openMoreWindow,
        closeTradeWindow,
        closeAnalysisWindow,
        closeMoreWindow,
        notifyOrderPlaced,
        refreshTick,
      }}
    >
      {props.children}
      {tradeWindow.open && (
        <TradeActionWindow
          uid={tradeWindow.uid}
          mode={tradeWindow.mode}
          defaultPrice={tradeWindow.price}
        />
      )}
      {analysisStock && <AnalysisWindow stock={analysisStock} />}
      {moreStock && <MoreActionsWindow stock={moreStock} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
