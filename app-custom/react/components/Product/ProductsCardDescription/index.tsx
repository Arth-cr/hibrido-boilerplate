import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'

import { ProductBenefits } from '../../Home/ProductsCard/ProductBenefits'

interface ProductsVideoCardProps {
  productsCard: CardVideo[]
  active: boolean
}

type CardVideo = {
  lightMode: boolean
  videoLink: string
  productBenefits: BenefitsVideo[]
}

type BenefitsVideo = {
  benefitTitle: string
  perfumeTemplate: boolean
  benefitDescription: BenefitDescriptionVideo[]
}

type BenefitDescriptionVideo = {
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

export const ProductsCardDescription = ({
  productsCard,
  active,
}: ProductsVideoCardProps) => {
  if (!active) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES_ProductsCard)
  const { product } = useProduct() as Partial<ProductContextState>
  if (product?.categoryId !== '1') {
    return null
  }
  return (
    <section className={handles.ProductsCard}>
      {productsCard?.map(card => {
        return (
          <div
            key={card.videoLink}
            className={
              card.lightMode
                ? handles.ProductsCard_containerLight
                : handles.ProductsCard_containerDark
            }
          >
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
            <iframe
              width="495"
              height="878"
              id="videoPlayDesktop"
              src={`https://player.vimeo.com/video/${card.videoLink}?title=0&muted=1&autoplay=1&autopause=0&controls=0&loop=1&background=1`}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowTransparency
            />
          </div>
        )
      })}
    </section>
  )
}

ProductsCardDescription.schema = {
  title: 'Informações do Produto',
}
