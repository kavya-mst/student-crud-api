const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const studentRoutes = require("./routes/student.route");

dotenv.config();

const app = express();

app.use(express.json());

connectDB();

app.use("/students", studentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server Running`);
});