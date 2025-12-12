/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'
import { useCssHandles } from 'vtex.css-handles'

const HANDLES_SHELF_IMAGE = ['shelfImageConatiner', 'shelfImage'] as const

export const ShelfImage = () => {
  const { selectedItem } = useProduct() as Partial<ProductContextState>

  const { handles } = useCssHandles(HANDLES_SHELF_IMAGE)

  const images = selectedItem?.images.filter(item => {
    return (
      item.imageLabel === 'Frente' ||
      item.imageLabel === 'Costas' ||
      item.imageLabel === 'FRENTE' ||
      item.imageLabel === 'COSTAS'
    )
  })

  console.log(selectedItem?.images)

  return (
    <div>
      <div className={handles.shelfImageConatiner}>
        {images ? (
          images?.map((item, i) => {
            return (
              <img
                className={handles.shelfImage}
                key={i}
                src={item.imageUrl}
                alt={item.imageLabel}
              />
            )
          })
        ) : (
          <>teste</>
        )}
      </div>
    </div>
  )
}
