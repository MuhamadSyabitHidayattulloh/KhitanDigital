'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Guest, Wish } from '@/lib/invitation'
import { AmbientBackdrop } from './ambient-backdrop'
import { BerandaSection } from './beranda-section'
import { BottomNav } from './bottom-nav'
import { ClosingSection } from './closing-section'
import { EventSection } from './event-section'
import { ProfileSection } from './profile-section'
import { ToastProvider, useToast } from './toast-provider'
import { WelcomeCover } from './welcome-cover'
import { WishesSection } from './wishes-section'

interface InvitationProps {
  guest: Guest
  initialWishes: Wish[]
}

export default function Invitation(props: InvitationProps) {
  return (
    <ToastProvider>
      <InvitationContent {...props} />
    </ToastProvider>
  )
}

function InvitationContent({ guest, initialWishes }: InvitationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const showToast = useToast()

  useEffect(() => {
    document.body.style.overflow = isOpen ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const playAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.55
    const playback = audio.play()
    if (playback && typeof playback.then === 'function') {
      playback
        .then(() => setIsAudioPlaying(true))
        .catch(() => setIsAudioPlaying(false))
    } else {
      setIsAudioPlaying(true)
    }
  }, [])

  const pauseAudio = useCallback(() => {
    audioRef.current?.pause()
    setIsAudioPlaying(false)
  }, [])

  const handleOpen = useCallback(() => {
    setIsOpen(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
    playAudio()
  }, [playAudio])

  const handleReopen = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleToggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      pauseAudio()
      showToast('Musik dijeda')
    } else {
      playAudio()
      showToast('Musik diputar')
    }
  }, [isAudioPlaying, pauseAudio, playAudio, showToast])

  useEffect(() => {
    if (!isOpen) return
    const root = mainRef.current
    if (!root) return

    const timers: ReturnType<typeof setTimeout>[] = []
    const observers: IntersectionObserver[] = []

    const beranda = root.querySelector<HTMLElement>('#beranda')
    if (beranda) {
      beranda.classList.add('in-view')
      timers.push(setTimeout(() => beranda.classList.add('visible'), 180))
    }

    const revealElements = Array.from(root.querySelectorAll<HTMLElement>('.reveal'))

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const target = entry.target as HTMLElement
            revealObserver.unobserve(target)
            timers.push(setTimeout(() => target.classList.add('visible'), 220))
          })
        },
        { threshold: 0.25, rootMargin: '0px 0px -80px 0px' },
      )

      const motionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('in-view', entry.isIntersecting)
          })
        },
        { threshold: 0.05 },
      )

      revealElements.forEach((element) => {
        motionObserver.observe(element)
        if (element !== beranda) revealObserver.observe(element)
      })

      observers.push(revealObserver, motionObserver)
    } else {
      revealElements.forEach((element) => element.classList.add('in-view', 'visible'))
    }

    return () => {
      timers.forEach(clearTimeout)
      observers.forEach((observer) => observer.disconnect())
    }
  }, [isOpen])

  return (
    <>
      <audio id="bg-audio" ref={audioRef} loop preload="auto">
        <source src="/audio/backsound.mp3" type="audio/mpeg" />
        <source src="/audio/backsound.webm" type="audio/webm" />
      </audio>

      <AmbientBackdrop />

      <WelcomeCover guest={guest} isOpen={isOpen} onOpen={handleOpen} />

      <main
        id="main-invitation"
        ref={mainRef}
        className="relative z-10 max-w-lg mx-auto min-h-screen bg-paper shadow-2xl md:my-6 md:rounded-[2rem] md:border md:border-sky-pale overflow-hidden pb-24"
      >
        <BerandaSection />
        <ProfileSection />
        <EventSection />
        <WishesSection guest={guest} initialWishes={initialWishes} />
        <ClosingSection onReopen={handleReopen} />
      </main>

      <BottomNav isPlaying={isAudioPlaying} onToggleAudio={handleToggleAudio} />
    </>
  )
}
