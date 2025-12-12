import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { Store } from '../../typings/StoreTypes'

const HANDLES = [
  'storeDetails_overlay',
  'storeDetails_modal',
  'storeDetails_header',
  'storeDetails_closeButton',
  'storeDetails_content',
  'storeDetails_name',
  'storeDetails_section',
  'storeDetails_label',
  'storeDetails_value',
  'storeDetails_address',
  'storeDetails_phone',
  'storeDetails_hours',
] as const

interface StoreDetailsProps {
  store: Store
  onClose: () => void
}

export const StoreDetails: React.FC<StoreDetailsProps> = ({
  store,
  onClose,
}) => {
  const { handles } = useCssHandles(HANDLES)

  return (
    <div className={handles.storeDetails_overlay} onClick={onClose}>
      <div
        className={handles.storeDetails_modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={handles.storeDetails_header}>
          <h2 className={handles.storeDetails_name}>{store.name}</h2>
          <button
            className={handles.storeDetails_closeButton}
            onClick={onClose}
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        <div className={handles.storeDetails_content}>
          {store.address && (
            <div className={handles.storeDetails_section}>
              <h3 className={handles.storeDetails_label}>Endereço</h3>
              <p className={handles.storeDetails_address}>
                {store.address.street}, {store.address.number}
                <br />
                {store.address.district}
                <br />
                {store.address.city} - {store.address.state}
                <br />
                CEP: {store.address.zipcode}
              </p>
            </div>
          )}

          {store.phone && (
            <div className={handles.storeDetails_section}>
              <h3 className={handles.storeDetails_label}>Telefone</h3>
              <p className={handles.storeDetails_phone}>{store.phone}</p>
            </div>
          )}

          {store.opening_hours && (
            <div className={handles.storeDetails_section}>
              <h3 className={handles.storeDetails_label}>Horário de Funcionamento</h3>
              <p className={handles.storeDetails_hours}>
                {store.opening_hours}
              </p>
            </div>
          )}

          {store.distance !== undefined && (
            <div className={handles.storeDetails_section}>
              <h3 className={handles.storeDetails_label}>Distância</h3>
              <p className={handles.storeDetails_value}>
                {store.distance.toFixed(2)} km
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

