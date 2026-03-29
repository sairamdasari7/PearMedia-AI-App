import express from "express";
import { generateImage, analyzeImage } from "../controllers/imageController.js";
import multer from "multer";

const upload = multer({ dest: "uploads/" });

const router = express.Router();

router.post("/generate", generateImage);
router.post("/analyze", upload.single("image"), analyzeImage);

export default router;
