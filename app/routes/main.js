const express = require("express");
const router = express.Router();

// ROUTES
router.get("/", (req, res) => {
  const locals = {
    title: "NodeJs Blog",
    description: "Simple Blog Created With NodeJs, Express & MongoDb.",
  };
  res.render("index", { locals });
});

module.exports = router;
