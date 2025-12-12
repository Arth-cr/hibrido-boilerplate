import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

const CSS_HANDLES = ['exemple'] as const

export const Exemple = () => {
  const { handles } = useCssHandles(CSS_HANDLES)
  return <h1 className={handles.exemple}>Hello World</h1>
}
