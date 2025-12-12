import React, { useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { canUseDOM } from 'vtex.render-runtime'

import Close from './assets/close-x-button.svg'

const HANDLES = [
  'lgpd_container',
  'lgpd_p',
  'lgpd_a',
  'lgpd_div',
  'lgpd_button',
] as const

export function CookieScript() {
  if (!canUseDOM) {
    return <></>
  }
  const { handles } = useCssHandles(HANDLES)
  const [modal, setModal] = useState(true)

  function handleCookieScript() {
    window.localStorage.setItem('vtexio-adventures-lgpd:v0.0.1', 'true')
    setModal(false)
  }

  const lgpd = window.localStorage.getItem('vtexio-adventures-lgpd:v0.0.1')

  if (lgpd) {
    return null
  }

  return (
    <section>
      {modal && (
        <div className={handles.lgpd_container}>
          <div className={handles.lgpd_div}>
            <button
              className={handles.lgpd_button}
              onClick={handleCookieScript}
            >
              <img src={Close} alt="Fechar lgpd" />
            </button>
          </div>
          <p className={handles.lgpd_p}>
            Utilizamos cookies próprios e de terceiros com fins analíticos e
            para lhe mostrar anúcios relacionados com as suas preferências,
            segundo os seus hábitos e o seu perfil. Para mais informações, você
            pode visitar a nossa{' '}
            <a
              className={handles.lgpd_a}
              href="/politica-de-cookies"
              target="_blank"
            >
              Política de cookies
            </a>
            .
          </p>
        </div>
      )}
    </section>
  )
}
