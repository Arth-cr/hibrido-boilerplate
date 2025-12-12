import React from 'react'
import { Newsletter, FormEmailInput, FormSubmit } from 'vtex.store-newsletter'

import style from './styles.css'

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

export function NewsletterFooter({
  text,
  warning,
  successMessage,
}: CustomStoreNewsletterProps): JSX.Element {
  const _props = {
    newslettersubmit: {
      submitButtonLabel: 'Assinar',
    },
    FormEmailInput: {
      placeholderText: 'seu@email.com.br',
    },
  }

  const NewsletterSucess = () => {
    return (
      <div
        className={style.SucessContainer_footer}
        dangerouslySetInnerHTML={{ __html: successMessage }}
      />
    )
  }

  return (
    <section className={style.NewsletterFooter_container}>
      <div className={style.NewsletterFooter_text}>
        <div
          className={style.NewsletterFooter_RichText}
          dangerouslySetInnerHTML={{ __html: text }}
        />
        {warning && <span>{warning}</span>}
      </div>
      <Newsletter SuccessState={NewsletterSucess as any}>
        <FormEmailInput {..._props.FormEmailInput} />
        <FormSubmit {..._props.newslettersubmit} />
      </Newsletter>
    </section>
  )
}

NewsletterFooter.schema = {
  title: 'Newsletter Footer',
}
