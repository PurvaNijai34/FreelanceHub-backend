// /server/middleware/upload.js
import multer from "multer";
import path from "path";

// Setup storage destination and filename format
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // will store files in /server/uploads
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  },
});

// Optional: restrict to image files only
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

export const upload = multer({ storage, fileFilter });
