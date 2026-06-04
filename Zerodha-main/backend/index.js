require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { seedIfEmpty } = require("./seedData");
const authRoutes = require("./routes/authRoutes");
const fundsRoutes = require("./routes/fundsRoutes");

const PORT = process.env.PORT || 3002;

function resolveMongoUri() {
  const raw = (process.env.MONGO_URL || "").trim();
  if (!raw) return "mongodb://127.0.0.1:27017/zerodha";
  if (raw.includes("<<your_mongoDB_url_here>>"))
    return "mongodb://127.0.0.1:27017/zerodha";
  return raw;
}

const uri = resolveMongoUri();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "zerodha-dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

passport.use(new LocalStrategy({ usernameField: "email" }, UserModel.authenticate()));
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);
app.use("/funds", fundsRoutes);

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];

//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.day,
//       day: item.day,
//     });

//     newHolding.save();
//   });
//   res.send("Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done!");
// });

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.get("/allOrders", async (req, res) => {
  let allOrders = await OrdersModel.find({});
  res.json(allOrders);
});

app.get("/stockAnalysis/:name", async (req, res) => {
  const name = req.params.name.toUpperCase();
  const holding = await HoldingsModel.findOne({ name });
  const orders = await OrdersModel.find({ name }).sort({ _id: -1 }).limit(10);
  const orderCount = await OrdersModel.countDocuments({ name });

  const basePrice = holding?.price || orders[0]?.price || 100;
  const history = [5, 4, 3, 2, 1, 0].map((daysAgo) => {
    const drift = (5 - daysAgo) * 0.004;
    return {
      label: daysAgo === 0 ? "Today" : `-${daysAgo}d`,
      price: Number((basePrice * (1 - drift)).toFixed(2)),
    };
  });

  res.json({
    name,
    holding,
    orders,
    orderCount,
    history,
  });
});

app.post("/newOrder", async (req, res) => {
  const name = (req.body.name || "").toUpperCase();
  const qty = Number(req.body.qty);
  const price = Number(req.body.price);
  const mode = (req.body.mode || "BUY").toUpperCase();

  if (!name || !qty || qty <= 0 || !price || price <= 0) {
    return res.status(400).json({ error: "Invalid order details." });
  }

  if (!["BUY", "SELL"].includes(mode)) {
    return res.status(400).json({ error: "Mode must be BUY or SELL." });
  }

  let holding = await HoldingsModel.findOne({ name });

  if (mode === "BUY") {
    if (holding) {
      const totalCost = holding.avg * holding.qty + price * qty;
      holding.qty += qty;
      holding.avg = totalCost / holding.qty;
      holding.price = price;
    } else {
      holding = new HoldingsModel({
        name,
        qty,
        avg: price,
        price,
        net: "+0.00%",
        day: "+0.00%",
      });
    }
    await holding.save();
  } else {
    if (!holding || holding.qty < qty) {
      return res.status(400).json({
        error: `Not enough ${name} in holdings to sell. Available: ${holding?.qty || 0}`,
      });
    }
    holding.qty -= qty;
    holding.price = price;
    if (holding.qty === 0) {
      await HoldingsModel.deleteOne({ name });
    } else {
      await holding.save();
    }
  }

  const newOrder = new OrdersModel({ name, qty, price, mode });
  await newOrder.save();

  res.json({ message: "Order saved!", order: newOrder });
});

async function start() {
  try {
    await mongoose.connect(uri);
    console.log("DB connected!");
    await seedIfEmpty();
  } catch (err) {
    console.error("DB connection failed:", err?.message || err);
  }

  app.listen(PORT, () => {
    console.log(`App started on port ${PORT}`);
  });
}

start();
