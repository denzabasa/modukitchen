
import type { CollectionBeforeValidateHook } from 'payload'

import { generateInquiryReference } from '../utilities/generateInquiryReference'

export const setInquiryReference: CollectionBeforeValidateHook = ({
  data,
  operation,
  originalDoc,
}) => {
  if (!data) return data

  if (operation === 'create') {
    return {
      ...data,
      referenceNumber: generateInquiryReference(),
    }
  }

  if (operation === 'update') {
    return {
      ...data,
      referenceNumber: originalDoc?.referenceNumber,
    }
  }

  return data
}
