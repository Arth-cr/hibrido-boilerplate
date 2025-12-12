import React, { useState, useEffect } from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { Store } from './typings/StoreTypes'
import { StoreList } from './components/StoreList'
import { StoreMap } from './components/StoreMap'
import { StoreFilters } from './components/StoreFilters'
import { StoreDetails } from './components/StoreDetails'
import { StoreLocatorService } from './services/StoreLocatorService'

const HANDLES = [
  'storeLocator_container',
  'storeLocator_wrapper',
  'storeLocator_mapContainer',
  'storeLocator_listContainer',
] as const

interface StoreLocatorProps {
  googleMapsApiKey?: string
  defaultLat?: number
  defaultLng?: number
  defaultZoom?: number
}

export const StoreLocator: React.FC<StoreLocatorProps> = ({
  googleMapsApiKey,
  defaultLat = -23.5505,
  defaultLng = -46.6333,
  defaultZoom = 10,
}) => {
  const { handles } = useCssHandles(HANDLES)
  const [stores, setStores] = useState<Store[]>([])
  const [selectedStore, setSelectedStore] = useState<Store | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedState, setSelectedState] = useState<string>('')
  const [selectedCity, setSelectedCity] = useState<string>('')
  const [states, setStates] = useState<string[]>([])
  const [cities, setCities] = useState<string[]>([])

  const service = new StoreLocatorService()

  useEffect(() => {
    loadStates()
    loadStores()
  }, [])

  useEffect(() => {
    loadCities(selectedState)
  }, [selectedState])

  useEffect(() => {
    loadStores()
  }, [selectedState, selectedCity])

  const loadStates = async () => {
    try {
      const data = await service.getDistinctStates()
      setStates(data)
    } catch (err) {
      console.error('Error loading states:', err)
    }
  }

  const loadCities = async (state: string) => {
    if (!state) {
      setCities([])
      return
    }

    try {
      const data = await service.getDistinctCities(state)
      setCities(data)
      setSelectedCity('') // Reset city when state changes
    } catch (err) {
      console.error('Error loading cities:', err)
    }
  }

  const loadStores = async () => {
    setLoading(true)
    setError(null)

    try {
      const params: Record<string, string> = {
        active: 'true',
      }

      if (selectedState) {
        params.state = selectedState
      }

      if (selectedCity) {
        params.city = selectedCity
      }

      const response = await service.getStores(params)
      const storesData = Array.isArray(response) ? response : (response.data || [])
      setStores(storesData)
    } catch (err) {
      setError('Erro ao carregar lojas. Tente novamente mais tarde.')
      console.error('Error loading stores:', err)
    } finally {
      setLoading(false)
    }
  }


  const handleStateChange = (state: string) => {
    setSelectedState(state)
  }

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
  }

  const handleStoreSelect = (store: Store) => {
    setSelectedStore(store)
  }

  const handleCloseDetails = () => {
    setSelectedStore(null)
  }

  if (loading && stores.length === 0) {
    return (
      <div className={handles.storeLocator_container}>
        <p>Carregando lojas...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={handles.storeLocator_container}>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div className={handles.storeLocator_container}>
      <div className={handles.storeLocator_wrapper}>
        <StoreFilters
          states={states}
          cities={cities}
          selectedState={selectedState}
          selectedCity={selectedCity}
          onStateChange={handleStateChange}
          onCityChange={handleCityChange}
        />

        <div className={handles.storeLocator_mapContainer}>
          <StoreMap
            stores={stores}
            selectedStore={selectedStore}
            onStoreSelect={handleStoreSelect}
            googleMapsApiKey={googleMapsApiKey}
            defaultLat={defaultLat}
            defaultLng={defaultLng}
            defaultZoom={defaultZoom}
          />
        </div>

        <div className={handles.storeLocator_listContainer}>
          <StoreList
            stores={stores}
            selectedStore={selectedStore}
            onStoreSelect={handleStoreSelect}
          />
        </div>
      </div>

      {selectedStore && (
        <StoreDetails store={selectedStore} onClose={handleCloseDetails} />
      )}
    </div>
  )
}

