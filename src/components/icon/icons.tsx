import React, { useState } from "react";
import { IconType } from "react-icons";
import styles from "./icon.module.scss";

interface IconTextProps {
  icon: IconType;
  text: any;
  className?: string;
  backgroundColor?: string;
  borderRadius?: string;
  size?: number;
  hoverTextColor?: string;
  hoverIconColor?: string;
  textColor?: string;
  iconColor?: string;
  type?: "iconText" | "modal";
  onClickModal?: () => void;
}

const IconText: React.FC<IconTextProps> = ({
  icon: Icon,
  text,
  className,
  backgroundColor = "lightgray",
  borderRadius = "50%",
  size = 20,
  hoverTextColor = "blue",
  hoverIconColor = "blue",
  textColor = "inherit",
  iconColor = "inherit",
  type = "iconText",
  onClickModal,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (type === "modal" && onClickModal) {
      onClickModal();
    }
  };

  return (
    <div
      className={`${styles.iconTextWrapper} ${className || ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div
        className={styles.iconContainer}
        style={{
          backgroundColor,
          borderRadius,
          width: `${size + 12}px`,
          height: `${size + 12}px`,
        }}
      >
        <Icon
          size={size}
          style={{
            color: isHovered ? hoverIconColor : iconColor,
          }}
        />
      </div>
      <span
        className={styles.text}
        style={{
          color: isHovered ? hoverTextColor : textColor,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default IconText;
