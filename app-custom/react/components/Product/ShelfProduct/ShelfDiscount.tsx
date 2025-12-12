/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'
import { useCssHandles } from 'vtex.css-handles'

const HANDLES_SHELF_DISCOUNT = ['shelfDiscount'] as const

export const ShelfDiscount = () => {
  const { selectedItem } = useProduct() as Partial<ProductContextState>

  const { handles } = useCssHandles(HANDLES_SHELF_DISCOUNT)

  const ListPrice = selectedItem?.sellers[0].commertialOffer.ListPrice as number
  const Price = selectedItem?.sellers[0].commertialOffer.Price as number

  const total = (Price * -100) / ListPrice + 100

  if (total === 0) {
    return null
  }

  return <span className={handles.shelfDiscount}>{Math.round(total)}% off</span>
}
