export const EVENT = {
  childName: 'Abicandra Raqila Putra',
  fatherName: 'Rino Bayuaji',
  motherName: 'Endah Sekar Ningrum',
  dayShort: 'Kamis',
  dateShort: '31 Des 2026',
  dateRibbon: '31 Desember 2026',
  timeLabel: '11.00 s.d. 17.00 WIB',
  venue: 'Bubble Bhudde',
  address: 'Jl. Cempaka Sari 1 No. 1 RT 003/08, Harapan Mulia, Kemayoran, Jakarta Pusat',
  fullAddress:
    'Bubble Bhudde, Jl. Cempaka Sari 1 No. 1 RT 003/08, Harapan Mulia, Kemayoran, Jakarta Pusat',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bubble+Bhudde+Jl.+Cempaka+Sari+1+No+1+Harapan+Mulia+Kemayoran+Jakarta+Pusat',
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Walimatul+Khitan+-+Abicandra+Raqila+Putra&dates=20261231T040000Z/20261231T100000Z&details=Acara+Walimatul+Khitan+Abicandra+Raqila+Putra,+putra+dari+Bapak+Rino+Bayuaji+%26+Ibu+Endah+Sekar+Ningrum.&location=Bubble+Bhudde,+Jl.+Cempaka+Sari+1+No.+1+RT+003%2F08,+Harapan+Mulia,+Kemayoran,+Jakarta+Pusat',
  startIso: '2026-12-31T11:00:00+07:00',
} as const

export type WishStatus = 'Hadir' | 'Masih Ragu' | 'Tidak Hadir'

export const WISH_STATUSES: WishStatus[] = ['Hadir', 'Masih Ragu', 'Tidak Hadir']

export const MAX_WISH_GUESTS = 5

export interface Guest {
  nama: string
  jabatan: string
  slug: string | null
  matched: boolean
}

export interface Wish {
  id: string
  nama: string
  status: WishStatus
  jumlah_tamu: number
  pesan: string
  created_at: string
}

export function formatWishTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  return `${pick('year')}-${pick('month')}-${pick('day')} ${pick('hour')}:${pick('minute')}`
}
