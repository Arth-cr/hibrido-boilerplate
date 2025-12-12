import { compose } from 'ramda'
import React, { useEffect, useState } from 'react'
import { useLazyQuery } from 'react-apollo'
import { useCssHandles } from 'vtex.css-handles'
import { withRuntimeContext } from 'vtex.render-runtime'

import GET_SESSION from '../../../queries/GET_SESSION.graphql'
import getRedirectLogout from '../../../utils/getRedirectLogout'

const HANDLES = [
  'LoginButton',
  'LoginButton_container',
  'LoginButton_containerLinks',
  'LoginButton_mettings',
  'LoginButton_entrarCadastrar',
  'LoginButton_link',
  'LoginButton_logout',
] as const

interface LoginProps {
  runtime: Runtime
}

const LoginButton = ({ runtime }: LoginProps) => {
  const [loginOpen, setLoginOpen] = useState(false)
  const { handles } = useCssHandles(HANDLES)

  const [getSession, { data }] = useLazyQuery(GET_SESSION, {
    fetchPolicy: 'network-only',
  })

  useEffect(() => {
    getSession()
  }, [])

  const session = data?.getSession.profile

  return (
    <div className={handles.LoginButton_container}>
      <button
        className={handles.LoginButton}
        onClick={() => {
          setLoginOpen(!loginOpen)
        }}
      ></button>

      {loginOpen && (
        <div className={handles.LoginButton_containerLinks}>
          {session ? (
            <p className={handles.LoginButton_mettings}>
              Olá, {session.firstName}
            </p>
          ) : (
            <a className={handles.LoginButton_entrarCadastrar} href="/login">
              Entrar/Cadastrar
            </a>
          )}

          <a
            className={handles.LoginButton_link}
            href={session ? '/account#/profile' : '/login'}
          >
            Minha Conta
          </a>
          <a
            className={handles.LoginButton_link}
            href={session ? '/account#/orders' : '/login'}
          >
            Meus Pedidos
          </a>
          {session && (
            <button
              className={handles.LoginButton_logout}
              onClick={getRedirectLogout(runtime)}
            >
              Sair
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default compose(withRuntimeContext)(LoginButton)
