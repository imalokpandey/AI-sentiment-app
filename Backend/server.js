const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.post("/analyze", async (req, res) => {
  const userText = req.body.text;
  try {
    const response = await axios.post("http://127.0.0.1:5000/predict", { text: userText });
    res.json(response.data);
  } catch (error) {
    res.status(500).send("Error connecting to ML model");
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
