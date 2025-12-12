import React from 'react'
import Slider from 'react-slick'
import { useDevice } from 'vtex.device-detector'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'

import styles from './styles'

interface ArrowProps {
  className?: string
  onClick?: () => void
}

const PrevArrow = ({ className, onClick }: ArrowProps) => {
  return (
    <div className={className} onClick={onClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="35"
        height="35"
        viewBox="0 0 35 35"
      >
        <g>
          <g>
            <g>
              <path
                fill="#090a16"
                d="M0 17.5C0 7.835 7.835 0 17.5 0S35 7.835 35 17.5 27.165 35 17.5 35 0 27.165 0 17.5z"
              />
            </g>
            <g>
              <path
                fill="#FFF"
                d="M14.784 11.492a.615.615 0 0 1 .44-.182c.166 0 .322.064.438.181l5.906 5.907a.62.62 0 0 1 0 .879l-5.906 5.906a.636.636 0 0 1-.878 0 .618.618 0 0 1 0-.88l5.466-5.465-5.466-5.468a.616.616 0 0 1 0-.878z"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

const NextArrow = ({ className, onClick }: ArrowProps) => {
  return (
    <div className={className} onClick={onClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="35"
        height="35"
        viewBox="0 0 35 35"
      >
        <g>
          <g>
            <g>
              <path
                fill="#090a16"
                d="M0 17.5C0 7.835 7.835 0 17.5 0S35 7.835 35 17.5 27.165 35 17.5 35 0 27.165 0 17.5z"
              />
            </g>
            <g>
              <path
                fill="#FFF"
                d="M14.784 11.492a.615.615 0 0 1 .44-.182c.166 0 .322.064.438.181l5.906 5.907a.62.62 0 0 1 0 .879l-5.906 5.906a.636.636 0 0 1-.878 0 .618.618 0 0 1 0-.88l5.466-5.465-5.466-5.468a.616.616 0 0 1 0-.878z"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export const ProductImages = () => {
  const products = useProduct() as Partial<ProductContextState>
  const { isMobile } = useDevice()

  const settingsDesktop = {
    dots: false,
    arrows: true,
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: 'linear',
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  }

  const settingsMobile = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: 'linear',
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  }

  const settings = isMobile ? settingsMobile : settingsDesktop
  return (
    <div className={styles.ProductImages}>
      <Slider {...settings}>
        {products.selectedItem?.images.map(image => {
          return (
            <img
              src={image.imageUrl}
              alt={image.imageLabel}
              key={image.imageId}
            />
          )
        })}
        {products.selectedItem?.images.map(image => {
          return (
            <img
              src={image.imageUrl}
              alt={image.imageLabel}
              key={image.imageId}
            />
          )
        })}
      </Slider>
    </div>
  )
}
