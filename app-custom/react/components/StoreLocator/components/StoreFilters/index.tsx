import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

const HANDLES = [
  'storeFilters_container',
  'storeFilters_filterGroup',
  'storeFilters_label',
  'storeFilters_select',
] as const

interface StoreFiltersProps {
  states: string[]
  cities: string[]
  selectedState: string
  selectedCity: string
  onStateChange: (state: string) => void
  onCityChange: (city: string) => void
}

export const StoreFilters: React.FC<StoreFiltersProps> = ({
  states,
  cities,
  selectedState,
  selectedCity,
  onStateChange,
  onCityChange,
}) => {
  const { handles } = useCssHandles(HANDLES)

  return (
    <div className={handles.storeFilters_container}>
      <div className={handles.storeFilters_filterGroup}>
        <label className={handles.storeFilters_label} htmlFor="state-filter">
          Estado:
        </label>
        <select
          id="state-filter"
          className={handles.storeFilters_select}
          value={selectedState}
          onChange={(e) => onStateChange(e.target.value)}
        >
          <option value="">Todos os estados</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      {selectedState && (
        <div className={handles.storeFilters_filterGroup}>
          <label className={handles.storeFilters_label} htmlFor="city-filter">
            Cidade:
          </label>
          <select
            id="city-filter"
            className={handles.storeFilters_select}
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
          >
            <option value="">Todas as cidades</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}

