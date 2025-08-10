import React from "react";
import styles from "./svgIcon.module.scss";

interface SvgPath {
  d: string;
  active: boolean;
  id: string;
  fill?: string;
}

interface SvgResolverProps {
  paths: SvgPath[];
  width?: string;
  height?: string;
}

const SvgResolver: React.FC<SvgResolverProps> = ({
  paths,
  width = "70",
  height = "70",
}) => {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 1000 1000"
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths.map((path) => (
        <path
          key={path.id}
          d={path.d}
          className={`${styles.path} ${
            path.active ? styles.active : styles.inactive
          }`}
          style={path.active && path.fill ? { fill: path.fill } : undefined}
        />
      ))}
    </svg>
  );
};

export default SvgResolver;
