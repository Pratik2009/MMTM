import React, { useEffect, useState } from 'react'
import styles from './slider.module.css'

// Slider Data
const sliderData = [
  {
    id: 1,
    image: '/img/slider1.jpg',
    alt: 'Merck Foundation Slider 1',
  },
  {
    id: 2,
    image: '/img/slider2.webp',
    alt: 'Merck Foundation Slider 2',
  },
  {
    id: 3,
    image: '/img/slider3.webp',
    alt: 'Merck Foundation Slider 3',
  },
]

function Slider() {
  const [activeIndex, setActiveIndex] = useState(0)

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Previous Slide
  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? sliderData.length - 1 : prev - 1
    )
  }

  // Next Slide
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % sliderData.length)
  }

  return (
    <div className={styles.container}>
      <div className={styles.carousel} id="demo">
        {/* Carousel Viewport */}
        <div className={styles.carouselInner}>
          <div
            className={styles.carouselTrack}
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {sliderData.map((slide) => (
              <div key={slide.id} className={styles.carouselItem}>
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width="1100"
                  height="500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Previous Button */}
        <button
          className={`${styles.carouselControl} ${styles.prev}`}
          onClick={prevSlide}
          type="button"
          aria-label="Previous slide"
        >
          <span className={styles.prevIcon} />
        </button>

        {/* Next Button */}
        <button
          className={`${styles.carouselControl} ${styles.next}`}
          onClick={nextSlide}
          type="button"
          aria-label="Next slide"
        >
          <span className={styles.nextIcon} />
        </button>
      </div>
    </div>
  )
}

export default Slider
