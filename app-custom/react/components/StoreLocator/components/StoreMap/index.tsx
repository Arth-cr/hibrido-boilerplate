import React, { useEffect, useRef, useState } from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { Store } from '../../typings/StoreTypes'

const HANDLES = [
  'storeMap_container',
  'storeMap_map',
  'storeMap_loading',
] as const

interface StoreMapProps {
  stores: Store[]
  selectedStore: Store | null
  onStoreSelect: (store: Store) => void
  googleMapsApiKey?: string
  defaultLat: number
  defaultLng: number
  defaultZoom: number
}

export const StoreMap: React.FC<StoreMapProps> = ({
  stores,
  selectedStore,
  onStoreSelect,
  googleMapsApiKey,
  defaultLat,
  defaultLng,
  defaultZoom,
}) => {
  const { handles } = useCssHandles(HANDLES)
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<any>(null)
  const [markers, setMarkers] = useState<any[]>([])
  const [mapsLoaded, setMapsLoaded] = useState(false)

  useEffect(() => {
    // Load Google Maps script
    if (!googleMapsApiKey) {
      console.warn('Google Maps API key not provided')
      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places`
    script.async = true
    script.defer = true
    script.onload = () => setMapsLoaded(true)
    document.head.appendChild(script)

    return () => {
      // Cleanup script if component unmounts
      const existingScript = document.querySelector(
        `script[src*="maps.googleapis.com"]`
      )
      if (existingScript) {
        document.head.removeChild(existingScript)
      }
    }
  }, [googleMapsApiKey])

  useEffect(() => {
    if (!mapsLoaded || !mapRef.current) return

    // Initialize map
    const googleMap = new (window as any).google.maps.Map(mapRef.current, {
      center: { lat: defaultLat, lng: defaultLng },
      zoom: defaultZoom,
    })

    setMap(googleMap)
  }, [mapsLoaded, defaultLat, defaultLng, defaultZoom])

  useEffect(() => {
    if (!map || stores.length === 0) return

    // Clear existing markers
    markers.forEach((marker: any) => marker.setMap(null))

    // Create new markers
    const newMarkers: any[] = []
    const GoogleMaps = (window as any).google.maps
    const bounds = new GoogleMaps.LatLngBounds()

    stores.forEach((store) => {
      if (
        store.latitude == null ||
        store.longitude == null ||
        isNaN(store.latitude) ||
        isNaN(store.longitude)
      ) {
        return
      }

      const position = { lat: store.latitude, lng: store.longitude }
      const isSelected = selectedStore?.id === store.id

      const marker = new GoogleMaps.Marker({
        position,
        map,
        title: store.name,
        icon: isSelected
          ? {
              url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png',
            }
          : undefined,
      })

      marker.addListener('click', () => {
        onStoreSelect(store)
      })

      const infoWindow = new GoogleMaps.InfoWindow({
        content: `
          <div>
            <h3>${store.name}</h3>
            ${store.address ? `<p>${store.address.street}, ${store.address.number}</p>` : ''}
            ${store.phone ? `<p>📞 ${store.phone}</p>` : ''}
          </div>
        `,
      })

      marker.addListener('click', () => {
        infoWindow.open(map, marker)
      })

      if (isSelected) {
        infoWindow.open(map, marker)
        map.setCenter(position)
        map.setZoom(15)
      }

      newMarkers.push(marker)
      bounds.extend(position)
    })

    setMarkers(newMarkers)

    // Fit bounds to show all stores
    if (stores.length > 1) {
      map.fitBounds(bounds)
    } else if (stores.length === 1) {
      map.setCenter({
        lat: stores[0].latitude,
        lng: stores[0].longitude,
      })
      map.setZoom(15)
    }
  }, [map, stores, selectedStore, onStoreSelect])

  if (!googleMapsApiKey) {
    return (
      <div className={handles.storeMap_container}>
        <p>Google Maps API key não configurada</p>
      </div>
    )
  }

  if (!mapsLoaded) {
    return (
      <div className={handles.storeMap_container}>
        <p className={handles.storeMap_loading}>Carregando mapa...</p>
      </div>
    )
  }

  return (
    <div className={handles.storeMap_container}>
      <div ref={mapRef} className={handles.storeMap_map} />
    </div>
  )
}

