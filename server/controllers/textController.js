import axios from "axios";

export const enhanceText = async (req, res) => {
  const { prompt } = req.body;

  const enhanced = `A highly detailed, cinematic, ultra realistic image of ${prompt}, 4K resolution, dramatic lighting, professional photography`;

  res.json({ enhanced });
};