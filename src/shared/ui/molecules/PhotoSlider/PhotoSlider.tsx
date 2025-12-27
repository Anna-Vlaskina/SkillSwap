import { useRef, useState } from "react";
import clsx from "clsx";
import type { Swiper as SwiperClass} from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";

import "swiper/css"

import styles from "./PhotoSlider.module.css"
import type { PhotoSliderProps } from "./PhotoSlider.types";
import { ThumbItem } from "./ThumbItem";
import { NavigationArrows } from "./NavigationArrows";

export function PhotoSlider({images, className}: PhotoSliderProps) {
  const swiperRef = useRef<SwiperClass | null>(null)
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const thumbs = images.slice(1, 4);
  const hiddenCount = Math.max(0, images.length - 4);
  
  const isBeginning = activeIndex === 0
  const isEnd = activeIndex === images.length - 1

  const handleSwiperInit = (swiper: SwiperClass) => {
    swiperRef.current = swiper;
    setActiveIndex(swiper.activeIndex)
  }

  const handleSlideChange = (swiper: SwiperClass) => {
    setActiveIndex(swiper.activeIndex);
  };

  const handlePrev = () => {
    if (!isBeginning) {
      swiperRef.current?.slidePrev()
    }
  }

  const handleNext = () => {
    if (!isEnd) {
      swiperRef.current?.slideNext()
    }
  }

  const handleThumbClick = (index: number) => {
    swiperRef.current?.slideTo(index)
  }

  const canNavigate = images.length > 1;

  const showThumbs = thumbs.length > 0


  return (
    <div className={clsx(styles.slider, className)}>
      <div className={styles.main}>
        <Swiper 
          modules={[A11y]}
          slidesPerView={1}
          allowTouchMove={canNavigate}
          onSwiper={handleSwiperInit}
          onSlideChange={handleSlideChange}
        >
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              <img
                src={image.src}
                alt={image.alt ?? "Photo"}
                className={styles.mainImage}
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {canNavigate && (
          <NavigationArrows
            onPrev={handlePrev}
            onNext={handleNext}
            isBeginning={isBeginning}
            isEnd={isEnd}
          />
        )}

    </div>  

        {showThumbs && (
          <div className={styles.thumbs}>
            {thumbs.map((thumb, index) => (
            <ThumbItem
              key={thumb.id}
              image={thumb}
              index={index}
              thumbsLength={thumbs.length}
              hiddenCount={hiddenCount}
              activeIndex={activeIndex}
              onClick={handleThumbClick}
            />
          ))}
          </div>
        )}

    </div>
  )

}