import React, { useEffect, useState } from 'react'
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import OrderFormQuery from 'vtex.checkout-resources/QueryOrderForm'
import { useQuery } from 'react-apollo'

import OrderFormService from '../services/orderFormService'
import { CommonForm } from '../CommonForm'

const service = new OrderFormService()

export const Cupom = () => {
  const { orderForm, setOrderForm }: OrderFormContext = useOrderForm()
  const [isLoading, setIsLoading] = useState(false)
  const [coupon, setCoupon] = useState('')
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
      setCoupon(orderFormData?.marketingData?.coupon || '')
    }
  }, [data])

  const onChange = (ev: any) => {
    setCoupon(ev.target.value || '')
  }

  const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault()
    if (!coupon) return

    setIsLoading(true)
    const req = await service.marketingDataPost(
      orderForm.id,
      coupon,
      orderForm.marketingData.utmCampaign
    )

    if (req.error) {
      setError(true)
    }

    const status = req.messages[0]?.code
    if (status === 'couponNotFound') {
      setError(true)
    }

    await refetch()
    setIsLoading(false)
    setCoupon('')
  }

  if (error) {
    setTimeout(() => {
      setError(false)
    }, 2000)
  }

  return (
    <CommonForm
      onSubmit={onSubmit}
      label="Cupom de Desconto"
      error={error}
      id="coupon-minicart"
      placeholder="Cupom"
      errorMessage="Cupom inválido!"
      closeErrorMessage={() => {
        setError(false)
      }}
      isLoading={isLoading}
      onChange={onChange}
      value={coupon}
    />
  )
}
