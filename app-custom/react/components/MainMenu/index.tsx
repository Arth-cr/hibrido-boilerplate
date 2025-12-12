/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable global-require */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useDevice } from 'vtex.device-detector'

import { MenuItem } from './components/MenuItem'
import { MainMenuProps } from './typings/MainMenuTypes'

export const HANDLES_MAIN_MENU = [
  'mainMenu',
  'mainMenuContainer',
  'mainMenuItem',
  'mainMenuItemLink',
  'mainMenuItemLinkOpen',
  'subMenu',
  'subMenuOpen',
  'subMenuContainer',
  'subMenuContainerLinks',
  'subMenuItem',
  'subMenuItemLink',
  'seeAll',
  'imageMenuContainer',
  'imageMenuLink',
  'imageMenu',
  'imageMenuName',
  'blur',
  'mainMenu_mobileHeader',
  'mainMenu_mobileFooter',
  'mainMenu_mobileHamburguer',
  'mainMenu_mobileItem',
] as const

export const MainMenu = ({ customLinks }: MainMenuProps) => {
  const { handles } = useCssHandles(HANDLES_MAIN_MENU)
  const { isMobile } = useDevice()
  const [openMenu, setOpenMenu] = useState(false)

  if (isMobile) {
    return (
      <>
        <button
          className={handles.mainMenu_mobileHamburguer}
          onClick={() => setOpenMenu(true)}
        >
          <img src={require('./assets/icon-menu.svg')} alt="Menu Hamburger" />
        </button>

        {openMenu && (
          <>
            <span className={handles.blur}></span>
            <nav className={handles.mainMenu}>
              <div className={handles.mainMenu_mobileHeader}>
                <a className={handles.mainMenu_mobileItem} href="/login">
                  <img src={require('./assets/icon-login.svg')} alt="Login" />
                  Login
                </a>

                <button
                  className={handles.mainMenu_mobileItem}
                  onClick={() => setOpenMenu(false)}
                >
                  <img
                    src={require('./assets/icon-fechar.svg')}
                    alt="Fechar Menu Hamburger"
                  />
                </button>
              </div>
              <ul className={handles.mainMenuContainer}>
                {customLinks?.map((item: any, i: number) => {
                  return (
                    <MenuItem
                      name={item.name}
                      href={item.href}
                      key={i}
                      order={item.order}
                      banners={item.banners}
                      children={item.children}
                      hasChildren={item.hasChildren}
                    />
                  )
                })}
              </ul>
              <div className={handles.mainMenu_mobileFooter}>
                <a className={handles.mainMenu_mobileItem} href="#">
                  <img src={require('./assets/icon-lojas.svg')} alt="" />
                  Encontre uma Loja
                </a>
                <a className={handles.mainMenu_mobileItem} href="#">
                  <img src={require('./assets/icon-contact.svg')} alt="" />
                  Contato
                </a>
                <a className={handles.mainMenu_mobileItem} href="#">
                  <img src={require('./assets/icon-whatsapp.svg')} alt="" />
                  Compre pelo Whatsapp
                </a>
              </div>
            </nav>
          </>
        )}
      </>
    )
  }

  return (
    <nav className={handles.mainMenu}>
      <ul className={handles.mainMenuContainer}>
        {customLinks?.map((item: any, i: number) => {
          return (
            <MenuItem
              name={item.name}
              href={item.href}
              key={i}
              order={item.order}
              banners={item.banners}
              children={item.children}
              hasChildren={item.hasChildren}
            />
          )
        })}
      </ul>
    </nav>
  )
}

MainMenu.schema = {
  title: 'Menu Principal',
}
