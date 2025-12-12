import React, { useEffect, useState } from 'react'
import { canUseDOM } from 'vtex.render-runtime'
import { useDevice } from 'vtex.device-detector'

import styles from './styles.css'
import { CustomStoreNewsletter } from './Newsletter'
import { usePopupNewsContext } from '../../../contexts/PopupNewsContext/PopupNewsContext'
import { PopupNewsletterProps } from './index'

export const PopupContent = ({
  img,
  imgSucess,
  text,
  warning,
  successMessage,
}: PopupNewsletterProps) => {
  const { state } = usePopupNewsContext()
  if (!canUseDOM) {
    return <></>
  }
  const { isMobile } = useDevice()
  const [active, setActive] = useState(false)

  function handlePopup() {
    window.localStorage.setItem(
      'vtexio-adventure-PopupNewsletter:v.0.0.1',
      'true'
    )
    setActive(false)
  }

  const PopupNewsletterStorage = window.localStorage.getItem(
    'vtexio-adventure-PopupNewsletter:v.0.0.1'
  )

  useEffect(() => {
    setTimeout(() => setActive(true), 3000)
  }, [])

  if (!active) {
    return null
  }

  if (PopupNewsletterStorage) {
    return <></>
  }

  if (isMobile) {
    return (
      <div className={styles.PopupNewsletter}>
        <div
          onClick={handlePopup}
          className={styles.PopupNewsletter_close}
        ></div>
        <div className={styles.PopupNewsletter_container}>
          <div className={styles.PopupNewsletter_newsletter}>
            <button
              className={styles.PopupNewsletter_closeButton}
              onClick={handlePopup}
            ></button>
            <CustomStoreNewsletter
              text={text}
              successMessage={successMessage}
              warning={warning}
            />
            {state.sucess && (
              <button
                className={styles.PopupNewsletter_closeSucessButton}
                onClick={handlePopup}
              >
                ir às compras
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.PopupNewsletter}>
      <div onClick={handlePopup} className={styles.PopupNewsletter_close}></div>
      <div className={styles.PopupNewsletter_container}>
        <img src={state.sucess ? imgSucess : img} alt="" />
        <div
          className={`${styles.PopupNewsletter_newsletter} ${
            state.sucess && styles.PopupNewsletter_newsletterSucess
          }`}
        >
          <button
            className={styles.PopupNewsletter_closeButton}
            onClick={handlePopup}
          ></button>
          <CustomStoreNewsletter
            text={text}
            successMessage={successMessage}
            warning={warning}
          />
          {state.sucess && (
            <button
              className={styles.PopupNewsletter_closeSucessButton}
              onClick={handlePopup}
            >
              ir às compras
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
