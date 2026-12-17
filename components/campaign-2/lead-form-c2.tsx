'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitLead } from '@/lib/submit-lead'

const COUNTRY_CODES = [
  { code: '+91', label: '+91 India' },
  { code: '+1', label: '+1 USA / Canada' },
  { code: '+44', label: '+44 UK' },
  { code: '+971', label: '+971 UAE' },
]

// The fields' HTML names are fixed for the True Pulse tracker; map them to state keys.
const FIELD_KEYS: Record<string, 'name' | 'email' | 'countryCode' | 'phone' | 'budget' | 'location'> = {
  Name: 'name',
  Email: 'email',
  CountryCode: 'countryCode',
  Phone: 'phone',
  budget: 'budget',
  City: 'location',
}

interface LeadFormC2Props {
  dark?: boolean
  source?: string
}

export function LeadFormC2({ dark = false, source = 'lp2-hero' }: LeadFormC2Props) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    budget: '',
    location: 'Chennai',
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const key = FIELD_KEYS[e.target.name]
    if (!key) return
    const value = key === 'phone' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const result = await submitLead({
      name: formData.name,
      email: formData.email,
      // Indian numbers keep the old format; others carry their country code.
      phone: formData.countryCode === '+91' ? formData.phone : `${formData.countryCode} ${formData.phone}`,
      budget: formData.budget,
      location: formData.location,
      source,
    })

    if (!result.success) {
      console.error('[lead-form-c2] Submission failed:', result.error)
    }

    router.push('/thank-you')
  }

  return (
    <div id="lead-form">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <input
          type="text"
          name="Name"
          autoComplete="name"
          placeholder="Eg. Rajesh Kumar"
          value={formData.name}
          onChange={handleChange}
          className="w-full h-11 px-4 text-sm border rounded"
          style={{
            borderColor: '#E2E2E2',
            backgroundColor: '#FFFFFF',
            color: '#1C1C1C',
          }}
          required
        />

        {/* Email Field */}
        <input
          type="email"
          name="Email"
          autoComplete="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          className="w-full h-11 px-4 text-sm border rounded"
          style={{
            borderColor: '#E2E2E2',
            backgroundColor: '#FFFFFF',
            color: '#1C1C1C',
          }}
        />

        {/* Phone Field */}
        <div className="flex gap-2">
          <select
            name="CountryCode"
            value={formData.countryCode}
            onChange={handleChange}
            className="w-28 shrink-0 h-11 px-2 text-sm border rounded"
            style={{
              borderColor: '#E2E2E2',
              backgroundColor: '#FFFFFF',
              color: '#1C1C1C',
            }}
          >
            {COUNTRY_CODES.map(c => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            type="tel"
            name="Phone"
            autoComplete="tel-national"
            placeholder="98765 43210"
            inputMode="numeric"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            className="min-w-0 flex-1 h-11 px-4 text-sm border rounded"
            style={{
              borderColor: '#E2E2E2',
              backgroundColor: '#FFFFFF',
              color: '#1C1C1C',
            }}
            required
          />
        </div>

        {/* Investment Range */}
        <select
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          className="w-full h-11 px-4 text-sm border rounded"
          style={{
            borderColor: '#E2E2E2',
            backgroundColor: '#FFFFFF',
            color: '#1C1C1C',
          }}
          required
        >
          <option value="">Select investment range</option>
          <option value="8-12L">₹8L – ₹12L</option>
          <option value="12-20L">₹12L – ₹20L</option>
          <option value="20L+">₹20L+</option>
        </select>

        {/* City Field */}
        <div>
          <select
            name="City"
            autoComplete="address-level2"
            value={formData.location}
            onChange={handleChange}
            className="w-full h-11 px-4 text-sm border rounded"
            style={{
              borderColor: '#E2E2E2',
              backgroundColor: '#FFFFFF',
              color: '#1C1C1C',
            }}
          >
            <option value="Chennai">Chennai</option>
          </select>
          <p className="text-xs mt-1" style={{ color: '#999999' }}>We currently serve Chennai only.</p>
        </div>

        {/* CTA Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full h-12 text-sm font-medium tracking-wide text-white rounded mt-6"
          style={{ backgroundColor: submitting ? '#888' : '#1B4D3E' }}
        >
          {submitting ? 'Submitting...' : 'See how we work differently'}
        </button>

        {/* Trust Message */}
        <p className="text-center text-xs mt-4" style={{ color: '#999999', fontWeight: 300 }}>
          Our team will call you within 24 hours.
        </p>
      </form>
    </div>
  )
}
