import React, { useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

const HANDLES = [
  'SearchCustom_opened',
  'SearchCustom_iconOpen',
  'SearchCustom_iconClose',
  'scrollHeader',
] as const

export const SearchButton = () => {
  if (!canUseDOM) {
    return <></>
  }
  const [active, setActive] = useState(false)
  const { handles } = useCssHandles(HANDLES)

  function handleSearchContainer() {
    const search = document.querySelector(
      '.vtex-store-components-3-x-searchBarContainer'
    )
    const header = document.querySelector(
      '.vtex-store-header-2-x-headerStickyRow--header-menu'
    )

    if (window.scrollY === 0 && window.location.pathname === '/') {
      header?.classList.toggle(handles.scrollHeader)
    }

    search?.classList.toggle(handles.SearchCustom_opened)
    setActive(!active)
  }

  return (
    <button
      className={`${
        active ? handles.SearchCustom_iconOpen : handles.SearchCustom_iconClose
      }`}
      onClick={handleSearchContainer}
    ></button>
  )
}
