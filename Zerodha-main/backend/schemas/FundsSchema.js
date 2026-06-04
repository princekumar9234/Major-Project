const { Schema } = require("mongoose");

const FundsSchema = new Schema({
  userId: { type: String, required: true, unique: true },
  availableCash: { type: Number, default: 4043.1 },
  usedMargin: { type: Number, default: 0 },
  payin: { type: Number, default: 0 },
  commodityAccountOpen: { type: Boolean, default: false },
  transactions: [
    {
      type: { type: String, enum: ["ADD", "WITHDRAW", "OPEN_COMMODITY"] },
      amount: Number,
      note: String,
      createdAt: { type: Date, default: Date.now },
    },
  ],
});

module.exports = { FundsSchema };
