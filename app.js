const express = require("express");
const app = express();

const config = require("./config.json");

//== connect to database
const mongoURI = "mongodb://localhost:27017" + "/newsFeed";

let mongoose = require("mongoose");
const Leaderboard = require("./model");

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", (err) => console.log(err));
db.once("open", () => console.log("connected to database"));

const onePageArticleCount = 20;

// Parse JSON bodies (as sent by API clients)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("hello world!");
});

app.get("/topRankings", async (req, res) => {
  const { limit = 20, offset = 0 } = req.query;
  const data = await Leaderboard.find()
    .sort({ global_rank: 1 })
    .skip(offset)
    .limit(limit);
  res.status(200).json({ data });
});

// your code here!

// ==end==

module.exports = { app, db };
