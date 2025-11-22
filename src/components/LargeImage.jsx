import React from "react";
import "../styles/LargeImage.css";
export default function LargeImage({ src, alt = "Imagen destacada", caption }) {
  return (
    <div className="large-image-container">
      <img className="large-image" src={src} alt={alt} />
      {caption && <p className="image-caption">{caption}</p>}
    </div>
  );
}
