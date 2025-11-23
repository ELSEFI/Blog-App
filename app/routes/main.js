const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// ROUTES
router.get("/", async (req, res) => {
  try {
    const locals = {
      title: "NodeJs Blog",
      description: "Simple Blog Created With NodeJs, Express & MongoDb.",
    };

    let perPage = 5;
    let page = req.query.page || 1;

    const data = await Post.aggregate([{ $sort: { createdAt: -1 } }])
      .skip(perPage * page - perPage)
      .limit(perPage)
      .exec();
    const count = await Post.countDocuments();
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);
    res.render("index", {
      locals,
      data,
      current: page,
      nextPage: hasNextPage ? nextPage : null,
    });
  } catch (error) {
    console.error(error);
  }
});

// function insertPostData() {
//   Post.insertMany([
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//     {
//       title: "Building APIs With Node.js",
//       body: "Learn How To Use Node.js To Build RESTful APIs using frameworks Like Express.js",
//     },
//   ]);
// }
// insertPostData();
module.exports = router;
