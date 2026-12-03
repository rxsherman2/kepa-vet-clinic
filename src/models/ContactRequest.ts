export type PetType = 'dog' | 'cat' | 'small' | 'other'

export interface ContactRequestData {
  name: string
  phone: string
  email: string
  pet: PetType
  serviceId: string
  date: string
  message: string
}

export type FormErrors = Partial<Record<keyof ContactRequestData, string>>

/** Immutable appointment request with built-in validation. */
export class ContactRequest {
  constructor(public readonly data: ContactRequestData) {}

  static empty(serviceId = ''): ContactRequest {
    return new ContactRequest({ name: '', phone: '', email: '', pet: 'dog', serviceId, date: '', message: '' })
  }

  with<K extends keyof ContactRequestData>(key: K, value: ContactRequestData[K]): ContactRequest {
    return new ContactRequest({ ...this.data, [key]: value })
  }

  validate(): FormErrors {
    const { name, phone, email, date } = this.data
    const errors: FormErrors = {}
    if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
    if (!/^[+\d\s()-]{7,}$/.test(phone.trim())) errors.phone = 'Enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Enter a valid email address.'
    if (date && new Date(date) < new Date(new Date().toDateString())) errors.date = 'Choose today or a later date.'
    return errors
  }

  get isValid(): boolean {
    return Object.keys(this.validate()).length === 0
  }
}
