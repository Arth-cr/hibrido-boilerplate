import { marked } from 'marked'
import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { ProductBenefits } from './ProductBenefits'
import { ProductDescription } from './ProductDescription'

interface ProductsCardProps {
  productsCard: Card[]
}

export type Card = {
  lightMode: boolean
  productImage: string
  productName: string
  productDescription: string
  productLink: string
  productBenefits: Benefits[]
}

export type Benefits = {
  benefitTitle: string
  perfumeTemplate: boolean
  benefitDescription: BenefitDescription[]
}

type BenefitDescription = {
  icon: string
  description: string
}

export const HANDLES_ProductsCard = [
  'ProductsCard',
  'ProductsCard_title',
  'ProductsCard_containerLight',
  'ProductsCard_containerDark',
  'ProductsCard_benefits',
  'ProductsCard_description',
  'ProductsCard_benefitsTitle',
  'ProductsCard_descriptionName',
  'ProductsCard_descriptionText',
  'ProductsCard_descriptionButton',
  'ProductsCard_benefitContainer',
  'ProductsCard_perfumeContainer',
  'ProductsCard_benefitContainerTitle',
  'ProductsCard_benefitItemContainer',
  'ProductsCard_benefitItem',
  'ProductsCard_benefitText',
] as const

export const ProductsCard = ({ productsCard }: ProductsCardProps) => {
  const { handles } = useCssHandles(HANDLES_ProductsCard)
  return (
    <section className={handles.ProductsCard}>
      <h1 className={handles.ProductsCard_title}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </h1>
      {productsCard?.map(card => {
        const productDescription = marked.parse(card.productDescription)
        return (
          <div
            key={card.productLink}
            className={
              card.lightMode
                ? handles.ProductsCard_containerLight
                : handles.ProductsCard_containerDark
            }
          >
            <ProductDescription
              lightMode={card.lightMode}
              productImage={card.productImage}
              productName={card.productName}
              productBenefits={card.productBenefits}
              productDescription={productDescription}
              productLink={card.productLink}
            />
            <div className={handles.ProductsCard_benefits}>
              {card.productBenefits?.map(benefit => {
                return (
                  <ProductBenefits
                    key={benefit.benefitTitle}
                    benefitDescription={benefit.benefitDescription}
                    benefitTitle={benefit.benefitTitle}
                    perfumeTemplate={benefit.perfumeTemplate}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </section>
  )
}

ProductsCard.schema = {
  title: 'Informações do Produto',
}
