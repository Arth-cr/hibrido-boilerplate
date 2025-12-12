export interface StoreAddress {
  street: string
  number: string
  district: string
  city: string
  state: string
  zipcode: string
}

export interface Store {
  id: string
  name: string
  address: StoreAddress
  phone: string
  opening_hours: string
  latitude: number
  longitude: number
  active: boolean
  tags?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface StoreWithDistance extends Store {
  distance?: number
}

export interface GeocodeResponse {
  lat: number
  lng: number
}

