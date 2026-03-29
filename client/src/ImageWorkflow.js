import React, { useState } from "react";
import axios from "axios";

export default function ImageWorkflow() {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");

  const upload = async () => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("http://localhost:5000/api/image/analyze", formData);
    setCaption(res.data.caption);
  };

  return (
    <div>
      <h2>Image Workflow</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={upload}>Analyze</button>
      <p>{caption}</p>
    </div>
  );
}
