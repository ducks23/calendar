export const STORAGE_KEY = 'calendar-events'

export function saveEventsToStorage(events) {
  try {
    const eventsToStore = events.map(event => ({
      id: event.id,
      title: event.title,
      start: event.start,
      end: event.end,
      allDay: event.allDay,
      description: event.extendedProps?.description || ''
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(eventsToStore))
  } catch (error) {
    console.error('Failed to save events to localStorage:', error)
  }
}

export function loadEventsFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const events = JSON.parse(stored)
      return events.map(event => ({
        ...event,
        extendedProps: {
          description: event.description
        }
      }))
    }
  } catch (error) {
    console.error('Failed to load events from localStorage:', error)
  }
  return []
}

export function addEventToStorage(event) {
  const events = loadEventsFromStorage()
  events.push({
    id: event.id,
    title: event.title,
    start: event.start,
    end: event.end,
    allDay: event.allDay,
    description: event.description
  })
  saveEventsToStorage(events)
}

export function removeEventFromStorage(eventId) {
  const events = loadEventsFromStorage()
  const filteredEvents = events.filter(event => event.id !== eventId)
  saveEventsToStorage(filteredEvents)
}

export function updateEventInStorage(updatedEvent) {
  const events = loadEventsFromStorage()
  const eventIndex = events.findIndex(event => event.id === updatedEvent.id)

  if (eventIndex !== -1) {
    events[eventIndex] = {
      id: updatedEvent.id,
      title: updatedEvent.title,
      start: updatedEvent.start,
      end: updatedEvent.end,
      allDay: updatedEvent.allDay,
      description: updatedEvent.extendedProps?.description || ''
    }
    saveEventsToStorage(events)
  }
}