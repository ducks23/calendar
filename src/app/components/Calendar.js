'use client'

import { useState, useEffect } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import EventModal from './EventModal'
import {
  loadEventsFromStorage,
  addEventToStorage,
  removeEventFromStorage,
  saveEventsToStorage
} from './EventStorage'

export default function Calendar({ onOpenModal, isModalOpen, onCloseModal }) {
  const [events, setEvents] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    const storedEvents = loadEventsFromStorage()
    setEvents(storedEvents)
  }, [])

  const handleDateSelect = (selectInfo) => {
    setSelectedDate(selectInfo.startStr)
    onOpenModal()
  }

  const handleEventSave = (newEvent) => {
    const eventWithProps = {
      ...newEvent,
      extendedProps: {
        description: newEvent.description
      }
    }

    setEvents(prev => [...prev, eventWithProps])
    addEventToStorage(newEvent)
  }

  const handleEventClick = (clickInfo) => {
    if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
      const eventId = clickInfo.event.id
      setEvents(prev => prev.filter(event => event.id !== eventId))
      removeEventFromStorage(eventId)
      clickInfo.event.remove()
    }
  }

  const handleEventChange = (changeInfo) => {
    const updatedEvent = {
      id: changeInfo.event.id,
      title: changeInfo.event.title,
      start: changeInfo.event.start.toISOString(),
      end: changeInfo.event.end ? changeInfo.event.end.toISOString() : null,
      allDay: changeInfo.event.allDay,
      extendedProps: changeInfo.event.extendedProps
    }

    setEvents(prev => prev.map(event =>
      event.id === updatedEvent.id ? updatedEvent : event
    ))

    const eventsToSave = events.map(event =>
      event.id === updatedEvent.id ? updatedEvent : event
    )
    saveEventsToStorage(eventsToSave)
  }

  return (
    <div className="w-full">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        initialView='dayGridMonth'
        editable={true}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={true}
        weekends={true}
        events={events}
        select={handleDateSelect}
        eventClick={handleEventClick}
        eventChange={handleEventChange}
        eventDrop={handleEventChange}
        eventResize={handleEventChange}
      />

      <EventModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onSave={handleEventSave}
        selectedDate={selectedDate}
      />
    </div>
  )
}