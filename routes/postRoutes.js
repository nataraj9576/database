const express = require("express");
const Post = require("../models/Post");

const router = express.Router();


router.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json(err);
  }
});


router.post("/addPosts", async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content
    });

    await newPost.save();
    res.json({ message: "Post added successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});


router.delete("/delPosts/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});


router.patch("/post/:id", async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Post updated successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
