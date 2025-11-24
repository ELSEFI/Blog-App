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

router.get("/post/:id", async (req, res) => {
  try {
    let slug = req.params.id;
    const data = await Post.findById({ _id: slug });
    const locals = {
      title: data.title,
      description: "Simple Blog Created With NodeJs, Express & MongoDb.",
    };
    res.render("post", { locals, data });
  } catch (error) {
    console.error(error);
  }
});

router.post("/search", async (req, res) => {
  try {
    const locals = {
      title: "Search",
      description: "Simple Blog Created With NodeJs, Express & MongoDb.",
    };

    let { searchTerm } = req.body;
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9]/g, "");
    const data = await Post.find({
      $or: [
        {
          title: { $regex: new RegExp(searchNoSpecialChar, "i") },
          body: { $regex: new RegExp(searchNoSpecialChar, "i") },
        },
      ],
    });
    res.render("search", { locals, data });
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
