import { UserInputError } from '@vtex/api'
import type { ServiceContext } from '@vtex/api'

import { Clients } from '../clients'
import { Store } from '../utils/types'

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
  'createdAt',
  'updatedAt',
]

export async function getStores(ctx: ServiceContext<Clients>) {
  const {
    clients: { masterdata },
    query,
  } = ctx

  const { state, city, active, distinct, _page = '1', _pageSize = '50' } = query

  // Handle distinct queries for filters (state or city)
  if (distinct === 'state') {
    try {
      const response = await masterdata.searchDocuments<Store>({
        dataEntity: ENTITY_NAME,
        fields: ['address.state'],
        pagination: {
          page: 1,
          pageSize: 1000,
        },
      })

      const states = [
        ...new Set(
          response
            .map((doc) => doc.address?.state)
            .filter((state) => state && state.trim() !== '')
        ),
      ].sort()

      ctx.status = 200
      ctx.body = states
      return
    } catch (error) {
      ctx.status = 500
      ctx.body = { error: 'Failed to fetch distinct states' }
      return
    }
  }

  if (distinct === 'city') {
    const filterState = state as string

    if (!filterState) {
      throw new UserInputError('State parameter is required for city distinct query')
    }

    try {
      const response = await masterdata.searchDocuments<Store>({
        dataEntity: ENTITY_NAME,
        fields: ['address.city', 'address.state'],
        where: `address.state=${filterState}`,
        pagination: {
          page: 1,
          pageSize: 1000,
        },
      })

      const cities = [
        ...new Set(
          response
            .map((doc) => doc.address?.city)
            .filter((city) => city && city.trim() !== '')
        ),
      ].sort()

      ctx.status = 200
      ctx.body = cities
      return
    } catch (error) {
      ctx.status = 500
      ctx.body = { error: 'Failed to fetch distinct cities' }
      return
    }
  }

  // Build where clause for filtering
  const whereClauses: string[] = []

  if (state) {
    whereClauses.push(`address.state=${state}`)
  }

  if (city) {
    whereClauses.push(`address.city=${city}`)
  }

  if (active !== undefined) {
    whereClauses.push(`active=${active === 'true' || active === true}`)
  } else {
    // Default to only active stores
    whereClauses.push('active=true')
  }

  const where = whereClauses.length > 0 ? whereClauses.join(' AND ') : undefined

  try {
    const page = parseInt(_page as string, 10)
    const pageSize = parseInt(_pageSize as string, 10)

    const response = await masterdata.searchDocuments<Store>({
      dataEntity: ENTITY_NAME,
      fields: FIELDS,
      where,
      pagination: {
        page,
        pageSize,
      },
      sort: 'createdAt DESC',
    })

    ctx.status = 200
    ctx.body = {
      data: response,
      pagination: {
        page,
        pageSize,
        total: response.length,
      },
    }
  } catch (error) {
    ctx.status = 500
    ctx.body = {
      error: 'Failed to fetch stores',
      message: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

