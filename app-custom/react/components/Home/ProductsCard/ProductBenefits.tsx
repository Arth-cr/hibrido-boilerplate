import React from 'react'
import { marked } from 'marked'
import { useCssHandles } from 'vtex.css-handles'

import { Benefits, HANDLES_ProductsCard } from './index'

export const ProductBenefits = (props: Benefits) => {
  const { handles } = useCssHandles(HANDLES_ProductsCard)
  return (
    <div
      className={
        props.perfumeTemplate
          ? handles.ProductsCard_perfumeContainer
          : handles.ProductsCard_benefitContainer
      }
    >
      <h4 className={handles.ProductsCard_benefitContainerTitle}>
        {props.benefitTitle}
      </h4>
      <div className={handles.ProductsCard_benefitItemContainer}>
        {props.benefitDescription?.map(description => {
          const descriptionText = marked.parse(description.description)
          return (
            <div
              className={handles.ProductsCard_benefitItem}
              key={`Description-${Math.random()}`}
            >
              <img src={description.icon} alt="" />
              <div
                className={handles.ProductsCard_benefitText}
                dangerouslySetInnerHTML={{
                  __html: descriptionText,
                }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
