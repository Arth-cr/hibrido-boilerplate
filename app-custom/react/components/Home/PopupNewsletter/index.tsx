import React from 'react'

import { PopupNewsProvider } from '../../../contexts/PopupNewsContext/PopupNewsContext'
import { PopupContent } from './PopupContent'

export interface PopupNewsletterProps {
  img: string
  imgSucess: string
  text: string
  warning: string
  successMessage: string
}

export const PopupNewsletter = ({
  img,
  imgSucess,
  text,
  warning,
  successMessage,
}: PopupNewsletterProps) => {
  return (
    <PopupNewsProvider>
      <PopupContent
        img={img}
        imgSucess={imgSucess}
        text={text}
        warning={warning}
        successMessage={successMessage}
      />
    </PopupNewsProvider>
  )
}

PopupNewsletter.schema = {
  title: 'Popup Boas Vindas',
}
