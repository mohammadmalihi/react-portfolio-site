import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./slider.module.scss";

interface Slide {
  image: string;
  link?: string;
}

interface SliderProps {
  api: string | (() => Promise<any>);
}

const Slider: React.FC<SliderProps> = ({ api }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getSlides = async () => {
    try {
      const response =
        typeof api === "string"
          ? await fetch(api).then((res) => res.json())
          : await api();

      console.log("داده دریافت شده:", response);

      const slideData = response?.data
        ?.filter((item: any) => item?.files?.primary?.image?.path)
        .map((item: any) => ({
          image: `https://my.oghaf.ir/storage/${item.files.primary.image.path}`,
          link: item.link || "",
        }));

      if (slideData.length === 0) {
        alert("هیچ تصویری برای نمایش وجود ندارد.");
      }

      setSlides(slideData);
    } catch (error) {
      console.error("خطا در دریافت اسلاید:", error);
      alert("خطا در دریافت اطلاعات.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getSlides();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (slides.length > 0) nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [slides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  if (isLoading) return;
  <span className={styles.spinner} />;

  if (slides.length === 0) return <div>هیچ اسلایدی برای نمایش وجود ندارد.</div>;

  return (
    <div className={styles.sliderWrapper}>
      <div className={styles.sliderContainer}>
        <button className={styles.prev} onClick={prevSlide}>
          <FaChevronLeft />
        </button>
        <div className={styles.slider}>
          {slides[currentSlide].link ? (
            <a
              href={slides[currentSlide].link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={slides[currentSlide].image}
                alt={`Slide ${currentSlide + 1}`}
                className={styles.sliderImage}
              />
            </a>
          ) : (
            <img
              src={slides[currentSlide].image}
              alt={`Slide ${currentSlide + 1}`}
              className={styles.sliderImage}
            />
          )}
        </div>
        <button className={styles.next} onClick={nextSlide}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Slider;
