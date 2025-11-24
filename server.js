require("dotenv").config();
const express = require("express");
const expressLayout = require("express-ejs-layouts");
const connectDB = require("./app/config/db");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const { isActiveRoute } = require("./app/helpers/routeHelpers");
// ===ROUTES===
const mainRoute = require("./app/routes/main");
const adminRoute = require("./app/routes/admin");
// ===ROUTES===

const app = express();
const port = 5000 || process.env.PORT;

// CONNECT TO DATABASE
connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride("_method"));

app.use(
  session({
    secret: "Pushkaa 1907",
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
    }),
    //cookie: { maxAge: new Date ( Date.now() + (3600000) ) }
  })
);

app.use(express.static("public"));
// TEMPLATING ENGINE
app.use(expressLayout);
app.set("layout", "./layouts/main");
app.set("view engine", "ejs");

app.locals.isActiveRoute = isActiveRoute;

app.use("/", mainRoute);
app.use("/", adminRoute);

app.listen(port, () => {
  console.log(`App Listening on Port ${port}`);
});
