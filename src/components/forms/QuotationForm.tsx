
'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'

import { INQUIRY_BUDGET_OPTIONS } from '@/constants/inquiries'
import { inquirySubmissionSchema } from '@/validation/inquiry'

import { QuotationSuccess } from './QuotationSuccess'

type SelectOption = {
  id: number
  label: string
}

type DesignOption = SelectOption & {
  layoutID?: number
}

type QuotationFormProps = {
  layouts: SelectOption[]
  designs: DesignOption[]
  initialDesignID?: number
  initialLayoutID?: number
}

type FieldErrors = Record<
  string,
  string[] | undefined
>

const inputClass =
  'w-full border border-sand bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-60'

const labelClass =
  'mb-2 block text-sm font-medium'

function FieldError({
  errors,
  name,
}: {
  errors: FieldErrors
  name: string
}) {
  const message = errors[name]?.[0]

  if (!message) return null

  return (
    <p
      id={`${name}-error`}
      className="mt-2 text-xs text-red-700"
    >
      {message}
    </p>
  )
}

export function QuotationForm({
  layouts,
  designs,
  initialDesignID,
  initialLayoutID,
}: QuotationFormProps) {
  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const [errors, setErrors] =
    useState<FieldErrors>({})

  const [submitError, setSubmitError] =
    useState('')

  const [referenceNumber, setReferenceNumber] =
    useState('')

  const [selectedLayout, setSelectedLayout] =
    useState(
      initialLayoutID
        ? String(initialLayoutID)
        : '',
    )

  const [selectedDesign, setSelectedDesign] =
    useState(
      initialDesignID
        ? String(initialDesignID)
        : '',
    )

  const availableDesigns = designs.filter(
    (design) =>
      !selectedLayout ||
      design.layoutID === Number(selectedLayout),
  )

  function handleLayoutChange(value: string) {
    setSelectedLayout(value)

    const currentDesign = designs.find(
      (design) =>
        String(design.id) === selectedDesign,
    )

    if (
      value &&
      currentDesign &&
      currentDesign.layoutID !== Number(value)
    ) {
      setSelectedDesign('')
    }
  }

  function handleDesignChange(value: string) {
    setSelectedDesign(value)

    const design = designs.find(
      (item) => String(item.id) === value,
    )

    if (
      design?.layoutID &&
      layouts.some(
        (layout) => layout.id === design.layoutID,
      )
    ) {
      setSelectedLayout(String(design.layoutID))
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (isSubmitting) return

    setErrors({})
    setSubmitError('')

    const formData = new FormData(
      event.currentTarget,
    )

    const submission = {
      fullName: String(
        formData.get('fullName') ?? '',
      ),
      email: String(
        formData.get('email') ?? '',
      ),
      phone: String(
        formData.get('phone') ?? '',
      ),
      location: String(
        formData.get('location') ?? '',
      ),
      kitchenLayout: selectedLayout
        ? Number(selectedLayout)
        : undefined,
      kitchenDesign: selectedDesign
        ? Number(selectedDesign)
        : undefined,
      budget: String(
        formData.get('budget') ?? '',
      ),
      requirements: String(
        formData.get('requirements') ?? '',
      ),
      privacyConsent:
        formData.get('privacyConsent') === 'on',
      website: String(
        formData.get('website') ?? '',
      ),
    }

    const validation =
      inquirySubmissionSchema.safeParse(
        submission,
      )

    if (!validation.success) {
      setErrors(
        validation.error.flatten().fieldErrors,
      )

      setSubmitError(
        'Please review the highlighted fields.',
      )

      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        '/api/quotation',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(validation.data),
        },
      )

      const result = await response.json()

      if (!response.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors)
        }

        if (response.status === 429) {
          setSubmitError(
            'Too many requests. Please wait before trying again.',
          )
        } else if (response.status === 503) {
          setSubmitError(
            'Quotation submissions are currently unavailable.',
          )
        } else {
          setSubmitError(
            result.message ||
              'Unable to submit your request. Please try again.',
          )
        }

        return
      }

      if (
        typeof result.referenceNumber !== 'string'
      ) {
        throw new Error(
          'Invalid submission response',
        )
      }

      setReferenceNumber(
        result.referenceNumber,
      )
    } catch {
      setSubmitError(
        'We could not confirm your submission. Please contact our team before submitting again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (referenceNumber) {
    return (
      <QuotationSuccess
        referenceNumber={referenceNumber}
      />
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
      noValidate
    >
      <fieldset
        disabled={isSubmitting}
        className="space-y-8"
      >
        <section className="space-y-5">
          <h2 className="font-heading text-2xl">
            Your Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className={labelClass}
              >
                Full Name *
              </label>

              <input
                id="fullName"
                name="fullName"
                autoComplete="name"
                maxLength={120}
                required
                className={inputClass}
                placeholder="Juan Dela Cruz"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName
                    ? 'fullName-error'
                    : undefined
                }
              />

              <FieldError
                errors={errors}
                name="fullName"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className={labelClass}
              >
                Email Address *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                className={inputClass}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email
                    ? 'email-error'
                    : undefined
                }
              />

              <FieldError
                errors={errors}
                name="email"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className={labelClass}
              >
                Contact Number *
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                required
                className={inputClass}
                placeholder="+63 900 000 0000"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone
                    ? 'phone-error'
                    : undefined
                }
              />

              <FieldError
                errors={errors}
                name="phone"
              />
            </div>

            <div>
              <label
                htmlFor="location"
                className={labelClass}
              >
                Project Location *
              </label>

              <input
                id="location"
                name="location"
                maxLength={200}
                required
                className={inputClass}
                placeholder="City or municipality"
                aria-invalid={Boolean(errors.location)}
                aria-describedby={
                  errors.location
                    ? 'location-error'
                    : undefined
                }
              />

              <FieldError
                errors={errors}
                name="location"
              />
            </div>
          </div>
        </section>

        <section className="space-y-5 border-t border-sand pt-8">
          <h2 className="font-heading text-2xl">
            Your Kitchen Project
          </h2>

          <div>
            <label
              htmlFor="kitchenLayout"
              className={labelClass}
            >
              Preferred Kitchen Layout
            </label>

            <select
              id="kitchenLayout"
              name="kitchenLayout"
              value={selectedLayout}
              onChange={(event) =>
                handleLayoutChange(
                  event.target.value,
                )
              }
              className={inputClass}
              aria-invalid={Boolean(errors.kitchenLayout)}
              aria-describedby={
                errors.kitchenLayout
                  ? 'kitchenLayout-error'
                  : undefined
              }
            >
              <option value="">
                Not sure yet
              </option>

              {layouts.map((layout) => (
                <option
                  key={layout.id}
                  value={layout.id}
                >
                  {layout.label}
                </option>
              ))}
            </select>

            <FieldError
              errors={errors}
              name="kitchenLayout"
            />
          </div>

          <div>
            <label
              htmlFor="kitchenDesign"
              className={labelClass}
            >
              Preferred Kitchen Design
            </label>

            <select
              id="kitchenDesign"
              name="kitchenDesign"
              value={selectedDesign}
              onChange={(event) =>
                handleDesignChange(
                  event.target.value,
                )
              }
              className={inputClass}
              aria-invalid={Boolean(errors.kitchenDesign)}
              aria-describedby={
                errors.kitchenDesign
                  ? 'kitchenDesign-error'
                  : undefined
              }
            >
              <option value="">
                Custom design / Not sure yet
              </option>

              {availableDesigns.map((design) => (
                <option
                  key={design.id}
                  value={design.id}
                >
                  {design.label}
                </option>
              ))}
            </select>

            <FieldError
              errors={errors}
              name="kitchenDesign"
            />
          </div>

          <div>
            <label
              htmlFor="budget"
              className={labelClass}
            >
              Estimated Budget *
            </label>

            <select
              id="budget"
              name="budget"
              required
              defaultValue=""
              className={inputClass}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={
                errors.budget
                  ? 'budget-error'
                  : undefined
              }
            >
              <option value="" disabled>
                Select your budget
              </option>

              {INQUIRY_BUDGET_OPTIONS.map(
                (option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ),
              )}
            </select>

            <FieldError
              errors={errors}
              name="budget"
            />
          </div>

          <div>
            <label
              htmlFor="requirements"
              className={labelClass}
            >
              Project Requirements *
            </label>

            <textarea
              id="requirements"
              name="requirements"
              rows={5}
              minLength={10}
              maxLength={3000}
              required
              className={inputClass}
              placeholder="Tell us about your kitchen dimensions, preferred materials, design ideas and timeline..."
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={
                errors.requirements
                  ? 'requirements-error'
                  : undefined
              }
            />

            <FieldError
              errors={errors}
              name="requirements"
            />
          </div>
        </section>

        <div hidden aria-hidden="true">
          <label htmlFor="website">
            Leave this field empty
          </label>

          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="border-t border-sand pt-6">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
            <input
              name="privacyConsent"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-primary"
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={
                errors.privacyConsent
                  ? 'privacyConsent-error'
                  : undefined
              }
            />

            <span>
              I consent to ModuKitchen collecting
              and using my submitted information
              to respond to my quotation request.
              *
            </span>
          </label>

          <FieldError
            errors={errors}
            name="privacyConsent"
          />
        </div>

        {submitError && (
          <div
            role="alert"
            className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary px-8 py-4 font-medium text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? 'Submitting your request...'
            : 'Submit Quotation Request'}
        </button>

        <p className="text-center text-xs text-muted">
          Fields marked with * are required.
        </p>
      </fieldset>
    </form>
  )
}
