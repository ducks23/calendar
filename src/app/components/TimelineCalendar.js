'use client'

import { useState, useEffect } from 'react'
import FullCalendar from '@fullcalendar/react'
import resourceTimelinePlugin from '@fullcalendar/resource-timeline'
import interactionPlugin from '@fullcalendar/interaction'
import EventModal from './EventModal'
import {
  loadEventsFromStorage,
  addEventToStorage,
  removeEventFromStorage,
  saveEventsToStorage
} from './EventStorage'

const organizations = [
  { id: 'org-1', title: 'Engineering' },
  { id: 'org-2', title: 'Marketing' },
  { id: 'org-3', title: 'Sales' },
  { id: 'org-4', title: 'HR' },
  { id: 'org-5', title: 'Finance' },
  { id: 'org-6', title: 'Operations' }
]

export default function TimelineCalendar({ onOpenModal, isModalOpen, onCloseModal }) {
  const [events, setEvents] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedResource, setSelectedResource] = useState(null)

  useEffect(() => {
    const storedEvents = loadEventsFromStorage()
    // Convert regular events to resource events if they don't have resourceId
    const resourceEvents = storedEvents.map(event => ({
      ...event,
      resourceId: event.resourceId || organizations[0].id
    }))
    setEvents(resourceEvents)
  }, [])

  const handleDateSelect = (selectInfo) => {
    setSelectedDate(selectInfo.startStr)
    setSelectedResource(selectInfo.resource?.id || null)
    onOpenModal()
  }

  const handleEventSave = (newEvent) => {
    const eventWithProps = {
      ...newEvent,
      resourceId: selectedResource || organizations[0].id,
      extendedProps: {
        description: newEvent.description,
        resourceId: selectedResource || organizations[0].id
      }
    }

    setEvents(prev => [...prev, eventWithProps])
    addEventToStorage(eventWithProps)
    setSelectedResource(null)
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
      resourceId: changeInfo.event.getResources()[0]?.id || organizations[0].id,
      extendedProps: {
        ...changeInfo.event.extendedProps,
        resourceId: changeInfo.event.getResources()[0]?.id || organizations[0].id
      }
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
        plugins={[resourceTimelinePlugin, interactionPlugin]}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'resourceTimelineWeek,resourceTimelineMonth'
        }}
        initialView='resourceTimelineWeek'
        editable={true}
        selectable={true}
        selectMirror={true}
        weekends={true}
        resources={organizations}
        events={events}
        select={handleDateSelect}
        eventClick={handleEventClick}
        eventChange={handleEventChange}
        eventDrop={handleEventChange}
        eventResize={handleEventChange}
        resourceAreaHeaderContent='Organizations'
        resourceAreaWidth='200px'
        slotMinTime='08:00:00'
        slotMaxTime='20:00:00'
        height='auto'
        contentHeight='600px'
      />

      <EventModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onSave={handleEventSave}
        selectedDate={selectedDate}
        selectedOrganization={selectedResource ? organizations.find(org => org.id === selectedResource)?.title : null}
      />
    </div>
  )
}