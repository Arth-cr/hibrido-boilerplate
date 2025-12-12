/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useDevice } from 'vtex.device-detector'

import { HANDLES_MAIN_MENU } from '../..'
import {
  CustomLinksItem,
  CustomLinks,
  MenuBanners,
} from '../../typings/MainMenuTypes'
import { SubmenuItem } from '../SubMenu'

export const MenuItem = ({
  name,
  href,
  order,
  banners,
  children,
  seeAll,
  hasChildren,
}: CustomLinks) => {
  const { handles } = useCssHandles(HANDLES_MAIN_MENU)
  const { isMobile } = useDevice()

  if (isMobile) {
    return (
      <li style={{ order }} className={handles.mainMenuItem}>
        <a
          href={href}
          className={`${handles.mainMenuItemLink} ${handles.mainMenuItemLinkOpen}`}
        >
          {name}
        </a>
        {hasChildren && (
          <div className={`${handles.subMenu} ${handles.subMenuOpen}`}>
            <ul className={handles.subMenuContainer}>
              <div className={handles.subMenuContainerLinks}>
                {children?.map((item: CustomLinksItem, i: number) => {
                  return (
                    <SubmenuItem
                      name={item.name}
                      href={item.href}
                      order={item.order}
                      key={i}
                    />
                  )
                })}
              </div>
            </ul>
          </div>
        )}
      </li>
    )
  }

  return (
    // eslint-disable-next-line object-shorthand
    <li style={{ order: order }} className={handles.mainMenuItem}>
      <a className={handles.mainMenuItemLink} href={href}>
        {name}
      </a>
      {hasChildren && (
        <div className={handles.subMenu}>
          <ul className={handles.subMenuContainer}>
            <div className={handles.subMenuContainerLinks}>
              {children?.map((item: CustomLinksItem, i: number) => {
                return (
                  <SubmenuItem
                    name={item.name}
                    href={item.href}
                    order={item.order}
                    key={i}
                  />
                )
              })}
              {seeAll && (
                <a className={handles.seeAll} href={seeAll}>
                  Ver tudo
                </a>
              )}
            </div>

            <div className={handles.imageMenuContainer}>
              {banners?.map((item: MenuBanners) => {
                return (
                  <a
                    className={handles.imageMenuLink}
                    href={item?.link}
                    key={item?.link}
                  >
                    <img
                      className={handles.imageMenu}
                      src={item?.image}
                      alt={item?.name}
                    />
                    <h2 className={handles.imageMenuName}>{item.name}</h2>
                  </a>
                )
              })}
            </div>
          </ul>
        </div>
      )}
    </li>
  )
}
