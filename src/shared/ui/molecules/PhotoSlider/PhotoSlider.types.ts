export type PhotoSliderImage = {
  id: string;
  src: string;
  alt?: string;
}

export type PhotoSliderProps = {
  images: PhotoSliderImage[];
  className?: string;
}