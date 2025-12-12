/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable global-require */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useDevice } from 'vtex.device-detector'
import { useOrderForm } from 'vtex.order-manager/OrderForm'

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
  'mainMenu_mobileLoginListLinks',
  'mainMenu_mobileLoginLinks',
  'mainMenu_mobileLoginLinksLogout',
  'MobileEffect_closed',
  'MobileEffect_opened',
] as const

export const MainMenu = ({ customLinks }: MainMenuProps) => {
  const { orderForm } = useOrderForm()
  const { handles } = useCssHandles(HANDLES_MAIN_MENU)
  const { isMobile } = useDevice()
  const [openMenu, setOpenMenu] = useState(false)

  if (isMobile) {
    return (
      <>
        <button
          className={handles.mainMenu_mobileHamburguer}
          onClick={() => setOpenMenu(true)}
        ></button>

        <div
          className={`${handles.MobileEffect_closed} ${
            openMenu && handles.MobileEffect_opened
          }`}
        >
          <span
            onClick={() => setOpenMenu(false)}
            className={handles.blur}
          ></span>
          <nav className={handles.mainMenu}>
            <div className={handles.mainMenu_mobileHeader}>
              {orderForm.loggedIn ? (
                <div>
                  <p className={handles.mainMenu_mobileItem}>
                    <img src={require('./assets/icon-login.svg')} alt="Login" />{' '}
                    Olá,{' '}
                    {orderForm.clientProfileData.firstName
                      ? orderForm.clientProfileData.firstName
                      : orderForm.clientProfileData.email}
                  </p>

                  <ul>
                    <li className={handles.mainMenu_mobileLoginListLinks}>
                      <a
                        className={handles.mainMenu_mobileLoginLinks}
                        href="/account#/profile"
                      >
                        Minha Conta
                      </a>
                    </li>
                    <li className={handles.mainMenu_mobileLoginListLinks}>
                      <a
                        className={handles.mainMenu_mobileLoginLinks}
                        href="/account#/orders"
                      >
                        Meus Pedidos
                      </a>
                    </li>
                    <li className={handles.mainMenu_mobileLoginListLinks}>
                      <a
                        className={handles.mainMenu_mobileLoginLinksLogout}
                        href="/account#/profile"
                      >
                        Sair
                      </a>
                    </li>
                  </ul>
                </div>
              ) : (
                <a className={handles.mainMenu_mobileItem} href="/login">
                  <img src={require('./assets/icon-login.svg')} alt="Login" />
                  Login/Cadastro
                </a>
              )}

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
          </nav>
        </div>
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
