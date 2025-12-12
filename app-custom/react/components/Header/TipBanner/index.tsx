import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

interface TipBannerProps {
  image: string
  text: string
  link: string
  active: boolean
}

const HANDLES = [
  'TipBanner_container',
  'TipBanner_text',
  'TipBanner_link',
] as const

export const TipBanner = ({ image, text, link, active }: TipBannerProps) => {
  if (!active) {
    return null
  }
  const { handles } = useCssHandles(HANDLES)

  return (
    <div
      style={{ backgroundImage: `url(${image})` }}
      className={handles.TipBanner_container}
    >
      <p className={handles.TipBanner_text}>{text}</p>
      <a className={handles.TipBanner_link} href={link}>
        Eu quero!
      </a>
    </div>
  )
}

TipBanner.schema = {
  title: 'Banner Header',
}
