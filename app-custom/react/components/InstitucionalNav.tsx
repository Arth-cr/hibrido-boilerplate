import React, { useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { useDevice } from 'vtex.device-detector'
import { canUseDOM } from 'vtex.render-runtime'

interface InstitucionalNavProps {
  links: Links[]
}

type Links = {
  href: string
  title: string
}

const HANDLES = [
  'InstitucionalNav_container',
  'InstitucionalNav_containerOpen',
  'InstitucionalNav_containerMobile',
  'InstitucionalNav_containerMobileOpen',
  'InstitucionalNav_title',
  'InstitucionalNav_links',
  'InstitucionalNav_linkSelected',
  'InstitucionalNav_linksContainer',
] as const

export const InstitucionalNav = ({ links }: InstitucionalNavProps) => {
  if (!canUseDOM) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES)
  const path = window?.location?.pathname
  const [active, setActive] = useState(false)

  const { isMobile } = useDevice()

  const selected = links.filter(item => item.href === path)

  if (isMobile) {
    return (
      <div style={{ position: 'relative', display: 'flex' }}>
        <button
          className={`${handles.InstitucionalNav_containerMobile} ${
            handles.InstitucionalNav_linkSelected
          } ${active && handles.InstitucionalNav_containerMobileOpen}`}
          onClick={() => setActive(!active)}
        >
          {selected[0].title}
        </button>
        <div
          className={`${handles.InstitucionalNav_container} ${
            active ? handles.InstitucionalNav_containerOpen : ''
          }`}
        >
          <div className={handles.InstitucionalNav_linksContainer}>
            {links?.map((item: Links) => {
              return (
                <a
                  className={`${handles.InstitucionalNav_links} ${
                    path === item.href
                      ? handles.InstitucionalNav_linkSelected
                      : ''
                  }`}
                  href={item.href}
                  key={item.href}
                >
                  {item.title}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${handles.InstitucionalNav_container}`}>
      <div className={handles.InstitucionalNav_linksContainer}>
        {links?.map((item: Links) => {
          return (
            <a
              className={`${handles.InstitucionalNav_links} ${
                path === item.href ? handles.InstitucionalNav_linkSelected : ''
              }`}
              href={item.href}
              key={item.href}
            >
              {item.title}
            </a>
          )
        })}
      </div>
    </div>
  )
}

InstitucionalNav.schema = {
  title: 'Botões de navegação institucional',
}
