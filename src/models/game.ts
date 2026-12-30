import type { DisplayNameAttribute } from './display-name-attribute'
import type { IdAttribute } from './id-attribute'
import type { NameAttribute } from './name-attribute'

export type Game = IdAttribute & NameAttribute & DisplayNameAttribute & {
  description?: string
  score?: boolean
  image_url?: string
}
