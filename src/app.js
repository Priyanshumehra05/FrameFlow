const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "../FRONTEND")));
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const PostModel = require("./models/post.model");

/*const noteModel = require("./models/note.model");*/

app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log("POST API HIT");

  console.log("Image received:", !!req.file);

  try {
    console.log("Starting ImageKit upload...");

    const result = await uploadFile(req.file.buffer);

    console.log("ImageKit URL:", result.url);

    const post = await PostModel.create({
      image: result.url,
      caption: req.body.caption,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.log("ERROR:", error);

    return res.status(500).json({
      message: "Upload failed",
    });
  }
});

app.get("/posts", async (req, res) => {
  const posts = await PostModel.find().sort({ createdAt: -1 });

  res.status(200).json({
    posts,
  });
});

/*app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log(req.body);
  console.log(req.file);
  const result = await uploadFile(req.file.buffer);

  const post = await PostModel.create({
    image: result.url,
    caption: req.body.caption,
  });
  return res.status(201).json({
    message: "post created successfully",
    post,
  });
});*/

/*app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log("Post Api Hit");
  console.log("Image Received:", !!req.file)
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select an image",
      });
    }

    const caption = req.body.caption;

    if (!caption) {
      return res.status(400).json({
        message: "Please enter a caption",
      });
    }

    const result = await uploadFile(req.file.buffer);

    const post = await PostModel.create({
      image: result.url,
      caption: caption,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Post upload failed",
    });
  }
});
app.get("/posts", async (req, res) => {
  const posts = await PostModel.find();
  return res.status(200).json({
    message: "posts fetched successfully",
    posts,
  });
});*/

/*app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "note created successfully",
  });
});
app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "note deleted successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findOneAndUpdate({ _id: id }, { description: description });
  res.status(200).json({
    message: "note updated successfully",
  });
}); */

/*app.post("/notes", (req, res) => {
  console.log(req.body);
  notes.push(req.body);
  res.status(201).json({
    message: "Note added successfully",
  });
});
app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetched succesfully",
    notes: notes,
  });
});

app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;
  delete notes[index];
  res.status(200).json({
    message: "note deleted succesfully",
  });
});
app.patch("/notes/:index", (req, res) => {
  const index = req.params.index;
  const description = req.body.description;
  notes[index].description = description;
  res.status(200).json({
    message: "note updated succesfully",
  });
});*/

module.exports = app;
