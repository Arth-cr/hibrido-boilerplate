import React, { useEffect, useState } from 'react'
import { useOrderForm } from 'vtex.order-manager/OrderForm'
import OrderFormQuery from 'vtex.checkout-resources/QueryOrderForm'
import { useQuery } from 'react-apollo'

import OrderFormService from '../services/orderFormService'
import { CommonForm } from '../CommonForm'

const service = new OrderFormService()

export const SellerCode = () => {
  const { orderForm, setOrderForm }: OrderFormContext = useOrderForm()
  const [isLoading, setIsLoading] = useState(false)
  const [sellerCode, setSellerCode] = useState('')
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
      setSellerCode(orderFormData?.marketingData?.utmCampaign || '')
    }
  }, [data])

  const onChange = (ev: any) => {
    setSellerCode(ev.target.value || '')
  }

  const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault()
    if (!sellerCode) return

    setIsLoading(true)
    const req = await service.marketingDataPost(
      orderForm.id,
      orderForm.marketingData.coupon,
      sellerCode
    )

    if (req.error) {
      setError(true)
    }

    const status = req.messages[0]?.code
    if (status === 'couponNotFound') {
      setError(true)
      error
    }

    await refetch()
    setIsLoading(false)
  }

  return (
    <CommonForm
      onSubmit={onSubmit}
      label="Código da Vendedora"
      id="seller-code"
      placeholder="Código"
      isLoading={isLoading}
      onChange={onChange}
      value={sellerCode}
    />
  )
}
