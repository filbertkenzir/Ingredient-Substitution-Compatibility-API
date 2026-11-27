const express = require("express");
const cors = require("cors");
const ingredientRoutes = require("./routes/ingredientRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Ingredient Substitution & Compatibility API",
    endpoints: "/api/ingredients"
  });
});

app.use("/api/ingredients", ingredientRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

module.exports = app;
