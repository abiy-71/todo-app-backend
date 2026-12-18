require("dotenv").config();
const express = require("express");
const db = require("./config/db");
const taskRoute = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());
app.use("/tasks", taskRoute);
app.use("/auth", authRoutes);

const PORT = 3000;

db.connect((err) => {
  if (err) {
    console.log(err.message);
  }
  console.log("Database connected successfully");
});

app.listen(PORT, () => {
  console.log(`Server is listenting at port: http://localhost:${PORT}`);
});
