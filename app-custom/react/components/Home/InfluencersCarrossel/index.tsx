import React from 'react'
import Slider from 'react-slick'
import { useCssHandles } from 'vtex.css-handles'
import { useDevice } from 'vtex.device-detector'

interface InfluencersCarrosselProps {
  influencer: Influencers[]
  active: boolean
}

type Influencers = {
  image: string
  name: string
  link: string
}

interface ArrowProps {
  className?: string
  onClick?: () => void
}

const HANDLES = [
  'InfluencersCarrossel_container',
  'InfluencersCarrossel_title',
  'InfluencersCarrossel_influencerContainer',
  'InfluencersCarrossel_influencerImage',
  'InfluencersCarrossel_influencerName',
  'InfluencersCarrossel_arrowLeft',
  'InfluencersCarrossel_arrowRight',
] as const

const PrevArrow = ({ className, onClick }: ArrowProps) => {
  const { handles } = useCssHandles(HANDLES)
  return (
    <div
      className={`${handles.InfluencersCarrossel_arrowLeft} ${className}`}
      onClick={onClick}
    >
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
                fill="#fff"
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
  const { handles } = useCssHandles(HANDLES)

  return (
    <div
      className={`${handles.InfluencersCarrossel_arrowRight} ${className}`}
      onClick={onClick}
    >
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
                fill="#fff"
                d="M14.784 11.492a.615.615 0 0 1 .44-.182c.166 0 .322.064.438.181l5.906 5.907a.62.62 0 0 1 0 .879l-5.906 5.906a.636.636 0 0 1-.878 0 .618.618 0 0 1 0-.88l5.466-5.465-5.466-5.468a.616.616 0 0 1 0-.878z"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export const InfluencersCarrossel = ({
  influencer,
  active,
}: InfluencersCarrosselProps) => {
  if (!active) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES)
  const { isMobile } = useDevice()
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: 'linear',
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  }
  const settingsMobile = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: 'linear',
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  }

  if (isMobile) {
    return (
      <section className={handles.InfluencersCarrossel_container}>
        <h1 className={handles.InfluencersCarrossel_title}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </h1>
        <Slider {...settingsMobile}>
          {influencer.map(({ image, name, link }: Influencers) => {
            return (
              <a
                href={link}
                target="_blank"
                className={handles.InfluencersCarrossel_influencerContainer}
              >
                <img
                  src={image}
                  alt={name}
                  className={handles.InfluencersCarrossel_influencerImage}
                />
                <p className={handles.InfluencersCarrossel_influencerName}>
                  {name}
                </p>
              </a>
            )
          })}
        </Slider>
      </section>
    )
  }
  return (
    <section className={handles.InfluencersCarrossel_container}>
      <h1 className={handles.InfluencersCarrossel_title}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </h1>
      <Slider {...settings}>
        {influencer.map(({ image, name, link }: Influencers) => {
          return (
            <a
              href={link}
              target="_blank"
              className={handles.InfluencersCarrossel_influencerContainer}
            >
              <img
                src={image}
                alt={name}
                className={handles.InfluencersCarrossel_influencerImage}
              />
              <p className={handles.InfluencersCarrossel_influencerName}>
                {name}
              </p>
            </a>
          )
        })}
      </Slider>
    </section>
  )
}

InfluencersCarrossel.schema = {
  title: 'Carrossel dos Influencers',
}
