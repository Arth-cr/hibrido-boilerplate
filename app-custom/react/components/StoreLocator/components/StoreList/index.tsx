import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { Store } from '../../typings/StoreTypes'

const HANDLES = [
  'storeList_container',
  'storeList_list',
  'storeList_item',
  'storeList_itemSelected',
  'storeList_itemName',
  'storeList_itemAddress',
  'storeList_itemPhone',
  'storeList_itemHours',
  'storeList_itemDistance',
  'storeList_empty',
] as const

interface StoreListProps {
  stores: Store[]
  selectedStore: Store | null
  onStoreSelect: (store: Store) => void
}

export const StoreList: React.FC<StoreListProps> = ({
  stores,
  selectedStore,
  onStoreSelect,
}) => {
  const { handles } = useCssHandles(HANDLES)

  if (stores.length === 0) {
    return (
      <div className={handles.storeList_container}>
        <p className={handles.storeList_empty}>
          Nenhuma loja encontrada com os filtros selecionados.
        </p>
      </div>
    )
  }

  return (
    <div className={handles.storeList_container}>
      <ul className={handles.storeList_list}>
        {stores.map((store) => {
          const isSelected = selectedStore?.id === store.id
          const itemClasses = `${handles.storeList_item} ${
            isSelected ? handles.storeList_itemSelected : ''
          }`

          return (
            <li
              key={store.id}
              className={itemClasses}
              onClick={() => onStoreSelect(store)}
            >
              <h3 className={handles.storeList_itemName}>{store.name}</h3>
              {store.address && (
                <p className={handles.storeList_itemAddress}>
                  {store.address.street}, {store.address.number}
                  <br />
                  {store.address.district} - {store.address.city}/
                  {store.address.state}
                  <br />
                  CEP: {store.address.zipcode}
                </p>
              )}
              {store.phone && (
                <p className={handles.storeList_itemPhone}>
                  📞 {store.phone}
                </p>
              )}
              {store.opening_hours && (
                <p className={handles.storeList_itemHours}>
                  🕐 {store.opening_hours}
                </p>
              )}
              {store.distance !== undefined && (
                <p className={handles.storeList_itemDistance}>
                  📍 {store.distance.toFixed(2)} km
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

