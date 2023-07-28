import { useState } from 'react'

import { CalendarStep } from './calendar-step'

import { ConfirmStep } from './confirm-step'

export function ScheduleForm() {
  const [selectedDateTime, setSelectedDateTime] = useState<Date | null>()

  function handleClearSelectedDatetime() {
    setSelectedDateTime(null)
  }

  if (selectedDateTime) {
    return (
      <ConfirmStep
        schedulingDate={selectedDateTime}
        onCancelConfirmation={handleClearSelectedDatetime}
      />
    )
  }

  return <CalendarStep onSelectDateTime={setSelectedDateTime} />
}
