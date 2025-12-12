import type { ReactNode, Dispatch } from 'react'

export type PopupNewsProviderType = {
  children: ReactNode | ReactNode[]
}

export interface PopupNewsActions {
  state: PopupNewsTypes
  dispatch: Dispatch<Action>
}

export interface PopupNewsTypes {
  sucess: boolean
}

export type Action = { type: 'SET_STATE'; value: boolean }
