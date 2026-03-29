import axios from "axios";
import fs from "fs";


export const generateImage = async (req, res) => {
  const { prompt } = req.body;

  const query = prompt.replace(/ /g, ",");

  res.json({
    image: `https://images.unsplash.com/photo-1518717758536-85ae29035b6d`
  });
};

// ✅ Add this function back
export const analyzeImage = async (req, res) => {
  res.json({
    caption: "A sample image description generated for demo purposes"
  });
};



