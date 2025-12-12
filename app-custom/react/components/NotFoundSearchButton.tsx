import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

const HANDLES = ['NotFoundSearchButton'] as const

export const NotFoundSearchButton = () => {
  if (!canUseDOM) {
    return <></>
  }

  const { handles } = useCssHandles(HANDLES)

  function handleSearch() {
    const buttonSearch = document.querySelector(
      '.vtex-store-components-3-x-searchBarIcon--not-found-search--external-search'
    ) as HTMLElement

    buttonSearch?.click()
  }

  return (
    <button className={handles.NotFoundSearchButton} onClick={handleSearch}>
      Pesquisar
    </button>
  )
}
