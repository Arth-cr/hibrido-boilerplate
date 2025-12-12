/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { HANDLES_MAIN_MENU } from '../..'
import { CustomLinksItem } from '../../typings/MainMenuTypes'

export const SubmenuItem = ({ name, order, href }: CustomLinksItem) => {
  const { handles } = useCssHandles(HANDLES_MAIN_MENU)

  return (
    // eslint-disable-next-line object-shorthand
    <li style={{ order: order }} className={handles.subMenuItem}>
      <a className={handles.subMenuItemLink} href={href}>
        {name}
      </a>
    </li>
  )
}
