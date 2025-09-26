'use client'

import { useState } from 'react'
import Calendar from './components/Calendar'
import TimelineCalendar from './components/TimelineCalendar'
import Navbar from './components/Navbar'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [viewMode, setViewMode] = useState('calendar')

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <div className="min-h-screen">
      <Navbar onAddEvent={handleOpenModal} />
      <div className="p-8">
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">My Calendar</h1>
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'calendar'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Calendar View
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'timeline'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Timeline View
              </button>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto">
          {viewMode === 'calendar' ? (
            <Calendar
              onOpenModal={handleOpenModal}
              isModalOpen={isModalOpen}
              onCloseModal={handleCloseModal}
            />
          ) : (
            <TimelineCalendar
              onOpenModal={handleOpenModal}
              isModalOpen={isModalOpen}
              onCloseModal={handleCloseModal}
            />
          )}
        </main>
      </div>
    </div>
  );
}
