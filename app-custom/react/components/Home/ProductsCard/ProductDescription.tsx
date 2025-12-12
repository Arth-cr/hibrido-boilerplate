import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { Card, HANDLES_ProductsCard } from './index'

export const ProductDescription = (props: Card) => {
  const { handles } = useCssHandles(HANDLES_ProductsCard)

  return (
    <div className={handles.ProductsCard_description}>
      <img
        src={props.productImage}
        alt={props.productName}
        style={{ maxWidth: '230px' }}
      />
      <h2 className={handles.ProductsCard_descriptionName}>
        {props.productName}
      </h2>
      <div
        className={handles.ProductsCard_descriptionText}
        dangerouslySetInnerHTML={{ __html: props.productDescription }}
      />
      <a
        href={props.productLink}
        className={handles.ProductsCard_descriptionButton}
      >
        Comprar
      </a>
    </div>
  )
}
