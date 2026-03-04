const express = require("express");
const app = express();

app.use(express.json());

const authRoutes = require("./routes/auth.route");
app.use("/api/auth", authRoutes);

module.exports = app;