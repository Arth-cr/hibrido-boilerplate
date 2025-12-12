import React from 'react'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'

import styles from './styles.css'

declare let ICON: any

const ICONS = {
  'Ácido Hialurônico Multimolecular': 'ShelfBenefitsIcons_Acido',
  Niacinamida: 'ShelfBenefitsIcons_NiacinamidaIcon',
  'Extrato Orgânico de Edelweiss': 'ShelfBenefitsIcons_Extrato',
  'Ativo biotecnológico Pepha®-Ctive': 'ShelfBenefitsIcons_Ativo',
  'Vitamina E': 'ShelfBenefitsIcons_Vitamina',
} as typeof ICON

export const ShelfBenefitsIcons = () => {
  const { product } = useProduct() as Partial<ProductContextState>

  const benefits = product?.properties.find(
    item => item.name === 'Ícones Vitrine'
  )

  return (
    <div className={styles.ShelfBenefitsIcons}>
      {benefits?.values?.map(item => {
        return (
          <div
            key={`${item}-${Math.random}`}
            className={styles.ShelfBenefitsIcons_iconContainer}
          >
            <span className={`${ICONS[item]}`}></span>
            <p className={styles.ShelfBenefitsIcons_text}>{item}</p>
          </div>
        )
      })}
    </div>
  )
}
