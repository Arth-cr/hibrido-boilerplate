import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { HANDLES_MINICART_FOOTER } from '..'

export const MinicartCloseButton = () => {
  const { handles } = useCssHandles(HANDLES_MINICART_FOOTER)

  function handleCloseMinicart() {
    const closeMinicart = document.querySelector(
      '.vtex-minicart-2-x-closeIconButton'
    ) as HTMLElement

    closeMinicart.click()
  }

  return (
    <button
      onClick={handleCloseMinicart}
      className={handles.minicartFooter_keepBuying}
    >
      Continuar comprando
    </button>
  )
}
