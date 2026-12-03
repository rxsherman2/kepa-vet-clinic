import { Doctor, WorkSchedule } from '../models'

export const doctors: Doctor[] = [
  new Doctor('ozola', 'Dr. Anna Ozola', 'Head veterinarian, internal medicine', 14,
    new WorkSchedule('Mon, Tue, Thu', '09:00–18:00'), ['Latvian', 'English', 'Russian'],
    'Chronic diseases, senior pets and second opinions.'),
  new Doctor('kalnins', 'Dr. Mārtiņš Kalniņš', 'Surgeon', 11,
    new WorkSchedule('Tue–Fri', '10:00–19:00'), ['Latvian', 'English'],
    'Soft-tissue and orthopaedic surgery, planned and urgent.'),
  new Doctor('petrova', 'Dr. Elena Petrova', 'Dentistry and dermatology', 8,
    new WorkSchedule('Mon–Wed, Sat', '09:00–17:00'), ['Russian', 'Latvian', 'English'],
    'Dental treatment, skin and ear problems, allergies.'),
  new Doctor('liepa', 'Dr. Laura Liepa', 'Feline medicine and diagnostics', 7,
    new WorkSchedule('Wed–Sun', '12:00–20:00'), ['Latvian', 'English'],
    'Cat-friendly handling, ultrasound and lab diagnostics.'),
]
