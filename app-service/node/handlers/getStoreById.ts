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

export async function getStoreById(ctx: ServiceContext<Clients>) {
  const {
    clients: { masterdata },
    vtex: { route },
  } = ctx

  const id = route.params.id as string

  if (!id) {
    ctx.status = 400
    ctx.body = { error: 'Store ID is required' }
    return
  }

  try {
    const store = await masterdata.getDocument<Store>({
      dataEntity: ENTITY_NAME,
      id,
      fields: FIELDS,
    })

    if (!store) {
      ctx.status = 404
      ctx.body = { error: 'Store not found' }
      return
    }

    ctx.status = 200
    ctx.body = store
  } catch (error) {
    ctx.status = 500
    ctx.body = {
      error: 'Failed to fetch store',
      message: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

