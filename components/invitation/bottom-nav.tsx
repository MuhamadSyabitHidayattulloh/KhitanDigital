'use client'

import { CalendarHeart, Disc3, Home, Image as ImageIcon, MessageCircle, VolumeX } from 'lucide-react'

const LINKS = [
  { href: '#beranda', label: 'Beranda', Icon: Home },
  { href: '#profil', label: 'Foto', Icon: ImageIcon },
  { href: '#acara', label: 'Acara', Icon: CalendarHeart },
  { href: '#ucapan', label: 'Doa', Icon: MessageCircle },
] as const

interface BottomNavProps {
  isPlaying: boolean
  onToggleAudio: () => void
}

export function BottomNav({ isPlaying, onToggleAudio }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm rounded-full bg-paper/95 backdrop-blur-md border border-sky-soft shadow-2xl px-3 py-1.5 flex items-center justify-around text-blue-deep"
      aria-label="Navigasi Undangan"
    >
      {LINKS.map(({ href, label, Icon }) => (
        <a
          key={href}
          href={href}
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full hover:bg-sky-mist transition text-[10px] font-bold"
        >
          <Icon className="w-4 h-4 text-blue-main" aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
      <button
        id="audio-toggle-btn"
        type="button"
        onClick={onToggleAudio}
        title="Putar / Jeda Musik"
        aria-label="Musik Latar"
        aria-pressed={isPlaying}
        className="w-9 h-9 rounded-full bg-blue-main text-paper flex items-center justify-center shadow hover:bg-blue-deep transition cursor-pointer"
      >
        {isPlaying ? (
          <Disc3 className="w-4 h-4 spin-slow" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
    </nav>
  )
}
