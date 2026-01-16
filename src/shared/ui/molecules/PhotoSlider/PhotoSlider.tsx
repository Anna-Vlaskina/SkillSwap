import { useRef, useState, type SyntheticEvent } from 'react';
import clsx from 'clsx';
import type { Swiper as SwiperClass} from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper/modules';

import 'swiper/css'
import 'swiper/css/a11y';

import styles from './PhotoSlider.module.css'
import type { PhotoSliderProps } from './PhotoSlider.types';
import { ThumbItem } from './ThumbItem';
import { NavigationArrows } from './NavigationArrows';
import { getFallbackImage } from './fallbackImages';

export function PhotoSlider({images, className}: PhotoSliderProps) {
  const swiperRef = useRef<SwiperClass | null>(null)
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const thumbs = images.slice(1, 4);
  const hiddenCount = Math.max(0, images.length - 4);
  
  const isBeginning = activeIndex === 0
  const isEnd = activeIndex === images.length - 1

    const handleBeforeInit = (swiper: SwiperClass) => {
    swiperRef.current = swiper;
    setActiveIndex(swiper.activeIndex);
  };

  const handleSlideChange = (swiper: SwiperClass) => {
    setActiveIndex(swiper.activeIndex);
  };

  const handlePrev = () => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (activeIndex <= 0) return;
    swiper.slidePrev();
  };

  const handleNext = () => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (activeIndex >= images.length - 1) return;
    swiper.slideNext();
  };

  const handleThumbClick = (index: number) => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    swiper.slideTo(index);
  };

  const canNavigate = images.length > 1;

  const showThumbs = thumbs.length > 0

  const createImageErrorHandler =
    (fallbackSrc: string) => (event: SyntheticEvent<HTMLImageElement>) => {
      const img = event.currentTarget;
      if (!fallbackSrc || img.src === fallbackSrc) {
        img.onerror = null;
        return;
      }
      img.onerror = null;
      img.src = fallbackSrc;
    };

  return (
    <div className={clsx(styles.slider, className)}>
      <div className={styles.main}>
        <Swiper 
          className={styles.swiperRoot}
          modules={[A11y]}
          slidesPerView={1}
          allowTouchMove={canNavigate}
          onBeforeInit={handleBeforeInit}
          onSlideChange={handleSlideChange}
        >
          {images.map((image, index) => {
            const fallbackSrc = getFallbackImage(index);
            return (
              <SwiperSlide key={image.id}>
                <img
                  src={image.src}
                  alt={image.alt ?? "Photo"}
                  className={styles.mainImage}
                  loading="lazy"
                  onError={createImageErrorHandler(fallbackSrc)}
                />
              </SwiperSlide>
            );
          })}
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
              fallbackSrc={getFallbackImage(index + 1)}
            />
          ))}
          </div>
        )}
    </div>
  )

}
