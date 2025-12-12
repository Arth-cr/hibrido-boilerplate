/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

import Sacola from './assets/icon-sacola.svg'

const HANDLES = ['minicartButton', 'invertedImage']

export const MinicartButton = () => {
  if (!canUseDOM) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES)

  function handleMinicart() {
    const minicart = document.querySelector(
      '.vtex-minicart-2-x-minicartContainer .vtex-minicart-2-x-openIconContainer'
    ) as HTMLElement

    minicart?.click()
  }

  return (
    <button className={handles.minicartButton} onClick={handleMinicart}>
      <img
        className={handles.invertedImage}
        // eslint-disable-next-line global-require, @typescript-eslint/no-require-imports
        src={Sacola}
        alt="Sacola"
      />
    </button>
  )
}
