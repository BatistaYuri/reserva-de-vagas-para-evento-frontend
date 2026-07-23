export type EventListItem = {
  id: string
  name: string
  startsAt: string
  location: string
  available: boolean
}

export type EventDetails = {
  id: string
  name: string
  startsAt: string
  location: string
  capacity: number
  availableSpots: number
}
