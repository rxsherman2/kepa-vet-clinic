import { Clinic } from '../models'

export const clinic = new Clinic(
  'Ķepa Vet Clinic',
  'Brīvības iela 61',
  'Centra rajons',
  'Riga',
  '+371 2000 0000',
  'hello@kepavet.lv',
  [
    { days: 'Mon–Fri', time: '08:00–20:00' },
    { days: 'Sat', time: '09:00–17:00' },
    { days: 'Sun', time: 'emergency only' },
  ],
)
