'use client'

import { useState } from 'react'

const WEB3FORMS_KEY = 'b4583fd3-9c0f-4055-9958-459889bef193'

interface FormData {
  [key: string]: string
}

// Which form it came from: shown in the sheet's "Enquiry" column
type EnquirySource = 'Home page' | 'Contact page' | 'Trip page'

// A tap-to-chat link for the sheet, left blank when the number is too unclear to trust
function whatsappLink(phone: string) {
  const typed = phone.replace(/[^\d+]/g, '')
  const digits = /^(\+|00)/.test(typed) ? typed.replace(/^(\+|00)/, '')
    : typed.startsWith('0') ? `61${typed.slice(1)}`
    : /^4\d{8}$/.test(typed) ? `61${typed}`
    : typed.startsWith('61') ? typed : ''
  const number = digits.replace(/^610/, '61')
  return /^\d{9,15}$/.test(number) ? `https://wa.me/${number}` : ''
}

interface UseContactFormReturn {
  isSubmitting: boolean
  isSuccess: boolean
  isError: boolean
  errorMessage: string
  submitForm: (data: FormData, source: EnquirySource) => Promise<boolean>
  reset: () => void
}

export function useContactForm(): UseContactFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const reset = () => {
    setIsSuccess(false)
    setIsError(false)
    setErrorMessage('')
  }

  const submitForm = async (data: FormData, source: EnquirySource): Promise<boolean> => {
    setIsSubmitting(true)
    setIsError(false)
    setIsSuccess(false)
    setErrorMessage('')

    // Add the enquirer to the Brevo enquiries list in the background; never blocks the form.
    if (data.email) {
      fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, name: data.name || data.fullName || '', type: 'enquiry' }),
        keepalive: true
      }).catch(() => {})
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Al-Haramain Travels Website',
          ...data
        })
      })

      const result = await response.json()

      if (result.success) {
        // And a row in the enquiries sheet, in the background; the email never depends on it.
        fetch('/api/sheet', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ row: {
            Enquiry: source,
            Trip: data.trip || data.interest || '',
            Name: data.name,
            Mobile: data.phone,
            WhatsApp: whatsappLink(data.phone || ''),
            Email: data.email,
            Travellers: data.travellers || '',
            Dates: data.when || '',
            'Their note': data.message || '',
            Website: 'alharamaintravels.com.au'
          } }),
          keepalive: true
        }).catch(() => {})
        setIsSuccess(true)
        return true
      } else {
        setIsError(true)
        setErrorMessage(result.message || 'Something went wrong. Please try again.')
        return false
      }
    } catch (error) {
      setIsError(true)
      setErrorMessage('Network error. Please check your connection and try again.')
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    isSubmitting,
    isSuccess,
    isError,
    errorMessage,
    submitForm,
    reset
  }
}

