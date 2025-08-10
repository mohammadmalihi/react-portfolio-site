import React, { useRef, forwardRef, Ref } from "react";
import styles from "./horizontalImageSlider.module.scss";

interface HorizontalImageSliderProps {
  images: string[];
  width?: string;
  height?: string;
  imagesToShow?: number;
  showNavButtons?: boolean;
}

// Define ref type for scroll function
export interface SliderRef {
  scroll: (direction: "left" | "right") => void;
}

const HorizontalImageSlider = forwardRef<SliderRef, HorizontalImageSliderProps>(
  (
    {
      images,
      width = "100%",
      height = "250px",
      imagesToShow = 2,
      showNavButtons = true,
    },
    ref
  ) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
      if (scrollRef.current) {
        const imageWidth = scrollRef.current.clientWidth / imagesToShow;
        scrollRef.current.scrollBy({
          left: direction === "left" ? -imageWidth : imageWidth,
          behavior: "smooth",
        });
      }
    };

    React.useImperativeHandle(ref, () => ({
      scroll,
    }));

    return (
      <div className={styles.sliderContainer} style={{ width }}>
        {showNavButtons && (
          <button
            className={`${styles.navButton} ${styles.left}`}
            onClick={() => scroll("left")}
          >
            ‹
          </button>
        )}

        <div
          className={styles.sliderWrapper}
          style={{ height }}
          ref={scrollRef}
        >
          {images.map((src, index) => (
            <div
              className={styles.imageBox}
              key={index}
              style={{ width: `${100 / imagesToShow}%` }}
            >
              <img src={src} alt={`Slide ${index}`} />
            </div>
          ))}
        </div>

        {showNavButtons && (
          <button
            className={`${styles.navButton} ${styles.right}`}
            onClick={() => scroll("right")}
          >
            ›
          </button>
        )}
      </div>
    );
  }
);

HorizontalImageSlider.displayName = "HorizontalImageSlider";

export default HorizontalImageSlider;
