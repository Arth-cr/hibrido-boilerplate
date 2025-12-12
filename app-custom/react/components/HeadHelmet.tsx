import React from 'react'
import { Helmet, canUseDOM } from 'vtex.render-runtime'

export const HeadHelmet = () => {
  if (!canUseDOM) {
    return <></>
  }

  return (
    <>
      <Helmet>
        <meta
          name="google-site-verification"
          content="5Mz9EzT2ZQITTJhnUaFO1NBVXMOe2jqS12fQkkgaV90"
        />

        <link rel="stylesheet" href="https://use.typekit.net/uky4ude.css" />
        <link
          rel="stylesheet"
          type="text/css"
          charSet="UTF-8"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />
        <meta
          name="viewport"
          content="width=device-width, maximum-scale=1, user-scalable=no"
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>
    </>
  )
}
