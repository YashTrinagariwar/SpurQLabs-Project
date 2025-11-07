import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import { GridFsStorage } from "multer-gridfs-storage";
import Grid from "gridfs-stream";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGODB_URL;

mongoose
  .connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

let gfs;
const conn = mongoose.connection;
conn.once("open", () => {
  gfs = Grid(conn.db, mongoose.mongo);
  gfs.collection("uploads");
  console.log("GridFS connected");
});


const storage = new GridFsStorage({
  db: conn, 
  file: (req, file) => {
    return {
      bucketName: "uploads",
      filename: `${Date.now()}-${file.originalname}`,
    };
  },
});
const upload = multer({ storage });


app.post("/api/submit", upload.fields([{ name: "resumepdf" }, { name: "video" }]), (req, res) => {
  try {
    const { first_name, last_name, position_applied, current_position, experience } = req.body;

   
    console.log("Received data:", req.body);
    console.log("Files:", req.files);

    return res.status(200).json({
      message: "Form data and files received successfully",
      data: {
        first_name,
        last_name,
        position_applied,
        current_position,
        experience,
      },
      files: req.files,
    });
  } catch (error) {
    console.error("Error in /api/submit:", error);
    res.status(500).json({ error: "Server error" });
  }
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
