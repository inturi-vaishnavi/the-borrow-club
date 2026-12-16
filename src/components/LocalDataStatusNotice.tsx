import type { LocalDataStatus } from '../types/localData'

interface LocalDataStatusNoticeProps {
  dataName: string
  status: LocalDataStatus
}

export function LocalDataStatusNotice({
  dataName,
  status,
}: LocalDataStatusNoticeProps) {
  if (status === 'ready') return null

  const message =
    status === 'malformed'
      ? `Some saved ${dataName} data could not be read. Valid records remain visible when possible; counts may be incomplete. Persistent changes are disabled to avoid overwriting existing saved data.`
      : `Browser storage for ${dataName} data could not be read or saved. Existing saved records were not overwritten; changes may not persist.`

  return (
    <p
      role="status"
      aria-live="polite"
      className="rounded-lg border border-dusty-rose/30 bg-dusty-rose/5 p-4 text-sm leading-6 text-text"
    >
      {message}
    </p>
  )
}
