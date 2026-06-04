const express = require("express");
const { FundsModel } = require("../model/FundsModel");

const router = express.Router();

function getFundUserId(req) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return String(req.user._id);
  }
  return "default";
}

async function getOrCreateFunds(userId) {
  let funds = await FundsModel.findOne({ userId });
  if (!funds) {
    funds = await FundsModel.create({
      userId,
      availableCash: 4043.1,
      usedMargin: 0,
      payin: 0,
      commodityAccountOpen: false,
    });
  }
  return funds;
}

router.get("/", async (req, res) => {
  try {
    const funds = await getOrCreateFunds(getFundUserId(req));
    const availableMargin = funds.availableCash - funds.usedMargin;
    res.json({
      availableCash: funds.availableCash,
      usedMargin: funds.usedMargin,
      availableMargin: Math.max(0, availableMargin),
      payin: funds.payin,
      commodityAccountOpen: funds.commodityAccountOpen,
      openingBalance: funds.availableCash,
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to load funds." });
  }
});

router.post("/add", async (req, res) => {
  const amount = Number(req.body.amount);
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "Enter a valid amount to add." });
  }

  try {
    const userId = getFundUserId(req);
    const funds = await getOrCreateFunds(userId);
    funds.availableCash += amount;
    funds.payin += amount;
    funds.transactions.push({ type: "ADD", amount, note: "UPI payin" });
    await funds.save();

    res.json({
      message: `₹${amount.toFixed(2)} added successfully.`,
      funds: {
        availableCash: funds.availableCash,
        usedMargin: funds.usedMargin,
        availableMargin: funds.availableCash - funds.usedMargin,
        payin: funds.payin,
        commodityAccountOpen: funds.commodityAccountOpen,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Add funds failed." });
  }
});

router.post("/withdraw", async (req, res) => {
  const amount = Number(req.body.amount);
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "Enter a valid amount to withdraw." });
  }

  try {
    const userId = getFundUserId(req);
    const funds = await getOrCreateFunds(userId);
    const available = funds.availableCash - funds.usedMargin;

    if (amount > available) {
      return res.status(400).json({
        error: `Insufficient balance. Available: ₹${available.toFixed(2)}`,
      });
    }

    funds.availableCash -= amount;
    funds.transactions.push({ type: "WITHDRAW", amount, note: "Bank withdrawal" });
    await funds.save();

    res.json({
      message: `₹${amount.toFixed(2)} withdrawn successfully.`,
      funds: {
        availableCash: funds.availableCash,
        usedMargin: funds.usedMargin,
        availableMargin: funds.availableCash - funds.usedMargin,
        payin: funds.payin,
        commodityAccountOpen: funds.commodityAccountOpen,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Withdraw failed." });
  }
});

router.post("/openCommodity", async (req, res) => {
  try {
    const userId = getFundUserId(req);
    const funds = await getOrCreateFunds(userId);

    if (funds.commodityAccountOpen) {
      return res.json({ message: "Commodity account is already active." });
    }

    funds.commodityAccountOpen = true;
    funds.transactions.push({
      type: "OPEN_COMMODITY",
      amount: 0,
      note: "Commodity account opened",
    });
    await funds.save();

    res.json({
      message: "Commodity account opened successfully!",
      commodityAccountOpen: true,
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Could not open account." });
  }
});

module.exports = router;
