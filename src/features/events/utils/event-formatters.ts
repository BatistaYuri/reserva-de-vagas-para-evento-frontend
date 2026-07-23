const eventDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'long',
  timeStyle: 'short',
})

export function formatEventDate(startsAt: string): string {
  const date = new Date(startsAt)

  if (Number.isNaN(date.getTime())) {
    return startsAt
  }

  return eventDateFormatter.format(date)
}
