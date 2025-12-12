import React from 'react'
import Slider from 'react-slick'
import { marked } from 'marked'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

import styles from './styles'

interface TipBenefitsProps {
  benefits: Benefits[]
}

type Benefits = {
  icon: string
  text: string
}

const HANDLES = [
  'TipBenefits_container',
  'TipBenefits_benefit',
  'TipBenefits_benefitText',
  'TipBenefits_benefitIcon',
  'TipBenefits_listOpen',
] as const

export const TipBenefits = ({ benefits }: TipBenefitsProps) => {
  if (!canUseDOM) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES)
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: 'linear',
  }

  function handleTipBenefits() {
    const list = document.querySelector(
      '.hibrido-adventures-custom-0-x-TipBenefits_container .slick-list'
    )

    list?.classList.toggle(handles.TipBenefits_listOpen)
  }

  return (
    <div className={styles.TipBenefits_container}>
      <Slider {...settings}>
        {benefits?.map(benefit => {
          const html = marked.parse(benefit.text)
          return (
            <div
              onClick={handleTipBenefits}
              key={`${benefit.icon}${benefit.text}`}
              className={handles.TipBenefits_benefit}
            >
              <img
                src={`${benefit.icon}`}
                alt=""
                className={handles.TipBenefits_benefitIcon}
              />
              <div
                className={handles.TipBenefits_benefitText}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          )
        })}
      </Slider>
    </div>
  )
}

TipBenefits.schema = {
  title: 'Tipbar de Benefícios',
}
