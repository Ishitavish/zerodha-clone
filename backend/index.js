const express = require("express");
const app = express();
const cors = require("cors");  

const cookieParser = require("cookie-parser"); 
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3003"],
  credentials: true
}));

// 🔥 PREFLIGHT
// app.options("*", (req, res) => {
//   res.header("Access-Control-Allow-Origin", "http://localhost:3000");
//   res.header("Access-Control-Allow-Credentials", "true");
//   res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
//   res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   res.sendStatus(200);
// });
require("dotenv").config();
const mongoose = require("mongoose");
// const bodyParser = require("body-parser");    
app.use(express.json());
app.use(cookieParser());

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;


const authRoutes = require("./routes/authRoutes");
app.use("/api/v1", authRoutes);


// app.use(bodyParser.json());



/* ================= HOLDINGS ================= */

app.get("/addHoldings", async (req, res) => {
    let tempHoldings = [
      { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%" },
      { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%" },
      { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%" },
    ];
 
 tempHoldings.forEach((item)=>{
  let newHolding = new HoldingsModel({
     name: item.name,
  qty: item.qty,
  avg: item.avg,
  price: item.price,
  net: item.net,
  day: item.day,
  });
  newHolding.save();
 });
    res.send("Done");
});

app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
});

/* ================= POSITIONS ================= */

app.get("/addPositions", async (req, res) => {
    let tempPositions = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];

 
 tempPositions.forEach((item)=>{
  let newPosition = new PositionsModel({
   product:  item.product,
    name:  item.name,
    qty: item.qty,
    avg:item.avg,
    price: item.price,
    net: item.net,
    day:item.day,
    isLoss: item.isLoss,
  });
  newPosition.save();
 });
    res.send("Done!");
});

app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
});


/* ================= ORDERS ================= */

app.post("/newOrder", async (req, res) => {
  try {
    let newOrder = new OrdersModel({
   name: req.body.name,
  qty: req.body.qty,
  price: req.body.price,
  mode: req.body.mode,
    });
     newOrder.save();
    res.send("Order saved");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Order failed" });
  }
});



/* ================= DB + SERVER ================= */


 mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("DB connected");
    app.listen(PORT, () => {
      console.log("Server running on port", PORT);
    });
  })
  .catch((err) => {
    console.log("DB connection failed");
    console.log(err);
  });
  
