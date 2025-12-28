const mongoose = require("mongoose");

// Schema
const postSchema = mongoose.Schema({
  title: String,
  content: String
});

// Model
const Post = mongoose.model("Post", postSchema);

module.exports = Post;
