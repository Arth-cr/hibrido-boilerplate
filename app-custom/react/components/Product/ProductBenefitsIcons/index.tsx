import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'

const HANDLES = [
  'ProductBenefitsIcons',
  'ProductBenefitsIcons_iconContainer',
  'ProductBenefitsIcons_text',
] as const

export const ProductBenefitsIcons = () => {
  const { handles } = useCssHandles(HANDLES)
  const { product } = useProduct() as Partial<ProductContextState>
  const benefits = product?.properties.find(
    item => item.name === 'Ícones Produto'
  )
  return (
    <div className={handles.ProductBenefitsIcons}>
      {benefits?.values?.map(item => {
        const icon = item
          .replace(/ /g, '')
          .replace('ç', 'c')
          .replace('ã', 'a')
          .replace('á', 'a')
          .replace('ê', 'e')
          .toLocaleLowerCase()

        return (
          <div
            className={handles.ProductBenefitsIcons_iconContainer}
            key={`${item}-${Math.random()}`}
          >
            <img src={`/arquivos/${icon}-icon.png`} alt={item} />
            <p className={handles.ProductBenefitsIcons_text}>{item}</p>
          </div>
        )
      })}
    </div>
  )
}
