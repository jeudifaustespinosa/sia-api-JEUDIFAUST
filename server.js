// Jeudi Faust T. Espinosa

// import necessary module
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 30000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "SIA <Jeudi Faust T. Espinosa> Middleware Operational",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () =>
  console.log(`<Jeudi Faust Espinosa's> Server running in Port ${PORT}`)
);