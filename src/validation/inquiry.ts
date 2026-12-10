
import { z } from 'zod'

import { INQUIRY_BUDGET_OPTIONS } from '../constants/inquiries'

const budgetValues = INQUIRY_BUDGET_OPTIONS.map(
  (option) => option.value,
)

export const inquirySubmissionSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Enter your full name.')
      .max(120),

    email: z
      .string()
      .trim()
      .max(254)
      .email('Enter a valid email address.')
      .toLowerCase(),

    phone: z
      .string()
      .trim()
      .max(30)
      .regex(
        /^\+?[\d\s().-]+$/,
        'Enter a valid contact number.',
      )
      .refine(
        (value) => {
          const digits = value.replace(/\D/g, '')

          return (
            digits.length >= 7 &&
            digits.length <= 15
          )
        },
        'Enter a valid contact number.',
      ),

    location: z
      .string()
      .trim()
      .min(2, 'Enter your project location.')
      .max(200),

    kitchenLayout: z
      .number()
      .int()
      .positive()
      .optional(),

    kitchenDesign: z
      .number()
      .int()
      .positive()
      .optional(),

    budget: z.enum(budgetValues),

    requirements: z
      .string()
      .trim()
      .min(
        10,
        'Please provide more details about your project.',
      )
      .max(3000),

    privacyConsent: z.literal(true),

    website: z
      .string()
      .max(200)
      .optional()
      .default(''),
  })
  .strict()

export type InquirySubmission = z.infer<
  typeof inquirySubmissionSchema
>
