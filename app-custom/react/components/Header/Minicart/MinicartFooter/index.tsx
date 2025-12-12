import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import { canUseDOM } from 'vtex.render-runtime'

import getFormattedPrice from '../../../../utils/getFormatedPrice'
import { Cupom } from './Cupom'
import { MinicartCloseButton } from './MinicartCloseButton'
import { Shipping } from './Shipping'

export const HANDLES_MINICART_FOOTER = [
  'minicartFooter',
  'minicartFooter_totalizers',
  'minicartFooter_totalizersTotal',
  'minicartFooter_totalizersText',
  'minicartFooter_totalizersFrete',
  'minicartFooter_keepBuying',
] as const

interface MinicartFooterProps {
  children: React.ReactElement
}

interface TotalizersProps {
  label: string
  price?: number
  className?: string
}

export const MinicartFooter = ({ children }: MinicartFooterProps) => {
  if (!canUseDOM) {
    return <></>
  }
  const { orderForm }: OrderFormContext = useOrderForm()
  const { handles } = useCssHandles(HANDLES_MINICART_FOOTER)

  function Totalizers({ label, price, className }: TotalizersProps) {
    if (price === undefined) {
      return null
    }

    if (price === 0) {
      return (
        <div className={className}>
          <span className={handles.minicartFooter_totalizersFrete}>
            Frete Grátis
          </span>
        </div>
      )
    }

    const formatPrice = price / 100
    return (
      <div className={className}>
        <span className={handles.minicartFooter_totalizersText}>{label}</span>
        <span className={handles.minicartFooter_totalizersText}>
          {getFormattedPrice(formatPrice)}
        </span>
      </div>
    )
  }

  const subtotalItemPrice = orderForm?.totalizers.find(
    item => item.id === 'Items'
  )

  return (
    <footer className={handles.minicartFooter}>
      <Cupom />
      <Shipping />
      <Totalizers
        label="Subtotal"
        price={subtotalItemPrice?.value}
        className={handles.minicartFooter_totalizers}
      />
      <Totalizers
        label="Total"
        price={orderForm?.value}
        className={handles.minicartFooter_totalizersTotal}
      />
      {children}
      <MinicartCloseButton />
    </footer>
  )
}
