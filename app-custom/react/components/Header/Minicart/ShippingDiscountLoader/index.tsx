import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useOrderForm } from 'vtex.order-manager/OrderForm'

import getFormattedPrice from '../../../../utils/getFormatedPrice'

const HANDLES = [
  'ShippingDiscountLoader',
  'ShippingDiscountLoader_text',
] as const

interface ShippingDiscountLoaderProps {
  valueRange: number
  active: boolean
}

export const ShippingDiscountLoader = ({
  valueRange,
  active,
}: ShippingDiscountLoaderProps) => {
  if (!active) {
    return null
  }
  const { orderForm }: OrderFormContext = useOrderForm()
  const { handles } = useCssHandles(HANDLES)

  const totalizer = orderForm?.value

  const range = valueRange - (totalizer || 0)

  const rangeFormated = range / 100

  const loaderPercentage = (range * 100) / valueRange

  const loaderPercentFormated = (loaderPercentage - 100) * -1
  return (
    <div className={handles.ShippingDiscountLoader}>
      <p className={handles.ShippingDiscountLoader_text}>
        {rangeFormated < 0
          ? 'Você acaba de ganhar'
          : `Faltam ${getFormattedPrice(rangeFormated)} para você ganhar`}{' '}
        <b>FRETE GRÁTIS!</b>
      </p>
      <span
        style={{
          width: `100%`,
          height: '6px',
          backgroundColor: '#d8dbde',
          display: 'block',
          borderRadius: '606px',
        }}
      >
        <span
          style={{
            width: `${Math.round(loaderPercentFormated)}%`,
            maxWidth: `100%`,
            height: '6px',
            backgroundColor: '#090a16',
            display: 'block',
            borderRadius: '606px',
          }}
        ></span>
      </span>
    </div>
  )
}

ShippingDiscountLoader.schema = {
  title: 'Desconto de frete grátis',
}
