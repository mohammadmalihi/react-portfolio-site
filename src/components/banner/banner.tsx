import React, { useState } from "react";

interface BannerProps {
  src: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  hoverText?: string;
}

const Banner: React.FC<BannerProps> = ({
  src,
  width = "100%",
  height = "300px",
  borderRadius = 0,
  hoverText = "متن روی بنر",
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        width: width,
        height: height,
        borderRadius: borderRadius,
        overflow: "hidden",
        cursor: "pointer",
        display: "inline-block",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt="banner"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: hovered ? "blur(4px)" : "none",
          transition: "filter 0.3s ease",
          display: "block",
        }}
      />
      {hovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "1.5rem",
            fontWeight: "bold",
            userSelect: "none",
            pointerEvents: "none",
            textShadow: "0 0 5px rgba(0,0,0,0.7)",
          }}
        >
          {hoverText}
        </div>
      )}
    </div>
  );
};

export default Banner;
