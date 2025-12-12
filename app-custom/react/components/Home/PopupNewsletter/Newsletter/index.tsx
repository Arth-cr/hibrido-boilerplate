import React, { useEffect } from 'react'
import {
  Newsletter,
  FormEmailInput,
  FormSubmit,
  FormNameInput,
} from 'vtex.store-newsletter'
import { canUseDOM } from 'vtex.render-runtime'

import { usePopupNewsContext } from '../../../../contexts/PopupNewsContext/PopupNewsContext'
import style from '../styles.css'
import Logo from '../assets/logo.png'

export interface NewsletterSuccessProps {
  subscribedUserData: {
    email: string
    name: string
  }
}

interface CustomStoreNewsletterProps {
  text: string
  warning?: string
  successMessage: string
}

const NewsletterSucess = () => {
  const { dispatch } = usePopupNewsContext()

  useEffect(() => {
    dispatch({
      type: 'SET_STATE',
      value: true,
    })
  }, [])

  return <></>
}

export function CustomStoreNewsletter({
  text,
  warning,
  successMessage,
}: CustomStoreNewsletterProps): JSX.Element {
  if (!canUseDOM) {
    return <></>
  }
  const { state } = usePopupNewsContext()
  const _props = {
    newslettersubmit: {
      submitButtonLabel: 'cadastrar',
    },
    FormEmailInput: {
      placeholderText: 'Digite seu e-mail',
    },
    FormNameInput: {
      placeholderText: 'Digite seu nome',
    },
  }

  return (
    <>
      <Newsletter SuccessState={NewsletterSucess as any}>
        <img src={Logo} alt="Lorem Ipsum" />
        <div
          className={style.textPopup}
          dangerouslySetInnerHTML={{ __html: text }}
        />
        <FormNameInput {..._props.FormNameInput} />
        <FormEmailInput {..._props.FormEmailInput} />
        <FormSubmit {..._props.newslettersubmit} />
        {warning && <span>{warning}</span>}
      </Newsletter>
      {state.sucess && (
        <div style={{ position: 'relative' }} className={style.SucessContainer}>
          <img src={Logo} alt="Lorem Ipsum" />
          <div dangerouslySetInnerHTML={{ __html: successMessage }} />
        </div>
      )}
    </>
  )
}
