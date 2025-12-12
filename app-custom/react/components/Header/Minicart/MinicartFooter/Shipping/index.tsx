import React, { useEffect, useState } from 'react'
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import OrderFormQuery from 'vtex.checkout-resources/QueryOrderForm'
import { useQuery } from 'react-apollo'
import { useCssHandles } from 'vtex.css-handles'

import OrderFormService from '../services/orderFormService'
import { CommonForm } from '../CommonForm'
import getFormattedPrice from '../../../../../utils/getFormatedPrice'

const service = new OrderFormService()

const HANDLES = [
  'SuccessContainer',
  'SuccessContainer_label',
  'SuccessContainer_button',
  'SuccessContainer_changeCEPContainer',
  'SuccessContainer_text',
  'SuccessContainer_textFree',
] as const

export const Shipping = () => {
  const { handles } = useCssHandles(HANDLES)
  const { orderForm, setOrderForm }: OrderFormContext = useOrderForm()
  const [isLoading, setIsLoading] = useState(false)
  const [cep, setCep] = useState('')
  const [success, setSuccess] = useState(true)
  const [error, setError] = useState(false)

  const { data, refetch } = useQuery<{
    orderForm: OrderForm
  }>(OrderFormQuery, {
    ssr: false,
    fetchPolicy: 'no-cache',
  })

  useEffect(() => {
    const orderFormData = data?.orderForm
    if (orderFormData) {
      setOrderForm(orderFormData)
      setCep(orderForm.shipping?.selectedAddress?.postalCode || '')
    }
  }, [data])

  const onChange = (ev: any) => {
    setCep(ev.target.value || '')
  }

  const isCepValid = () => {
    const regex = /^([\d]{2})\.?([\d]{3})-?([\d]{3})/
    return regex.test(cep)
  }

  const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault()
    if (!cep) return

    if (!isCepValid()) {
      return
    }

    setIsLoading(true)
    const req = await service.shippingCalc(orderForm.id, cep)

    if (req.error) {
      setError(true)
      setSuccess(false)
    }
    const status = req.messages[0]?.status
    if (status === 'error') {
      setError(true)
      setSuccess(false)
    }
    await refetch()
    setIsLoading(false)
    setSuccess(true)
  }
  if (error) {
    setTimeout(() => {
      setError(false)
    }, 2000)
  }

  const formatedPrice = orderForm?.shipping.deliveryOptions[0]?.price / 100

  const cepCache = orderForm?.shipping?.availableAddresses?.length
  return (
    <>
      {success && cepCache ? (
        <div className={handles.SuccessContainer}>
          <p className={handles.SuccessContainer_label}>Frete</p>
          <div className={handles.SuccessContainer_changeCEPContainer}>
            {formatedPrice === 0 ? (
              <p className={handles.SuccessContainer_textFree}>Frete Grátis</p>
            ) : (
              <p className={handles.SuccessContainer_text}>
                CEP {cep} - {getFormattedPrice(formatedPrice)}
              </p>
            )}
            <button
              className={handles.SuccessContainer_button}
              onClick={() => setSuccess(false)}
            >
              Alterar CEP
            </button>
          </div>
        </div>
      ) : (
        <CommonForm
          onSubmit={onSubmit}
          label="Frete"
          id="shipping-code"
          placeholder="Seu CEP"
          error={error}
          closeErrorMessage={() => setError(false)}
          errorMessage="Não entregamos para esse CEP"
          isLoading={isLoading}
          onChange={onChange}
          value={cep}
        />
      )}
    </>
  )
}
