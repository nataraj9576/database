const express = require("express");
const mongoose = require("mongoose");

const postRoutes = require("./routes/postRoutes");

const app = express();

// JSON data read பண்ண
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/postsDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Routes use பண்ண
app.use("/", postRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
