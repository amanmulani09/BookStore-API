import express from "express";
import pool from "./config/db";

const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", async (req, res) => {
  const response = await pool.query("SELECT current_database()");
  res.send(`the database connected is ${response.rows[0].current_database}`);
});
