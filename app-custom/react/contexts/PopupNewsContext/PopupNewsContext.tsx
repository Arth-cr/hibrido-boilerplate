/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {
  createContext,
  FC,
  Reducer,
  useContext,
  useReducer,
} from 'react'

import {
  Action,
  PopupNewsActions,
  PopupNewsProviderType,
  PopupNewsTypes,
} from './types'

const initialValues: PopupNewsTypes = {
  sucess: false,
}

const reducer: Reducer<PopupNewsTypes, Action> = (
  state: PopupNewsTypes,
  action: Action
) => {
  switch (action.type) {
    case 'SET_STATE': {
      return {
        ...state,
        sucess: action.value,
      }
    }
    default: {
      return state
    }
  }
}

const PopupNewsContext = createContext<PopupNewsActions>({} as PopupNewsActions)

const PopupNewsProvider: FC<PopupNewsProviderType> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialValues)

  return (
    <PopupNewsContext.Provider value={{ state, dispatch }}>
      {children}
    </PopupNewsContext.Provider>
  )
}

const usePopupNewsContext = () => {
  const context = useContext(PopupNewsContext)

  if (!context) {
    throw new Error('usePopupNewsContext must be used within a state')
  }

  return context
}

export { PopupNewsProvider, usePopupNewsContext }
