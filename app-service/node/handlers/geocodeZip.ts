import { UserInputError } from '@vtex/api'
import type { ServiceContext } from '@vtex/api'

import { GeocodeResponse } from '../utils/types'

export async function geocodeZip(ctx: ServiceContext) {
  const {
    request: { body },
  } = ctx

  const { zipcode } = body as { zipcode?: string }

  if (!zipcode) {
    throw new UserInputError('Zipcode is required')
  }

  // Remove non-numeric characters
  const cleanZipcode = zipcode.replace(/\D/g, '')

  if (cleanZipcode.length !== 8) {
    throw new UserInputError('Invalid Brazilian zipcode format (must be 8 digits)')
  }

  try {
    // First, try ViaCEP (free Brazilian CEP API)
    const viaCepUrl = `https://viacep.com.br/ws/${cleanZipcode}/json/`
    const viaCepResponse = await fetch(viaCepUrl)
    const viaCepData = await viaCepResponse.json()

    if (viaCepData.erro) {
      ctx.status = 404
      ctx.body = { error: 'Zipcode not found' }
      return
    }

    // ViaCEP returns address info, but not coordinates
    // For MVP, we'll return the address and let the frontend handle geocoding
    // Or you can integrate with Google Geocoding API here if you have an API key

    // For now, return the address data
    // In production, you would call Google Maps Geocoding API or similar
    // to convert the address to coordinates

    ctx.status = 200
    ctx.body = {
      zipcode: cleanZipcode,
      address: {
        street: viaCepData.logradouro || '',
        district: viaCepData.bairro || '',
        city: viaCepData.localidade || '',
        state: viaCepData.uf || '',
      },
      // Note: To get coordinates, you need to call Google Geocoding API
      // or another geocoding service with the address
      message: 'Address found. Use Google Geocoding API to get coordinates.',
    }
  } catch (error) {
    ctx.status = 500
    ctx.body = {
      error: 'Failed to geocode zipcode',
      message: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

