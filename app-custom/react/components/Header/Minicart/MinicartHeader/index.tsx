/* eslint-disable global-require */
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import { canUseDOM } from 'vtex.render-runtime'
import { useCssHandles } from 'vtex.css-handles'

import Sacola from './assets/icon-sacola.svg'
import CloseIcon from './assets/close-icon-minicart.svg'

const HANDLES_MINICART = [
  'minicartHeader',
  'minicartHeader_closeButton',
  'minicartHeader_text',
  'minicartHeader_package',
  'minicartHeader_itemsCount',
] as const

export const MinicartHeader = () => {
  const { orderForm }: OrderFormContext = useOrderForm()
  const { handles } = useCssHandles(HANDLES_MINICART)
  if (!canUseDOM) {
    return <></>
  }

  function handleCloseMinicart() {
    const closeMinicart = document.querySelector(
      '.vtex-minicart-2-x-closeIconButton'
    ) as HTMLElement

    closeMinicart.click()
  }

  return (
    <section className={handles.minicartHeader}>
      <button
        className={handles.minicartHeader_closeButton}
        onClick={handleCloseMinicart}
      >
        <img src={CloseIcon} alt="Fechar minicart" />
      </button>
      <h2 className={handles.minicartHeader_text}>Sacola</h2>
      <p className={handles.minicartHeader_package}>
        <img src={Sacola} alt="" />
        <span className={handles.minicartHeader_itemsCount}>
          {orderForm.items.length}
        </span>
      </p>
    </section>
  )
}
