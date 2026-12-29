import React from "react";

const Image = ({ imgSrc, imgAlt = "Image", className = "" }) => {
  return <img className={className} src={imgSrc} alt={imgAlt} />;
};

export default Image;