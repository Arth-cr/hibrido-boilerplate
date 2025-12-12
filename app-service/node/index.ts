import { ClientsConfig, LRUCache, Service, ServiceContext } from '@vtex/api'
import { method } from '@vtex/api'

import { getStores } from './handlers/getStores'
import { getStoreById } from './handlers/getStoreById'
import { getStoresNear } from './handlers/getStoresNear'
import { geocodeZip } from './handlers/geocodeZip'

const TIMEOUT_MS = 10000

// Create a LRU memory cache for the clients
const memoryCache = new LRUCache<string, any>({ max: 5000 })

// This is the configuration for clients available in `ctx.clients`.
const clients: ClientsConfig<Clients> = {
  implementation: Clients,
  options: {
    default: {
      retries: 2,
      timeout: TIMEOUT_MS,
      memoryCache,
    },
    masterdata: {
      retries: 2,
      timeout: TIMEOUT_MS,
    },
  },
}

// Export a service that defines route handlers and client options.
export default new Service({
  clients,
  routes: {
    stores: method({
      GET: [getStores],
    }),
    'stores/near': method({
      GET: [getStoresNear],
    }),
    'stores/:id': method({
      GET: [getStoreById],
    }),
    'geocode-zip': method({
      POST: [geocodeZip],
    }),
  },
})

