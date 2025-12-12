import React, { useEffect } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

import styles from './styles.css'

const HANDLES_CUSTOM = ['scrollHeader']

export const CustomStyles = () => {
  if (!canUseDOM) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES_CUSTOM)
  const home = window.location.pathname === '/'
  const header = document.querySelector(
    '.vtex-store-header-2-x-headerStickyRow--header-menu'
  )
  function handleScroll() {
    if (window.scrollY === 0) {
      header?.classList.add(handles.scrollHeader)
    } else {
      header?.classList.remove(handles.scrollHeader)
    }
  }

  if (home) {
    window.addEventListener('scroll', handleScroll)

    useEffect(() => {
      handleScroll()
    }, [])
  }

  return <div className={styles.dn}></div>
}
