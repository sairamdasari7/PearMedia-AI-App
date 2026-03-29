import React, { useState } from "react";
import axios from "axios";

export default function TextWorkflow() {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");

  const enhance = async () => {
    const res = await axios.post("http://localhost:5000/api/text/enhance", { prompt: input });
    setEnhanced(res.data.enhanced);
  };

  const generate = async () => {
    const res = await axios.post("http://localhost:5000/api/image/generate", { prompt: enhanced });
    setImage(res.data.image);
  };

  return (
    <div>
      <h2>Text Workflow</h2>
      <input onChange={(e) => setInput(e.target.value)} />
      <button onClick={enhance}>Enhance</button>
      <p>{enhanced}</p>
      <button onClick={generate}>Generate Image</button>
      {image && <img src={image} alt="" />}
    </div>
  );
}
