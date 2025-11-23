require("dotenv").config();
const express = require("express");
const expressLayout = require("express-ejs-layouts");
const connectDB = require("./app/config/db");
// ===ROUTES===
const mainRoute = require("./app/routes/main");
// ===ROUTES===

const app = express();
const port = 5000 || process.env.PORT;

// CONNECT TO DATABASE
connectDB();

app.use(express.static("public"));
// TEMPLATING ENGINE
app.use(expressLayout);
app.set("layout", "./layouts/main");
app.set("view engine", "ejs");

app.use("/", mainRoute);

app.listen(port, () => {
  console.log(`App Listening on Port ${port}`);
});
