import { UserInputError } from '@vtex/api'
import type { ServiceContext } from '@vtex/api'

import { Clients } from '../clients'
import { Store, StoreWithDistance } from '../utils/types'
import { haversine } from '../utils/haversine'

const ENTITY_NAME = 'stores'
const FIELDS = [
  'id',
  'name',
  'address',
  'phone',
  'opening_hours',
  'latitude',
  'longitude',
  'active',
  'tags',
]

export async function getStoresNear(ctx: ServiceContext<Clients>) {
  const {
    clients: { masterdata },
    query,
  } = ctx

  const lat = parseFloat(query.lat as string)
  const lon = parseFloat(query.lon as string)
  const radius = parseFloat((query.radius as string) || '50') // Default 50km
  const limit = parseInt((query.limit as string) || '10', 10) // Default 10 stores

  if (isNaN(lat) || isNaN(lon)) {
    throw new UserInputError('Latitude and longitude are required and must be valid numbers')
  }

  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    throw new UserInputError('Invalid latitude or longitude values')
  }

  try {
    // Fetch all active stores (we'll filter by distance in memory)
    // For large datasets (>500 stores), consider adding bounding box filtering
    const stores = await masterdata.searchDocuments<Store>({
      dataEntity: ENTITY_NAME,
      fields: FIELDS,
      where: 'active=true',
      pagination: {
        page: 1,
        pageSize: 1000, // Adjust based on expected store count
      },
    })

    // Calculate distances and filter by radius
    const storesWithDistance: StoreWithDistance[] = stores
      .map((store) => {
        if (
          store.latitude == null ||
          store.longitude == null ||
          isNaN(store.latitude) ||
          isNaN(store.longitude)
        ) {
          return null
        }

        const distance = haversine(lat, lon, store.latitude, store.longitude)

        return {
          ...store,
          distance: Math.round(distance * 100) / 100, // Round to 2 decimal places
        }
      })
      .filter((store): store is StoreWithDistance => {
        return store !== null && (store.distance ?? Infinity) <= radius
      })
      .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0))
      .slice(0, limit)

    ctx.status = 200
    ctx.body = {
      data: storesWithDistance,
      query: {
        lat,
        lon,
        radius,
        limit,
      },
    }
  } catch (error) {
    ctx.status = 500
    ctx.body = {
      error: 'Failed to fetch nearby stores',
      message: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

