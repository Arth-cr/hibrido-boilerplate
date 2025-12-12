import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'

import { CollapsibleItem } from './CollapsibleItem'

export const HANDLES_CollapsibleInfos = [
  'CollapsibleInfos',
  'CollapsibleInfos_title',
  'CollapsibleInfos_text',
] as const

export const CollapsibleInfos = () => {
  const { handles } = useCssHandles(HANDLES_CollapsibleInfos)
  const { product } = useProduct() as Partial<ProductContextState>
  const productInfos = product?.specificationGroups?.find(
    item => item.name === 'Descrição Complementar'
  )

  return (
    <div className={handles.CollapsibleInfos}>
      {productInfos?.specifications?.map(item => {
        return (
          <CollapsibleItem
            key={item.name}
            title={item.name}
            text={item.values[0]}
          />
        )
      })}
    </div>
  )
}
