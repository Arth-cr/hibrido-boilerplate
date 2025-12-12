import axios from 'axios'

import { Store, StoreResponse } from '../typings/StoreTypes'

export class StoreLocatorService {
  private baseUrl: string

  constructor() {
    // Use the VTEX IO service route
    // The service will be accessible via the internal proxy
    this.baseUrl = `/api/io/_v/private/hibrido.store-locator-service/v1`
  }

  async getStores(
    params?: Record<string, string>
  ): Promise<Store[] | StoreResponse> {
    try {
      const queryString = params
        ? '?' + new URLSearchParams(params).toString()
        : ''
      const response = await axios.get(`${this.baseUrl}/stores${queryString}`)
      return response.data
    } catch (error) {
      console.error('Error fetching stores:', error)
      throw error
    }
  }

  async getStoreById(id: string): Promise<Store> {
    try {
      const response = await axios.get(`${this.baseUrl}/stores/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching store:', error)
      throw error
    }
  }

  async getStoresNear(
    lat: number,
    lon: number,
    radius: number = 50,
    limit: number = 10
  ): Promise<{ data: Store[] }> {
    try {
      const params = new URLSearchParams({
        lat: lat.toString(),
        lon: lon.toString(),
        radius: radius.toString(),
        limit: limit.toString(),
      })
      const response = await axios.get(
        `${this.baseUrl}/stores/near?${params.toString()}`
      )
      return response.data
    } catch (error) {
      console.error('Error fetching nearby stores:', error)
      throw error
    }
  }

  async getDistinctStates(): Promise<string[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/stores?distinct=state`)
      return response.data
    } catch (error) {
      console.error('Error fetching states:', error)
      throw error
    }
  }

  async getDistinctCities(state: string): Promise<string[]> {
    try {
      const response = await axios.get(
        `${this.baseUrl}/stores?distinct=city&state=${encodeURIComponent(
          state
        )}`
      )
      return response.data
    } catch (error) {
      console.error('Error fetching cities:', error)
      throw error
    }
  }

  async geocodeZip(zipcode: string): Promise<any> {
    try {
      const response = await axios.post(`${this.baseUrl}/geocode-zip`, {
        zipcode,
      })
      return response.data
    } catch (error) {
      console.error('Error geocoding zipcode:', error)
      throw error
    }
  }
}
