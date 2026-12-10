
import type { CollectionBeforeChangeHook } from 'payload'

export const trackInquiryStatus: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
  operation,
  req,
}) => {
  const previousStatus = originalDoc?.status

  const newStatus =
    data.status ??
    previousStatus ??
    'new'

  const existingHistory = Array.isArray(
    originalDoc?.statusHistory,
  )
    ? originalDoc.statusHistory
    : []

  if (operation === 'create') {
    return {
      ...data,
      statusHistory: [
        {
          newStatus,
          changedAt: new Date().toISOString(),
          changedBy: req.user?.id ?? null,
        },
      ],
    }
  }

  if (
    operation === 'update' &&
    previousStatus !== newStatus
  ) {
    return {
      ...data,
      statusHistory: [
        ...existingHistory,
        {
          previousStatus,
          newStatus,
          changedAt: new Date().toISOString(),
          changedBy: req.user?.id ?? null,
        },
      ],
    }
  }

  return {
    ...data,
    statusHistory: existingHistory,
  }
}
