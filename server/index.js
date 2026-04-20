const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* 📁 UPLOAD */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* 🧠 DATA */
let links = [];

/* 📥 GET */
app.get("/links", (req, res) => {
  res.json(links);
});

/* ➕ ADD */
app.post("/links", upload.single("image"), (req, res) => {
  const { title, description, url } = req.body;

  const newLink = {
    id: Date.now(),
    title,
    description,
    url,
    image: req.file
      ? `http://localhost:3001/uploads/${req.file.filename}`
      : null
  };

  links.push(newLink);

  res.json(newLink);
});

/* ❌ DELETE */
app.delete("/links/:id", (req, res) => {
  links = links.filter(l => l.id != req.params.id);
  res.json({ success: true });
});

app.listen(3001, () => {
  console.log("✅ Server running on http://localhost:3001");
});