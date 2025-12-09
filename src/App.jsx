import React, { useState } from 'react';
import "./App.css"

function App() {
  const [loading,setLoading]=useState(false)
    
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setLoading(true)

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "first_time_using_cloudinary");
    data.append("cloud_name", "djhpecenr");

    try {
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/djhpecenr/image/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json();
      console.log("Uploaded Image URL:", result.secure_url);
    } catch (error) {
      console.error("Upload error:", error);
    }
    setLoading(false)
  };

  return (
    <div className="file-upload">
      <div className="upload-container">
        <div className="upload-icon">
          {
            loading ? "uploading...":  <img src="upload.svg" alt="" />
          }
        </div>

        <input type="file" className="file-input" onChange={handleFileUpload} />
      </div>
    </div>
  );
}

export default App;
