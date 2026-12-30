import type { DisplayNameAttribute } from './display-name-attribute'
import type { IdAttribute } from './id-attribute'
import type { NameAttribute } from './name-attribute'

export type Player = IdAttribute & NameAttribute & DisplayNameAttribute & {
  color?: string
  image_url?: string
}
